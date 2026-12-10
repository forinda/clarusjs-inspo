import { defineConfig, runnerImport, type Connect, type Plugin } from "vite";
import tailwind from "@tailwindcss/vite";
import clarus from "clarusjs/vite";
import markdown from "@clarusjs/content";
import { website } from "clarusjs/seo";

type AgentServer = typeof import("./src/lib/agent-server.ts");
const agentModule = "/src/lib/agent-server.ts";
const types: Record<string, string> = {
  md: "text/markdown",
  txt: "text/plain",
  css: "text/css",
};

/**
 * Files for AI agents (src/lib/agent-brief.ts): /llms.txt, /gallery/<kind>.md, /components/<id>.md,
 * /learn/<slug>.md and /design-kit.css, served in dev/preview and written into the build;
 * plus /spec.md?d=<code>, which needs a server (dev/preview) to decode the design.
 */
function agentFiles(): Plugin {
  const serve =
    (load: () => Promise<AgentServer>): Connect.NextHandleFunction =>
    async (req, res, next) => {
      const url = new URL(req.url ?? "/", "http://x");
      const path = url.pathname.slice(1);
      if (!/\.(md|txt|css)$/.test(path)) return next();
      const mod = await load();
      const origin = `http://${req.headers.host}`;
      const text =
        path === "spec.md"
          ? mod.spec(url.searchParams.get("d") ?? "", origin)
          : mod.files()[path];
      if (text == null)
        return path === "spec.md"
          ? res.writeHead(400).end("Bad or missing ?d= design code\n")
          : next();
      res.setHeader(
        "Content-Type",
        `${types[path.split(".").pop()!]}; charset=utf-8`,
      );
      res.end(text);
    };
  // ponytail: preview/build load the module through a bare runner (configFile: false); fine while it only needs ?raw and import.meta.glob.
  const bare = () =>
    runnerImport<AgentServer>(agentModule, { configFile: false }).then(
      (r) => r.module,
    );
  return {
    name: "agent-files",
    configureServer: (server) =>
      void server.middlewares.use(
        serve(() => server.ssrLoadModule(agentModule) as Promise<AgentServer>),
      ),
    configurePreviewServer: (server) =>
      void server.middlewares.use(serve(bare)),
    applyToEnvironment: (env) => env.name === "client",
    async generateBundle() {
      for (const [fileName, source] of Object.entries((await bare()).files()))
        this.emitFile({ type: "asset", fileName, source });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  // @clarusjs/editor's dist imports @clarusjs/ui-primitives, which publishes .ts sources Node can't load when SSR
  // externalizes them: bundle both for SSR.
  // ponytail: remove when https://github.com/forinda/clarusjs/issues/1163 lands
  ssr: { noExternal: ["@clarusjs/editor", "@clarusjs/ui-primitives"] },
  // The editor's parts (.tscl under node_modules, e.g. field.tscl) import its subpaths, which the dependency scan
  // never sees: unoptimized, they load a second prosemirror-model next to the pre-bundled one. Pre-bundle them together.
  // ponytail: remove when https://github.com/forinda/clarusjs/issues/1166 lands
  optimizeDeps: {
    include: [
      "@clarusjs/editor",
      "@clarusjs/editor/editor",
      "@clarusjs/editor/extensions",
      "@clarusjs/editor/plain-text",
      "@clarusjs/editor/registry",
      "@clarusjs/editor/suggestion",
      "@clarusjs/editor/toolbar",
      "@clarusjs/editor/content",
      "prosemirror-model",
      "prosemirror-state",
      "prosemirror-view",
      "@clarusjs/editor > prosemirror-transform",
    ],
  },
  plugins: [
    agentFiles(),
    tailwind(),
    clarus({
      // /spec.md (src/pages/spec.md.ts) runs as a Netlify Function; every page stays a static file.
      adapter: "netlify",
      // Headless parts as <cl-*> tags (cl-switch, cl-tabs…); inspo styles them by data-part in src/prims.css.
      components: {
        libraries: [{ from: "@clarusjs/ui-primitives", prefix: "cl" }],
      },
      // Public origin for canonical links, Open Graph/Twitter cards, sitemap.xml and robots.txt.
      site: {
        url: "https://inspo.clarusjs.com",
        name: "clarusjs-inspo",
        image: "/og.png",
      },
      // The site card's size and alt (a page that sets its own og:image sets these too), and the site's name for search.
      head: {
        tags: [
          ["meta", { property: "og:image:width", content: "1200" }],
          ["meta", { property: "og:image:height", content: "630" }],
          [
            "meta",
            {
              property: "og:image:alt",
              content:
                "clarusjs-inspo: UI inspiration you can build from, with the Composer beside a themed page preview",
            },
          ],
        ],
        jsonLd: website({
          name: "clarusjs-inspo",
          url: "https://inspo.clarusjs.com/",
        }),
      },
      // Concept pages under src/pages/learn are Markdown, with live components inside.
      sources: [
        markdown({
          layout: "/src/layouts/learn-layout.tscl",
          components: "/src/components",
        }),
      ],
    }),
  ],
});
