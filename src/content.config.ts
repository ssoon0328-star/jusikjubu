import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 시황 글 모음. src/content/posts/ 에 .md 파일을 넣으면 자동으로 사이트에 반영됩니다.
// (파일명이 _로 시작하면 무시됩니다 — 임시 글 보관용)
const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(), // 발행일 (YYYY-MM-DD)
    market: z.enum(['us', 'kr']), // us=미국(아침공부) / kr=한국(저녁공부)
    summary: z.string().optional(), // 목록에 보일 한 줄 요약
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { posts };
