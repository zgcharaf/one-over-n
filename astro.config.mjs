import {defineConfig} from 'astro/config';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
export default defineConfig({site:'https://zgcharaf.github.io',base:'/one-over-n/',integrations:[mdx()],markdown:{remarkPlugins:[remarkMath],rehypePlugins:[rehypeKatex]}});
