// @ts-check

import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://vinayak-manjare.github.io',
	base: '/my-astro-blog',
	integrations: [mdx(), sitemap(), preact()],
});
