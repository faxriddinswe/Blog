// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://faxriddinswe.uz",
  trailingSlash: "never",
  build: { format: "file" },
  markdown: { shikiConfig: { themes: { light: "github-light-high-contrast", dark: "github-dark" } } },
});
