#!/usr/bin/env bash
# Verify SEO & AI-search readiness for a WordsMaster blog post.
# Usage:
#   scripts/verify-seo.sh <slug>          # verify one post (builds if needed)
#   scripts/verify-seo.sh                 # verify site-level files only (robots/sitemap/llms.txt)
set -u

SITE="https://wordsmaster.app"
# Resolve repo root regardless of whether this script lives in the project or in ~/.agents/skills
ROOT="$(git rev-parse --show-toplevel 2>/dev/null || (cd "$(dirname "$0")/../../../.." && pwd))"
cd "$ROOT"

slug="${1:-}"
pass=0
fail=0

ok()   { printf '  \033[32mPASS\033[0m  %s\n' "$1"; pass=$((pass+1)); }
bad()  { printf '  \033[31mFAIL\033[0m  %s\n' "$1"; fail=$((fail+1)); }
warn() { printf '  \033[33mWARN\033[0m  %s\n' "$1"; }
check() { # check <description> <pattern> <file>
  if grep -q "$2" "$3" 2>/dev/null; then ok "$1"; else bad "$1"; fi
}

echo "== SEO verify ($(basename "$ROOT")) =="

# Build if dist is missing
if [ ! -d dist ]; then
  echo "-- dist/ missing, running npm run build ..."
  npm run build >/dev/null 2>&1 || { echo "build failed"; exit 1; }
fi

echo "-- Site-level files"
check "robots.txt exists" "." dist/robots.txt

# robots.txt crawler policy
if [ -f dist/robots.txt ]; then
  check "robots.txt: OAI-SearchBot allowed" "^Allow: /$" <(sed -n '/User-agent: OAI-SearchBot/,/^$/p' dist/robots.txt)
  check "robots.txt: PerplexityBot allowed" "^Allow: /$" <(sed -n '/User-agent: PerplexityBot/,/^$/p' dist/robots.txt)
  check "robots.txt: Claude-SearchBot allowed" "^Allow: /$" <(sed -n '/User-agent: Claude-SearchBot/,/^$/p' dist/robots.txt)
  check "robots.txt: GPTBot disallowed" "^Disallow: /$" <(sed -n '/User-agent: GPTBot/,/^$/p' dist/robots.txt)
  check "robots.txt: ClaudeBot disallowed" "^Disallow: /$" <(sed -n '/User-agent: ClaudeBot/,/^$/p' dist/robots.txt)
  check "robots.txt: Google-Extended disallowed" "^Disallow: /$" <(sed -n '/User-agent: Google-Extended/,/^$/p' dist/robots.txt)
  check "robots.txt: Bytespider disallowed" "^Disallow: /$" <(sed -n '/User-agent: Bytespider/,/^$/p' dist/robots.txt)
  check "robots.txt: Sitemap pointer" "Sitemap:" dist/robots.txt
fi

check "sitemap-index.xml exists" "." dist/sitemap-index.xml
check "llms.txt exists" "." dist/llms.txt

if [ -n "$slug" ]; then
  f="dist/posts/$slug/index.html"
  echo "-- Post: /posts/$slug/"
  if [ ! -f "$f" ]; then
    bad "post HTML not found at $f (built? correct slug?)"
    echo
    echo "Result: $pass passed, $fail failed"
    exit 1
  fi

  check "<title> present" '<title>' "$f"
  check "meta description present" '<meta name="description"' "$f"
  check "canonical present" 'rel="canonical"' "$f"
  check "canonical correct" "canonical\" href=\"$SITE/posts/$slug/\"" "$f"
  check "og:title present" 'property="og:title"' "$f"
  check "og:description present" 'property="og:description"' "$f"
  check "og:image present" 'property="og:image"' "$f"
  check "og:image is per-post card" "content=\"$SITE/og/posts/$slug.jpg\"" "$f"
  check "twitter:card present" 'name="twitter:card"' "$f"
  check "JSON-LD BlogPosting present" '"@type":"BlogPosting"' "$f"
  check "JSON-LD datePublished present" '"datePublished"' "$f"

  echo "-- Index presence"
  check "post URL in sitemap-0.xml" ">$SITE/posts/$slug/<" dist/sitemap-0.xml
  if grep -q "/posts/$slug/" dist/llms.txt 2>/dev/null; then
    ok "post URL in llms.txt (top-40 only)"
  else
    warn "post not in llms.txt (only top 40 posts are listed — expected for older posts)"
  fi
fi

echo
echo "Result: $pass passed, $fail failed"
[ "$fail" -eq 0 ]
