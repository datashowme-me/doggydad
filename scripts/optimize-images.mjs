#!/usr/bin/env node
/**
 * Optimize blog post images for the web.
 *
 * - Reads pixel dimensions with zero dependencies (JPEG/PNG/SVG header parsing).
 * - Generates WebP (full + 720w mobile) via `cwebp`, falling back to `ffmpeg`.
 * - Writes src/lib/image-manifest.json consumed by src/lib/rehype-image-optimize.mjs.
 *
 * Run: node scripts/optimize-images.mjs
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const IMG_DIR = join(ROOT, 'public', 'images', 'posts');
const MANIFEST_PATH = join(ROOT, 'src', 'lib', 'image-manifest.json');

const RASTER = new Set(['.jpg', '.jpeg', '.png']);

// ---- dimension parsing (no deps) ----
function jpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  const SOF = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) { i += 1; continue; }
    const marker = buf[i + 1];
    if (SOF.has(marker)) {
      return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
    }
    if (marker === 0xd8 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; } // no length
    const len = buf.readUInt16BE(i + 2);
    i += 2 + len;
  }
  return null;
}

function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47 || buf.readUInt32BE(12) !== 0x49484452) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function svgSize(text) {
  const wh = /<svg[^>]*\bwidth="([\d.]+)"[^>]*\bheight="([\d.]+)"/i.exec(text)
    || /<svg[^>]*\bheight="([\d.]+)"[^>]*\bwidth="([\d.]+)"/i.exec(text);
  if (wh) return { width: Math.round(parseFloat(wh[1])), height: Math.round(parseFloat(wh[2])) };
  const vb = /<svg[^>]*\bviewBox="\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)"/i.exec(text);
  if (vb) return { width: Math.round(parseFloat(vb[3])), height: Math.round(parseFloat(vb[4])) };
  return null;
}

function getSize(path, ext) {
  const buf = readFileSync(path);
  if (ext === '.jpg' || ext === '.jpeg') return jpegSize(buf);
  if (ext === '.png') return pngSize(buf);
  if (ext === '.svg') return svgSize(buf.toString('utf8'));
  return null;
}

// ---- webp tooling ----
function haveCmd(cmd) {
  try { execFileSync(cmd, ['-version'], { stdio: 'ignore' }); return true; } catch { return false; }
}
const CWEBP = haveCmd('cwebp');
const FFMPEG = haveCmd('ffmpeg');

function makeWebp(src, dst, width) {
  if (existsSync(dst) && statSync(dst).mtimeMs >= statSync(src).mtimeMs) return existsSync(dst);
  try {
    if (CWEBP) {
      const args = ['-q', '78', '-m', '6', '-quiet'];
      if (width) args.push('-resize', String(width), '0');
      args.push(src, '-o', dst);
      execFileSync('cwebp', args, { stdio: 'ignore' });
    } else if (FFMPEG) {
      const args = ['-y', '-i', src, '-c:v', 'libwebp', '-q:v', '78'];
      if (width) args.push('-vf', `scale=${width}:-1`);
      args.push(dst);
      execFileSync('ffmpeg', args, { stdio: 'ignore' });
    } else {
      return false;
    }
    return existsSync(dst);
  } catch {
    return false;
  }
}

// ---- scan ----
function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) yield* walk(full);
    else if (RASTER.has(extname(name).toLowerCase()) || extname(name).toLowerCase() === '.svg') yield full;
  }
}

const manifest = {};
let saved = 0;
let generated = 0;

if (!existsSync(IMG_DIR)) {
  console.error('Image dir not found:', IMG_DIR);
  process.exit(1);
}

for (const file of walk(IMG_DIR)) {
  const ext = extname(file).toLowerCase();
  const key = '/images/posts/' + relative(IMG_DIR, file).split(sep).join('/');
  const size = getSize(file, ext);
  const entry = { width: size?.width, height: size?.height, webp: false, smallWebp: false };

  if (RASTER.has(ext) && size?.width) {
    const webpPath = file.slice(0, -ext.length) + '.webp';
    const smallPath = file.slice(0, -ext.length) + '.720w.webp';
    entry.webp = makeWebp(file, webpPath);
    entry.smallWebp = size.width > 720 ? makeWebp(file, smallPath, 720) : false;
    if (entry.webp) generated += 1;
    if (entry.smallWebp) generated += 1;
  }

  const origBytes = statSync(file).size;
  let newBytes = origBytes;
  if (entry.webp) newBytes = statSync(file.slice(0, -ext.length) + '.webp').size;
  saved += origBytes - newBytes;

  manifest[key] = entry;
}

writeFileSync(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n');
console.log(`optimize-images: ${Object.keys(manifest).length} images, ${generated} webp generated, saved ${(saved / 1024 / 1024).toFixed(2)} MB vs full-size raster`);
console.log(`manifest -> ${relative(ROOT, MANIFEST_PATH)}`);
