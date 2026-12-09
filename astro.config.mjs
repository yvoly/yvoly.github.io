import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://yvoly.github.io",
  trailingSlash: "always",
  markdown: {
    shikiConfig: {
      theme: "catppuccin-latte",
    },
  },
  publicDir: "./static",
});
