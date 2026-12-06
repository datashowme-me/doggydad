#!/usr/bin/env node
/**
 * Generate a unique 16:9 social/OG image (JPEG) for every blog post.
 *
 * - Renders a branded SVG card from each post's frontmatter (title, description, category, date).
 * - Rasterizes SVG -> JPEG locally via macOS `sips` (only for posts missing an image).
 * - Writes src/lib/og-manifest.json listing slugs that have a rasterized image.
 *
 * Output: public/og/posts/<slug>.jpg — COMMITTED to the repo so Cloudflare's
 * Linux build can serve per-post OG cards without any rasterizer. Use
 * `--force` to regenerate an existing image (e.g. after a title change).
 *
 * Run: node scripts/generate-og.mjs [--force]
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, statSync, unlinkSync, existsSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const POSTS_DIR = join(ROOT, 'src', 'content', 'posts');
const OUT_DIR = join(ROOT, 'public', 'og', 'posts');
const MANIFEST_PATH = join(ROOT, 'src', 'lib', 'og-manifest.json');

const W = 1400;
const H = 788;
const ACCENTS = {
  'reading-notes': '#a34a2a',
  'turing-award': '#8b641f',
  'tech-learning': '#315f59',
  investment: '#41633f',
  general: '#695b77'
};
const CATEGORY_NAMES = {
  'reading-notes': '读书笔记',
  'turing-award': '图灵奖系列',
  'tech-learning': '技术学习',
  investment: '投资笔记',
  general: '随笔'
};

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function charUnits(ch) {
  const c = ch.codePointAt(0);
  return c > 0x2e80 ? 1 : 0.56; // CJK/fullwidth = 1, latin ≈ 0.56
}
function wrap(text, maxUnits) {
  const lines = [];
  let cur = '';
  let units = 0;
  for (const ch of String(text)) {
    const u = charUnits(ch);
    if (units + u > maxUnits && cur) {
      lines.push(cur);
      cur = ch;
      units = u;
    } else {
      cur += ch;
      units += u;
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

function frontmatter(md) {
  const m = md.match(/^---\s*\n([\s\S]*?)\n---/);
  const fm = m ? m[1] : '';
  const grab = (key) => {
    const r = new RegExp(`^${key}:\\s*(.+)$`, 'm');
    const hit = fm.match(r);
    if (!hit) return '';
    return hit[1].trim().replace(/^['"]|['"]$/g, '');
  };
  return {
    title: grab('title'),
    description: grab('description'),
    date: (grab('date') || grab('publishDate')).slice(0, 10)
  };
}

function renderSvg({ title, description, date, category }) {
  const accent = ACCENTS[category] || '#695b77';
  const catName = CATEGORY_NAMES[category] || category;

  const titleLines = wrap(title || 'Untitled', 15).slice(0, 3);
  const desc = description || '';
  const descLines = wrap(desc.length > 70 ? desc.slice(0, 70) + '…' : desc, 34).slice(0, 2);

  const titleTop = 320;
  const titleLH = 88;
  const descTop = titleTop + titleLines.length * titleLH + 20;
  const descLH = 46;

  const titleText = titleLines
    .map((l, i) => `<text x="120" y="${titleTop + i * titleLH}" font-size="62" font-weight="700" fill="#f8fafc">${esc(l)}</text>`)
    .join('\n  ');
  const descText = descLines
    .map((l, i) => `<text x="120" y="${descTop + i * descLH}" font-size="30" fill="#cbd5e1">${esc(l)}</text>`)
    .join('\n  ');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e293b"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="0" y="0" width="${W}" height="10" fill="${accent}"/>
  <circle cx="${W - 200}" cy="180" r="260" fill="${accent}" opacity="0.07"/>

  <text x="120" y="120" font-size="26" font-weight="700" fill="${accent}">${esc(catName)}</text>
  ${date ? `<text x="${W - 120}" y="120" font-size="26" text-anchor="end" fill="#64748b">${esc(date)}</text>` : ''}

  ${titleText}
  ${descText}

  <line x1="120" y1="700" x2="${W - 120}" y2="700" stroke="#334155" stroke-width="1"/>
  <text x="120" y="744" font-size="26" fill="#94a3b8">WordsMaster · DoggyDad</text>
  <text x="${W - 120}" y="744" font-size="26" text-anchor="end" fill="#64748b">wordsmaster.app</text>
</svg>
`;
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) yield* walk(full);
    else if (name.endsWith('.md')) yield full;
  }
}

const manifest = [];
let existing = 0;
let generated = 0;
let skipped = 0;
const force = process.argv.includes('--force');

for (const file of walk(POSTS_DIR)) {
  const rel = relative(POSTS_DIR, file).split(sep).join('/');
  const slug = rel.replace(/\.md$/, '').toLowerCase(); // match Astro's normalized content slug
  const outRel = `${slug}.jpg`;
  const outPath = join(OUT_DIR, outRel);

  // Prefer an already-rasterized image (committed in the repo), so Cloudflare's
  // Linux build never needs to rasterize anything itself.
  if (existsSync(outPath) && !force) {
    manifest.push({ slug, image: `/og/posts/${outRel}` });
    existing += 1;
    continue;
  }

  // Missing (or --force): try to rasterize locally via macOS `sips`.
  const category = slug.split('/')[0];
  const { title, description, date } = frontmatter(readFileSync(file, 'utf8'));
  const svg = renderSvg({ title, description, date, category });
  mkdirSync(dirname(outPath), { recursive: true });

  const tmpSvg = join(tmpdir(), `og-${slug.replace(/\//g, '_')}.svg`);
  writeFileSync(tmpSvg, svg);

  let wroteJpg = false;
  try {
    if (existsSync(outPath)) unlinkSync(outPath);
    execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '85', tmpSvg, '--out', outPath], { stdio: 'ignore' });
    wroteJpg = true;
    generated += 1;
  } catch {
    skipped += 1;
  }

  // Only advertise slugs that have a real rasterized image. Slugs without one
  // fall back to the shared /og-image.png in BaseLayout (never a dangling 404).
  if (wroteJpg) manifest.push({ slug, image: `/og/posts/${outRel}` });
}

writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
console.log(`generate-og: ${existing} existing, ${generated} generated, ${skipped} skipped (shared og-image) — ${manifest.length} posts`);
console.log(`manifest -> ${relative(ROOT, MANIFEST_PATH)}`);
