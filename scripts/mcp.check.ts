// Checks the MCP kit in src/lib/mcp/core.ts: JSON-RPC handling, zod-checked tool arguments and the factories.
import assert from "node:assert/strict";
import { z } from "zod";
import {
  createMcpServer,
  defineTool,
  MAX_BATCH,
  mcpEndpoint,
  listTool,
  lookupTool,
  searchTool,
} from "../src/lib/mcp/core.ts";

const items = ["alpha one", "beta two", "alpha three"];
const server = createMcpServer({
  name: "t",
  version: "0",
  tools: [
    defineTool({
      name: "add",
      description: "",
      input: z.object({ a: z.number(), b: z.number().default(1) }),
      run: ({ a, b }) => String(a + b),
    }),
    listTool({ name: "all", description: "", list: () => items.join("\n") }),
    lookupTool({
      name: "get",
      description: "",
      param: "id",
      get: (id) => items[+id],
      hint: "Use all.",
    }),
    searchTool({
      name: "find",
      description: "",
      find: (q) => items.filter((i) => i.includes(q)),
      format: (i) => `- ${i}`,
      empty: "none",
    }),
  ],
});
const call = async (name: string, args?: unknown) =>
  (
    (await server.handle({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: args },
    })) as {
      result: { content: { text: string }[]; isError?: boolean };
    }
  ).result;

const init = (await server.handle({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: { protocolVersion: "2025-03-26" },
})) as { result: { protocolVersion: string; capabilities: object } };
assert.equal(
  init.result.protocolVersion,
  "2025-03-26",
  "echoes a supported version",
);
assert.deepEqual(
  init.result.capabilities,
  { tools: {} },
  "no resources capability without resources",
);
const old = (await server.handle({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: { protocolVersion: "1999" },
})) as { result: { protocolVersion: string } };
assert.equal(
  old.result.protocolVersion,
  "2025-06-18",
  "unknown version -> newest",
);

const list = (await server.handle({
  jsonrpc: "2.0",
  id: 2,
  method: "tools/list",
})) as {
  result: {
    tools: {
      name: string;
      inputSchema: { required?: string[]; properties: object };
    }[];
  };
};
const add = list.result.tools.find((t) => t.name === "add")!;
assert.deepEqual(
  add.inputSchema.required,
  ["a"],
  "a default makes b optional in the schema",
);
assert.ok(!("$schema" in add.inputSchema));

assert.equal(
  (await call("add", { a: 2 })).content[0].text,
  "3",
  "default applied",
);
const bad = await call("add", { a: "x" });
assert.equal(bad.isError, true, "bad args are a tool error result");
assert.match(bad.content[0].text, /^Invalid arguments for add: a:/);
assert.equal((await call("all")).content[0].text, items.join("\n"));
assert.equal((await call("get", { id: "1" })).content[0].text, "beta two");
const miss = await call("get", { id: "9" });
assert.ok(
  miss.isError && /Nothing for "9"\. Use all\./.test(miss.content[0].text),
);
assert.match(
  (await call("find", { query: "alpha", limit: 1 })).content[0].text,
  /^2 matches, 1–1 \(page 2 has more\):\n\n- alpha one$/,
);
assert.equal((await call("find", { query: "zzz" })).content[0].text, "none");

assert.equal(
  await server.handle({ jsonrpc: "2.0", method: "notifications/initialized" }),
  undefined,
  "notification: no answer",
);
const batch = (await server.handle([
  { jsonrpc: "2.0", id: 1, method: "ping" },
  { jsonrpc: "2.0", method: "x" },
])) as object[];
assert.equal(batch.length, 1, "batch drops notifications");
const big = (await server.handle(
  Array.from({ length: MAX_BATCH + 1 }, (_, i) => ({
    jsonrpc: "2.0",
    id: i,
    method: "ping",
  })),
)) as { error: { code: number } };
assert.equal(big.error.code, -32600, "oversized batch refused");
assert.equal(
  (
    (await server.handle({ jsonrpc: "2.0", id: 3, method: "nope" })) as {
      error: { code: number };
    }
  ).error.code,
  -32601,
);
assert.equal(
  (
    (await server.handle({
      jsonrpc: "2.0",
      id: 3,
      method: "resources/list",
    })) as { error: { code: number } }
  ).error.code,
  -32601,
  "no resources -> method not found",
);
assert.equal(
  (
    (await server.handle({ id: 4, method: "ping" })) as {
      error: { code: number };
    }
  ).error.code,
  -32600,
);
assert.equal(
  (
    (await server.handle({
      jsonrpc: "2.0",
      id: 5,
      method: "tools/call",
      params: { name: "x" },
    })) as { error: { code: number } }
  ).error.code,
  -32602,
);
const objId = (await server.handle({
  jsonrpc: "2.0",
  id: {},
  method: "ping",
})) as { id: unknown; error: { code: number } };
assert.deepEqual(
  [objId.id, objId.error.code],
  [null, -32600],
  "object id is invalid, answered with id null",
);
assert.equal(
  (
    (await server.handle({ jsonrpc: "2.0", id: "a", method: "ping" })) as {
      id: unknown;
    }
  ).id,
  "a",
);
const long = await call("find", { query: "a ".repeat(16000) });
assert.ok(
  long.isError && /query/.test(long.content[0].text),
  "over-long query refused before searching",
);
const ep = mcpEndpoint(() => server, { page: "/agents" });
const get = (accept: string) =>
  (ep.GET as (c: unknown) => Response)({
    request: new Request("https://x/mcp", { headers: { accept } }),
    url: new URL("https://x/mcp"),
  });
assert.equal(
  get("text/html,*/*").headers.get("location"),
  "/agents",
  "browsers go to the guide",
);
assert.equal(
  get("text/event-stream").status,
  405,
  "clients asking for a stream get 405",
);
const post = await (ep.POST as (c: unknown) => Promise<Response>)({
  request: new Request("https://x/mcp", {
    method: "POST",
    body: '{"jsonrpc":"2.0","method":"notifications/initialized"}',
  }),
  url: new URL("https://x/mcp"),
});
assert.equal(post.status, 202, "notification POST answers 202");
console.log("mcp ok");
