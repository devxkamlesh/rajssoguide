// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Fully static site. Cloudflare serves /page/ from dist/page/index.html,
// so every internal link, canonical and sitemap URL ends with a slash.
export default defineConfig({
  site: "https://rajssoidguide.in",
  trailingSlash: "always",
  build: {
    format: "directory",
    inlineStylesheets: "always",
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes("/404"),
      // Keep in step with SITE.lastChecked in src/data/site.ts.
      lastmod: new Date("2026-12-18"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
