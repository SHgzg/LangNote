import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const target = process.env.NOTE_SITE || 'iNote';
if (!['iNote', 'LangNote', 'project'].includes(target)) {
  throw new Error(`Unsupported NOTE_SITE: ${target}`);
}

export default defineConfig({
  site: 'https://shgzg.github.io',
  base: `/${target}`,
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true
    }
  }
});
