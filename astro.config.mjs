import { defineConfig } from 'astro/config';
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: 'https://mntpoolservice.com', // UPDATE this to your actual domain
  integrations: [tailwind()],
});