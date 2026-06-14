import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://abdutlgz.github.io',
  integrations: [tailwind()],
});
