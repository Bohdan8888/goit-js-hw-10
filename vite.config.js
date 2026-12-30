import { fileURLToPath } from 'node:url';
import { globSync } from 'glob';
import sortMediaQueries from 'postcss-sort-media-queries';
import { defineConfig } from 'vite';

const sourceRoot = fileURLToPath(new URL('./src/', import.meta.url));

export default defineConfig({
  root: sourceRoot,
  base: './',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
    sourcemap: true,
    rolldownOptions: {
      input: globSync('*.html', { cwd: sourceRoot, absolute: true }),
    },
  },
  plugins: [sortMediaQueries({ sort: 'mobile-first' })],
});
