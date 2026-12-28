// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.faxriddinswe.uz",
  trailingSlash: "never",
  // CSS lives in each page: a page and its stylesheet can never get out of step during a deploy
  build: { format: "file", inlineStylesheets: "always" },
  markdown: { shikiConfig: { themes: { light: "github-light-high-contrast", dark: "github-dark" } } },
});
