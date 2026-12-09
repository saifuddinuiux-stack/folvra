import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  // The page relies on exact whitespace between inline elements and on its
  // own script order; disable compression and Vite style inlining.
  compressHTML: false,
  build: {
    inlineStylesheets: "never",
  },
  server: {
    port: 4173,
  },
  devToolbar: {
    enabled: false,
  },
});
