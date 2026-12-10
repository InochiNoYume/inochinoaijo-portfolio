import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  site: 'https://inochi.example',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
