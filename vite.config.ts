import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import clarus from "clarusjs/vite";
import markdown from "@clarusjs/content";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [
    tailwind(),
    clarus({
      // Concept pages under src/pages/learn are Markdown, with live components inside.
      sources: [markdown({ layout: "/src/layouts/learn-layout.tscl", components: "/src/components" })],
      layouts: [
        {
          layout: "/src/layouts/base-layout.tscl",
          include: ["/*"],
        },
      ],
    }),
  ],
});
