import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  site: 'https://studio63.rs',
  output: 'static',
  buildDir: './build',
  scopedStyleStrategy: 'class',
  // Astro 7 defaults to 'jsx', which drops whitespace between inline elements
  compressHTML: true,
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src/', import.meta.url)),
        '@layouts': fileURLToPath(new URL('./src/layouts', import.meta.url)),
        
      },
    },
  },
});
