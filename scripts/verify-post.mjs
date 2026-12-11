#!/usr/bin/env node
/**
 * Local post-publish verification wrapper combining:
 * 1) Optional production build (`npm run build`)
 * 2) `.agents/skills/seo-article-publish/scripts/verify-seo.sh <slug>` (24 checks)
 * 3) Post-specific sanity checks: frontmatter fields, committed per-post OG card,
 *    body image alt text + asset existence, and accidental `<pre>` regression detection.
 *
 * Usage:
 *   npm run verify:post -- investment/40-long-term-holding-vs-stop-loss
 *   npm run verify:post -- investment/40-long-term-holding-vs-stop-loss --skip-build
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const args = process.argv.slice(2);
const skipBuild = args.includes('--skip-build');
const rawSlug = args.find((a) => !a.startsWith('--'));

if (!rawSlug) {
  console.error('Usage: npm run verify:post -- <category/slug> [--skip-build]');
  process.exit(1);
}

const slug = rawSlug
  .replace(/^src\/content\/posts\//, '')
  .replace(/\.mdx?$/, '')
  .replace(/^\/+|\/+$/g, '');

const root = process.cwd();
const mdPath = path.join(root, 'src', 'content', 'posts', `${slug}.md`);
const mdxPath = path.join(root, 'src', 'content', 'posts', `${slug}.mdx`);
const sourcePath = fs.existsSync(mdPath) ? mdPath : fs.existsSync(mdxPath) ? mdxPath : null;

let failCount = 0;
let passCount = 0;

function pass(msg) {
  passCount += 1;
  console.log(`  PASS  ${msg}`);
}

function fail(msg) {
  failCount += 1;
  console.error(`  FAIL  ${msg}`);
}

function run(cmd, cmdArgs) {
  const res = spawnSync(cmd, cmdArgs, { stdio: 'inherit', cwd: root });
  if (res.status !== 0) {
    process.exit(res.status ?? 1);
  }
}

if (!sourcePath) {
  console.error(`Post source file not found for slug "${slug}" under src/content/posts/`);
  process.exit(1);
}

if (!skipBuild) {
  console.log('== Step 1/3: Building site (npm run build) ==');
  run('npm', ['run', 'build']);
} else {
  console.log('== Step 1/3: Skipped build (--skip-build) ==');
}

console.log(`\n== Step 2/3: Running verify-seo.sh for ${slug} ==`);
run('bash', ['.agents/skills/seo-article-publish/scripts/verify-seo.sh', slug]);

console.log(`\n== Step 3/3: Post content, OG asset & HTML sanity checks ==`);

const rawSource = fs.readFileSync(sourcePath, 'utf8');
const fmMatch = rawSource.match(/^---\r?\n([\s\S]*?)\r?\n---/);
if (!fmMatch) {
  fail('YAML frontmatter block missing');
} else {
  const fm = fmMatch[1];
  const hasTitle = /^title:\s*.+/m.test(fm);
  const hasDate = /^(date|publishDate):\s*.+/m.test(fm);
  const hasDesc = /^description:\s*.+/m.test(fm);
  const hasTags = /^tags:\s*.+/m.test(fm);
  const hasTakeaways = /^takeaways:\s*/m.test(fm);

  hasTitle ? pass('frontmatter: title present') : fail('frontmatter: title missing');
  hasDate ? pass('frontmatter: date/publishDate present') : fail('frontmatter: date/publishDate missing');
  hasDesc ? pass('frontmatter: description present') : fail('frontmatter: description missing');
  hasTags ? pass('frontmatter: tags present') : fail('frontmatter: tags missing');
  hasTakeaways ? pass('frontmatter: takeaways present') : fail('frontmatter: takeaways missing');
}

const ogFile = path.join(root, 'public', 'og', 'posts', `${slug}.jpg`);
if (fs.existsSync(ogFile) && fs.statSync(ogFile).size > 0) {
  pass(`per-post OG card committed: public/og/posts/${slug}.jpg`);
} else {
  fail(`per-post OG card missing: public/og/posts/${slug}.jpg (Linux CI will fall back to shared OG image)`);
}

const distHtmlPath = path.join(root, 'dist', 'posts', slug, 'index.html');
if (!fs.existsSync(distHtmlPath)) {
  fail(`emitted HTML not found: dist/posts/${slug}/index.html`);
} else {
  const html = fs.readFileSync(distHtmlPath, 'utf8');

  // Check images inside article body / page
  const imgMatches = [...html.matchAll(/<img\b[^>]*>/gi)];
  const missingAlt = [];
  const missingAssets = [];
  for (const m of imgMatches) {
    const tag = m[0];
    const src = tag.match(/\bsrc="([^"]+)"/i)?.[1] || '';
    const alt = tag.match(/\balt="([^"]*)"/i)?.[1];
    if (alt === undefined || alt.trim() === '') {
      missingAlt.push(src || '(unknown img)');
    }
    if (src.startsWith('/')) {
      const assetPath = path.join(root, 'dist', src.slice(1));
      if (!fs.existsSync(assetPath)) {
        missingAssets.push(src);
      }
    }
  }
  if (missingAlt.length === 0) {
    pass(`all ${imgMatches.length} rendered <img> tags have non-empty alt text`);
  } else {
    fail(`images missing alt text: ${missingAlt.join(', ')}`);
  }
  if (missingAssets.length === 0) {
    pass('all local <img> assets exist in dist/');
  } else {
    fail(`broken local image references: ${missingAssets.join(', ')}`);
  }

  // Check accidental <pre> blocks when source has no fenced code blocks
  const bodyWithoutFm = fmMatch ? rawSource.slice(fmMatch[0].length) : rawSource;
  const sourceHasFences = /^```/m.test(bodyWithoutFm);
  const preCount = (html.match(/<pre[\s>]/gi) || []).length;
  if (!sourceHasFences && preCount > 0) {
    fail(`found ${preCount} <pre> block(s) in HTML even though source has no fenced code blocks (check indented HTML/Markdown)`);
  } else {
    pass(`no unintended <pre> rendering (${preCount} <pre> blocks; fenced code in source: ${sourceHasFences})`);
  }
}

console.log(`\nPost sanity result: ${passCount} passed, ${failCount} failed`);
if (failCount > 0) {
  process.exit(1);
}
