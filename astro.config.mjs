import { defineConfig } from 'astro/config';
import { site } from './src/data/site.js';

export default defineConfig({
  site: site.url,
  // Keep the CSS understandable to older phones (for example iPhones before iOS 16.4).
  vite: { build: { cssTarget: ['safari13', 'chrome80'] } },
});
