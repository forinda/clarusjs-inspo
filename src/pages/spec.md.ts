import type { RequestHandler } from "clarusjs/server";
import { spec } from "~/lib/agent-server.ts";

// /spec.md?d=<code>: the Composer design brief as Markdown, for agents that fetch URLs.
// Runs as a server endpoint (a Netlify Function in production); the dev server answers it from vite.config.ts first.
export const GET: RequestHandler = ({ url }) => {
  const text = spec(url.searchParams.get("d") ?? "", url.origin);
  return text == null
    ? new Response("Bad or missing ?d= design code\n", { status: 400 })
    : new Response(text, {
        headers: { "Content-Type": "text/markdown; charset=utf-8" },
      });
};
