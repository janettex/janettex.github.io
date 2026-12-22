// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://janettexiao.com',
  build: { format: 'file' },
  trailingSlash: 'never',
});
