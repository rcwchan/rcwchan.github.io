import { defineConfig } from 'astro/config';

// Custom domain from the CNAME file (public/CNAME).
export default defineConfig({
  site: 'https://rchan.dev',
  // Keep the space between text and a following link when it falls at a line break.
  compressHTML: false,
});
