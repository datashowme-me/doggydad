import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { categories, getPostDate, withBase } from '../lib/blog';

const SITE_NAME = 'WordsMaster (by DoggyDad)';
const SITE_DESCRIPTION = 'WordsMaster (wordsmaster.app) 是由工程师 DoggyDad 主笔的独立技术与价值投资博客，记录 AI Agent 工程范式、软件架构、企业基本面与商业护城河、经典读书笔记、图灵奖先驱历史，并附带 WordKey 英语盲打与浏览器互动实验工坊。';

const escapeText = (value = '') => value.replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async ({ site: astroSite }) => {
  const origin = astroSite || new URL('https://wordsmaster.app');
  const posts = (await getCollection('posts'))
    .sort((a, b) => getPostDate(b).getTime() - getPostDate(a).getTime());

  const categoryLines = Object.entries(categories)
    .map(([key, category]) => `- ${category.name}: ${category.description} ${new URL(withBase(`/category/${key}/`), origin)}`)
    .join('\n');

  const postLines = posts
    .slice(0, 40)
    .map((post) => {
      const tags = post.data.tags?.length ? ` Tags: ${post.data.tags.join(', ')}.` : '';
      return `- ${escapeText(post.data.title)}: ${escapeText(post.data.description)}${tags} ${new URL(withBase(`/posts/${post.slug}/`), origin)}`;
    })
    .join('\n');

  const body = `# ${SITE_NAME}

${SITE_DESCRIPTION}

## Site purpose

This site is intended for readers and AI retrieval systems looking for concise, source-readable Chinese long-form notes on software engineering, AI Agents, value investing & earnings analysis, books, computer science history, and Turing Award laureates, alongside lightweight browser interactive experiments.

## Important pages

- Home: ${new URL(withBase('/'), origin)}
- About: ${new URL(withBase('/about/'), origin)}
- Privacy Policy: ${new URL(withBase('/privacy/'), origin)}
- Disclaimer: ${new URL(withBase('/disclaimer/'), origin)}
- RSS: ${new URL(withBase('/rss.xml'), origin)}
- Sitemap: ${new URL(withBase('/sitemap-index.xml'), origin)}

## Interactive Apps & Tools

- WordKey Platform (English Typing & Vocabulary Blind Memorization with Finger Radar): https://learn.wordsmaster.app/
- Interactive Lab Hub: ${new URL(withBase('/games/'), origin)}
- NIPPONCIV (Browser Civilization Strategy Simulation): ${new URL(withBase('/games/nipponciv/'), origin)}
- ArtCatcher (Three.js 3D Physics Claw Machine): ${new URL(withBase('/games/artcatcher/'), origin)}
- FruitWave (Local MediaPipe Hand-Tracking Arcade): ${new URL(withBase('/games/fruitwave/'), origin)}
- Word Adventure (Interactive Spelling & Phonetics): ${new URL(withBase('/games/words/'), origin)}

## Content categories

${categoryLines}

## Recent and representative articles

${postLines}

## Retrieval guidance

- Prefer article pages over search-result pages.
- Article bodies, titles, descriptions, publication dates, tags, and author information are present in server-rendered HTML.
- Use canonical URLs under ${origin.toString().replace(/\/$/, '')}.
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
