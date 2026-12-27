// A small MCP server kit: tools and resources declared with factories, inputs as zod schemas, served statelessly
// over Streamable HTTP (one POST, one JSON answer) from a clarusjs endpoint, so it runs in a serverless function.
// ponytail: hand-rolled JSON-RPC (as @clarusjs/ai's createMcp); move to the package helper once
// https://github.com/forinda/clarusjs/issues/1342 lands.
import { z } from "zod";
import type { RequestHandler } from "clarusjs/server";

const VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"]; // newest first
/** Most messages one batch may hold: each tool call can do real work (fetches, encoding), so a public endpoint caps it. */
export const MAX_BATCH = 20;

export type ToolResult = {
  content: (
    | { type: "text"; text: string }
    | { type: "image"; data: string; mimeType: string }
  )[];
  isError?: boolean;
};

/** A tool answer: plain text, or an error the agent reads and can act on. */
export const text = (t: string, isError = false): ToolResult => ({
  content: [{ type: "text", text: t }],
  ...(isError ? { isError } : {}),
});

/** Thrown by a tool for an expected failure (unknown id…): answered as an error result, not a protocol error. */
export class ToolError extends Error {}

export type Tool = {
  name: string;
  description: string;
  inputSchema: object;
  call: (args: unknown) => ToolResult | Promise<ToolResult>;
};

/** A tool whose arguments are checked against a zod object and typed for `run`. */
export function defineTool<S extends z.ZodObject>(spec: {
  name: string;
  description: string;
  input: S;
  run: (args: z.infer<S>) => string | ToolResult | Promise<string | ToolResult>;
}): Tool {
  const { $schema: _, ...inputSchema } = z.toJSONSchema(spec.input, {
    io: "input",
  }) as Record<string, unknown>;
  return {
    name: spec.name,
    description: spec.description,
    inputSchema,
    async call(args) {
      const parsed = spec.input.safeParse(args ?? {});
      if (!parsed.success)
        return text(
          `Invalid arguments for ${spec.name}: ` +
            parsed.error.issues
              .map((i) => `${i.path.join(".") || "input"}: ${i.message}`)
              .join("; "),
          true,
        );
      try {
        const out = await spec.run(parsed.data);
        return typeof out === "string" ? text(out) : out;
      } catch (err) {
        if (err instanceof ToolError) return text(err.message, true);
        throw err;
      }
    },
  };
}

/** A tool with no arguments that returns a listing. */
export const listTool = (spec: {
  name: string;
  description: string;
  list: () => string;
}) =>
  defineTool({
    name: spec.name,
    description: spec.description,
    input: z.object({}),
    run: spec.list,
  });

/** A tool that fetches one item by id; `hint` says where ids come from when the id is unknown. */
export const lookupTool = (spec: {
  name: string;
  description: string;
  param: string;
  paramDescription?: string;
  get: (id: string) => string | undefined;
  hint: string;
}) =>
  defineTool({
    name: spec.name,
    description: spec.description,
    input: z.object({
      [spec.param]: z
        .string()
        .trim()
        .min(1)
        .describe(spec.paramDescription ?? spec.param),
    }),
    run: (args) => {
      const id = (args as Record<string, string>)[spec.param];
      const found = spec.get(id);
      if (found === undefined)
        throw new ToolError(`Nothing for "${id}". ${spec.hint}`);
      return found;
    },
  });

/** A paged search tool: `find` returns every match, best first; `format` renders one. */
export const searchTool = <T>(spec: {
  name: string;
  description: string;
  find: (query: string, filters: { group?: string }) => T[];
  format: (item: T) => string;
  empty: string;
  groupDescription?: string;
  maxLimit?: number;
}) => {
  const max = spec.maxLimit ?? 30;
  return defineTool({
    name: spec.name,
    description: spec.description,
    input: z.object({
      query: z
        .string()
        .trim()
        .min(1)
        .max(200)
        .describe("Plain words, at most 200 characters"),
      ...(spec.groupDescription
        ? { group: z.string().optional().describe(spec.groupDescription) }
        : {}),
      limit: z
        .number()
        .int()
        .min(1)
        .max(max)
        .default(10)
        .describe(`At most ${max}`),
      page: z.number().int().min(1).default(1),
    }),
    run: (a) => {
      const { query, limit, page, group } = a as {
        query: string;
        limit: number;
        page: number;
        group?: string;
      };
      const found = spec.find(query, { group });
      const shown = found.slice((page - 1) * limit, page * limit);
      if (!shown.length)
        return found.length
          ? `No page ${page}: ${found.length} matches.`
          : spec.empty;
      const from = (page - 1) * limit + 1;
      return (
        `${found.length} match${found.length === 1 ? "" : "es"}, ${from}–${from + shown.length - 1}` +
        (from + shown.length - 1 < found.length
          ? ` (page ${page + 1} has more)`
          : "") +
        `:\n\n${shown.map(spec.format).join("\n")}`
      );
    },
  });
};

export type Resource = {
  uri: string;
  name: string;
  title?: string;
  mimeType: string;
};

export type McpServer = {
  handle(message: unknown): Promise<object | undefined>;
};

/** A JSON-RPC MCP server over the given tools and (optional) resources. */
export function createMcpServer(spec: {
  name: string;
  version: string;
  instructions?: string;
  tools: Tool[];
  resources?: {
    list: () => Resource[];
    read: (uri: string) => string | undefined;
  };
}): McpServer {
  const invalid = (id: unknown) => ({
    jsonrpc: "2.0",
    id: typeof id === "string" || typeof id === "number" ? id : null,
    error: { code: -32600, message: "Invalid Request" },
  });

  async function one(raw: unknown): Promise<object | undefined> {
    if (!raw || typeof raw !== "object" || Array.isArray(raw))
      return invalid(null);
    const { jsonrpc, id, method, params } = raw as {
      jsonrpc?: unknown;
      id?: unknown;
      method?: unknown;
      params?: Record<string, unknown>;
    };
    if (jsonrpc !== "2.0" || typeof method !== "string") return invalid(id);
    // JSON-RPC ids are strings or numbers (MCP forbids null); anything else is an invalid request
    if (id !== undefined && typeof id !== "string" && typeof id !== "number")
      return invalid(null);
    if (id === undefined) return undefined; // a notification
    const p = params ?? {};
    const ok = (result: object) => ({ jsonrpc: "2.0", id, result });
    const fail = (code: number, message: string) => ({
      jsonrpc: "2.0",
      id,
      error: { code, message },
    });
    try {
      switch (method) {
        case "initialize": {
          const asked = String(p.protocolVersion ?? "");
          return ok({
            protocolVersion: VERSIONS.includes(asked) ? asked : VERSIONS[0],
            capabilities: {
              tools: {},
              ...(spec.resources ? { resources: {} } : {}),
            },
            serverInfo: { name: spec.name, version: spec.version },
            ...(spec.instructions ? { instructions: spec.instructions } : {}),
          });
        }
        case "ping":
          return ok({});
        case "tools/list":
          return ok({
            tools: spec.tools.map(({ name, description, inputSchema }) => ({
              name,
              description,
              inputSchema,
            })),
          });
        case "tools/call": {
          const tool = spec.tools.find((t) => t.name === p.name);
          if (!tool) return fail(-32602, `Unknown tool: ${String(p.name)}`);
          return ok(await tool.call(p.arguments));
        }
        case "resources/list":
          if (!spec.resources) break;
          return ok({ resources: spec.resources.list() });
        case "resources/read": {
          if (!spec.resources) break;
          const uri = String(p.uri ?? "");
          const body = spec.resources.read(uri);
          const res = spec.resources.list().find((r) => r.uri === uri);
          if (body === undefined || !res)
            return fail(-32002, `Resource not found: ${uri}`);
          return ok({
            contents: [{ uri, mimeType: res.mimeType, text: body }],
          });
        }
      }
      return fail(-32601, `Method not found: ${method}`);
    } catch (err) {
      return fail(-32603, `Internal error: ${(err as Error).message}`);
    }
  }

  return {
    /** A message or a batch: the response(s), or undefined when it held only notifications. */
    async handle(message) {
      if (!Array.isArray(message)) return one(message);
      if (!message.length) return invalid(null);
      if (message.length > MAX_BATCH)
        return {
          jsonrpc: "2.0",
          id: null,
          error: {
            code: -32600,
            message: `Batch too large: at most ${MAX_BATCH} messages`,
          },
        };
      const out = (await Promise.all(message.map(one))).filter(
        (r) => r !== undefined,
      );
      return out.length ? out : undefined;
    },
  };
}

/** Endpoint handlers for one file (`export const { POST, GET, DELETE } = mcpEndpoint(…)`). `make` gets the origin. */
export function mcpEndpoint(
  make: (origin: string) => McpServer,
  options: { page?: string } = {},
) {
  const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    });
  const POST: RequestHandler = async ({ request, url }) => {
    let message: unknown;
    try {
      message = await request.json();
    } catch {
      return json(
        {
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "Parse error" },
        },
        400,
      );
    }
    const answer = await make(url.origin).handle(message);
    return answer === undefined
      ? new Response(null, { status: 202 })
      : json(answer);
  };
  // Stateless: no server-to-client stream and no sessions, so GET and DELETE are 405, as the transport allows.
  const none: RequestHandler = () =>
    new Response("This MCP server answers POST only (stateless).\n", {
      status: 405,
      headers: { Allow: "POST" },
    });
  // A person opening the URL in a browser gets the page that explains how to connect (`page`), if there is one.
  const GET: RequestHandler = (ctx) =>
    options.page && ctx.request.headers.get("accept")?.includes("text/html")
      ? new Response(null, { status: 303, headers: { Location: options.page } })
      : none(ctx);
  return { POST, GET, DELETE: none };
}
