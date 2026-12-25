import { defineConfig } from 'astro/config';

// Vercel provides the live address at build time, so share previews work without editing this.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export default defineConfig({
  site: host ? `https://${host}` : 'http://localhost:4321',
});
