import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import rehypeHeadingAnchors from './src/lib/rehype-heading-anchors.mjs';

export default defineConfig({
  // Production serves www (apex 307-redirects to it), so canonical URLs use www.
  site: 'https://www.bessilabs.com',
  integrations: [mdx(), sitemap()],
  markdown: {
    rehypePlugins: [rehypeHeadingAnchors],
    shikiConfig: {
      theme: 'github-light',
      // Long lines scroll horizontally instead of wrapping.
      wrap: false,
    },
  },
});
