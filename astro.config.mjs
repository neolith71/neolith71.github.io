import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { remarkCallouts } from './src/plugins/remark-callouts.mjs';
import { remarkMermaid } from './src/plugins/remark-mermaid.mjs';
import { rehypeCodeWrapper } from './src/plugins/rehype-code-wrapper.mjs';
import { SITE } from './src/config/site.ts';

export default defineConfig({
  site: process.env.SITE_URL || SITE.url,
  integrations: [
    mdx(),
    sitemap(),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [
      remarkMath,
      remarkCallouts,
      remarkMermaid,
    ],
    rehypePlugins: [
      rehypeKatex,
      rehypeCodeWrapper,
    ],
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
      wrap: false,
    },
  },
});
