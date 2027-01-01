
// @ts-check
import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';

import remarkDirective from 'remark-directive';
import remarkBlogComponents from './src/utils/remark-blog-components.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://CozyRiKen.github.io',

  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkDirective,
        remarkBlogComponents,
      ],
    }),
  },
});
