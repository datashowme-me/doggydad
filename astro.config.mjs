import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkDemoteFirstHeading from './src/lib/remark-demote-first-heading.mjs';
import rehypeImageOptimize from './src/lib/rehype-image-optimize.mjs';
import { getSitemapDates } from './src/lib/sitemap-dates.mjs';

const site = process.env.SITE_URL || 'https://wordsmaster.app';
const { postDates, categoryDates, latestSiteDate } = getSitemapDates();

export default defineConfig({
  site,
  base: '/',
  output: 'static',
  server: {
    host: '0.0.0.0',
    port: 3000
  },
  vite: {
    server: {
      hmr: false
    },
    plugins: [
      {
        name: 'dev-sitemap-server',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/games/artcatcher' || req.url === '/games/nipponciv') {
              res.statusCode = 301;
              res.setHeader('Location', `${req.url}/`);
              return res.end();
            }
            if (req.url === '/games/artcatcher/' || req.url === '/games/nipponciv/') {
              req.url = `${req.url}index.html`;
            }
            if (req.url && req.url.includes('.task')) {
              res.setHeader('Content-Type', 'application/octet-stream');
            }
            if (req.url === '/sitemap-index.xml' || req.url === '/sitemap-0.xml') {
              const filePath = path.resolve(`./dist${req.url}`);
              if (fs.existsSync(filePath)) {
                res.setHeader('Content-Type', 'application/xml; charset=utf-8');
                return res.end(fs.readFileSync(filePath));
              }
            }
            if (req.url === '/sitemap.xml') {
              res.statusCode = 301;
              res.setHeader('Location', '/sitemap-index.xml');
              return res.end();
            }
            next();
          });
        },
        configurePreviewServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url === '/games/artcatcher' || req.url === '/games/nipponciv') {
              res.statusCode = 301;
              res.setHeader('Location', `${req.url}/`);
              return res.end();
            }
            if (req.url && req.url.includes('.task')) {
              res.setHeader('Content-Type', 'application/octet-stream');
            }
            next();
          });
        }
      }
    ]
  },
  integrations: [
    sitemap({
      customPages: [
        `${site.replace(/\/$/, '')}/games/artcatcher/`,
        `${site.replace(/\/$/, '')}/games/nipponciv/`
      ],
      filter: (page) =>
        !page.includes('/posts/general/getting-started') &&
        !page.includes('/sitemap.xml') &&
        !page.includes('/games/kousuan') &&
        !/\/search\/?$/.test(page),
      serialize(item) {
        const cleanUrl = item.url.replace(/\/$/, '');
        const origin = site.replace(/\/$/, '');

        delete item.changefreq;
        delete item.priority;

        // 1. Homepage
        if (cleanUrl === origin) {
          item.lastmod = new Date(latestSiteDate);
          return item;
        }

        // 2. Blog posts (real frontmatter / file dates)
        if (cleanUrl.startsWith(`${origin}/posts/`)) {
          const encodedSlug = cleanUrl.slice(`${origin}/posts/`.length);
          let rawSlug = encodedSlug.toLowerCase();
          try {
            rawSlug = decodeURIComponent(encodedSlug).toLowerCase();
          } catch {
            // keep rawSlug if malformed percent-encoding
          }
          const dateStr = postDates.get(rawSlug);
          if (dateStr) {
            item.lastmod = new Date(dateStr);
          }
          return item;
        }

        // 3. Category pages (latest real post date per category)
        if (cleanUrl.startsWith(`${origin}/category/`)) {
          const cat = cleanUrl.slice(`${origin}/category/`.length).toLowerCase();
          const dateStr = categoryDates.get(cat);
          if (dateStr) {
            item.lastmod = new Date(dateStr);
          } else {
            item.lastmod = new Date(latestSiteDate);
          }
          return item;
        }

        // 4. Compliance & core info pages
        if (cleanUrl === `${origin}/wordKey_privacy`) {
          item.lastmod = new Date('2026-11-20');
          return item;
        }
        if (
          cleanUrl === `${origin}/privacy` ||
          cleanUrl === `${origin}/disclaimer` ||
          cleanUrl === `${origin}/about`
        ) {
          item.lastmod = new Date('2026-11-30');
          return item;
        }

        // Omit invented lastmod for other generic pages rather than using fake dates
        delete item.lastmod;
        return item;
      }
    })
  ],
  redirects: {
    '/games/kousuan': '/games/math/',
    '/games/kousuan/': '/games/math/',
    '/sitemap.xml': '/sitemap-index.xml'
  },
  markdown: {
    remarkPlugins: [remarkDemoteFirstHeading],
    rehypePlugins: [rehypeImageOptimize],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true
    }
  }
});
