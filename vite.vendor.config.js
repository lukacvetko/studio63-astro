import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/prebundled/vendor.js",
      name: "Vendor",
      fileName: "vendor",
    },
    outDir: "public/scripts",
    rollupOptions: {
      // Ensure jQuery stays in the bundle
      external: [],
    },
  },
});