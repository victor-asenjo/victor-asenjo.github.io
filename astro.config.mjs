import { execFileSync } from "node:child_process";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// The sitemap's "last modified" dates come from git, so nobody has to keep them by hand.
function lastCommit(...paths) {
  try {
    return execFileSync("git", ["log", "-1", "--format=%cI", "--", ...paths], { encoding: "utf8" }).trim() || undefined;
  } catch {
    return undefined;
  }
}

export default defineConfig({
  site: "https://victor-asenjo.github.io",
  trailingSlash: "always",
  build: { assets: "assets", inlineStylesheets: "never" },
  prefetch: { prefetchAll: true, defaultStrategy: "hover" },
  integrations: [
    sitemap({
      serialize(item) {
        const slug = item.url.match(/\/work\/([^/]+)\/$/)?.[1];
        const lastmod = slug ? lastCommit(`src/content/projects/${slug}`) : lastCommit("src/content", "src/data", "src/pages");
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
});
