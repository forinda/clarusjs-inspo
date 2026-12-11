import { mcpEndpoint } from "~/lib/mcp/core.ts";
import { createSiteMcp } from "~/lib/mcp/site.ts";

// /mcp: the site's MCP server for AI agents (Streamable HTTP, stateless). Connect a client to
// https://inspo.clarusjs.com/mcp (setup guide: /agents, where browsers are sent). Runs as a server endpoint (a Netlify Function in production).
export const { POST, GET, DELETE } = mcpEndpoint(createSiteMcp, {
  page: "/agents",
});
