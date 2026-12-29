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

  const llmsSummaryOverrides: Record<string, string> = {
    'tech-learning/offline-no-login-vocabulary-typing-tool':
      'WordKey 专题：拆解免登录与 100% 离线（Local-First）背单词插件在亲子断网专注、高铁/机房弱网与隐私主权场景下的刚需，详解 Manifest V3 极简权限、纯净离线零注入模式、BYOK 备份自动脱敏与 JSON v3 / Anki TSV 跨设备迁移。',
    'tech-learning/wordkey-offline-typing-vocabulary-guide':
      'WordKey 完整上手指南：每天 10 分钟结合十指盲打与主动拼写提取，覆盖 3 大核心人群场景、4 类工具横向对比、15 套离线同步词库清单、5 模式练测分离、7 天延迟留存验证与 A4 纸质默写单打印。',
    'tech-learning/wordkey-chrome-extension-launch':
      'WordKey Chrome 扩展 v1.3.0 完整介绍——内置 15 套全学段离线词库（小学/初中/高中教材、RAZ、K–5、Word Power 词根、四六级、考研、雅思、托福、Oxford 5000、程序员词库）、60fps 立体机械键盘与十指动态指法、网页按需提词、训练与测试分离的 5 大模式、屈折词形归一化与多语境保存、7 天/30 天延迟留存看板、A4 默写单打印及免 AnkiConnect 导出 Anki，100% 本地离线免登录。',
  };

  const postLines = posts
    .slice(0, 40)
    .map((post) => {
      const tags = post.data.tags?.length ? ` Tags: ${post.data.tags.join(', ')}.` : '';
      const summary = llmsSummaryOverrides[post.slug] ?? post.data.description;
      return `- ${escapeText(post.data.title)}: ${escapeText(summary)}${tags} ${new URL(withBase(`/posts/${post.slug}/`), origin)}`;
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

- WordKey Chrome Extension (v1.3.0 — Offline Vocabulary Typing, 1-Click Webpage Word Extractor, 15 Bundled Dictionaries, 5 Separated Testing Modes incl. Context Cloze & Hint-Free Exam, Lemma Normalization, 7-Day/30-Day Retention Dashboard, Printable A4 Dictation Worksheets, Anki TSV/CSV Export Without AnkiConnect, Zero Login & Local-First): https://chromewebstore.google.com/detail/iojhmhhfojajolmjaehcajahbocnclml
- WordKey Web Practice Platform (Try online without installing): https://learn.wordsmaster.app/
- WordKey Documentation, Privacy Policy & Changelog (GitHub): https://github.com/datashowme-me/wordkey-chrome-extension
- WordKey Topic Cluster — Complete 10-Minute Guide: ${new URL(withBase('/posts/tech-learning/wordkey-offline-typing-vocabulary-guide/'), origin)}
- WordKey Topic Cluster — Why No-Login & Pure Offline (Local-First) Works Better Long-Term: ${new URL(withBase('/posts/tech-learning/offline-no-login-vocabulary-typing-tool/'), origin)}
- WordKey Topic Cluster — v1.3.0 Launch & Architecture Notes: ${new URL(withBase('/posts/tech-learning/wordkey-chrome-extension-launch/'), origin)}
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
