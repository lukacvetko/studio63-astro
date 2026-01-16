import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        vendor: "src/prebundled/vendor.js", // Path to your vendor-specific entry point
      },
      output: {
        format: "iife", // Browser-compatible bundle (IIFE)
        entryFileNames: "vendor.js", // Output file name
      },
    },

    outDir: "public/scripts",

    emptyOutDir: false,
  },

  publicDir: false,
});