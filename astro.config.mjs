import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

// Published at https://dimasta.github.io/electricity_tutirial/
export default defineConfig({
  site: 'https://dimasta.github.io',
  base: '/electricity_tutirial',
  trailingSlash: 'always',
  integrations: [preact()],
});
