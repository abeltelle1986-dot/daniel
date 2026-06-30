// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: 'https://abeltelle1986-dot.github.io',
  base: '/daniel',
  integrations: [react()],
});
