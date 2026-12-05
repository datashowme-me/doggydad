#!/usr/bin/env node
/**
 * Normalize raster post images to 16:9 (center crop, keep width).
 * One-time migration helper. Idempotent: skips images already at 16:9 (±1%).
 *
 * Run: node scripts/normalize-aspect.mjs
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, renameSync, statSync } from 'node:fs';
import { extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const IMG_DIR = join(ROOT, 'public', 'images', 'posts');
const RASTER = new Set(['.jpg', '.jpeg', '.png']);
const TARGET = 16 / 9;
const TOL = 0.01;

function probe(file) {
  const out = execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height', '-of', 'csv=s=x:p=0', file
  ], { encoding: 'utf8' }).trim();
  const [w, h] = out.split('x').map(Number);
  return { w, h };
}

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const st = statSync(full);
    if (st.isDirectory()) yield* walk(full);
    else if (RASTER.has(extname(name).toLowerCase())) yield full;
  }
}

let cropped = 0;
let skipped = 0;

for (const file of walk(IMG_DIR)) {
  const { w, h } = probe(file);
  if (!w || !h) continue;
  const ratio = w / h;
  if (Math.abs(ratio - TARGET) / TARGET < TOL) { skipped += 1; continue; }

  let nw = w;
  let nh = h;
  if (ratio > TARGET) nw = Math.round(h * TARGET); // too wide: crop sides
  else nh = Math.round(w / TARGET);                // too tall: crop top/bottom

  const tmp = file + '.crop-tmp' + extname(file);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', file, '-vf', `crop=${nw}:${nh}`, '-q:v', '2', tmp]);
  renameSync(tmp, file);
  cropped += 1;
  console.log(`${relative(ROOT, file)}  ${w}x${h} -> ${nw}x${nh}`);
}

console.log(`\nnormalize-aspect: cropped ${cropped}, skipped (already 16:9) ${skipped}`);
