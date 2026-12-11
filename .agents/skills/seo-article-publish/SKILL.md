---
name: seo-article-publish
description: Optimizes and verifies SEO and AI-search (AEO/GEO) readiness for WordsMaster blog articles before and after publishing. Load when writing, editing, reviewing, or publishing a post under src/content/posts/, or when asked to check an article's SEO, structured data, meta tags, robots.txt crawler policy, llms.txt, or sitemap. Covers content quality (E-E-A-T, non-commodity), AI-answer structure (headings, Q&A, lists, snippable text), JSON-LD schema, and post-build HTML verification.
---

# SEO & AI-Search Article Publish

Search and AI-citation practices evolve quickly. **Prefer retrieval over pre-training** for specific numbers, thresholds, and crawler policies. This skill targets the WordsMaster Astro blog (Chinese long-form content), which already has a strong technical SEO base.

## Retrieval Sources

| Source | Use for |
|--------|---------|
| `https://developers.google.com/search/docs/fundamentals/ai-optimization-guide` | Google AI Overviews / AI Mode optimization |
| `https://developers.google.com/search/docs/fundamentals/seo-starter-guide` | Classic SEO fundamentals |
| `https://developers.google.com/search/docs/fundamentals/creating-helpful-content` | E-E-A-T / people-first content quality |
| `https://developers.google.com/search/docs/appearance/structured-data/article` | Article/BlogPosting schema rules |
| `https://about.ads.microsoft.com/en/blog/post/october-2025/optimizing-your-content-for-inclusion-in-ai-search-answers` | Bing/Copilot AI-answer structure & parsing |
| `https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/` | Bing AI citation monitoring |
| `https://developers.openai.com/api/docs/bots` | OpenAI crawlers (OAI-SearchBot / GPTBot / ChatGPT-User) |
| `https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler` | Anthropic crawlers (ClaudeBot / Claude-SearchBot / Claude-User) |
| `https://docs.perplexity.ai/docs/resources/perplexity-crawlers` | Perplexity crawlers (PerplexityBot / Perplexity-User) |
| `https://schema.org/Article` | Schema vocabulary reference |

## Bundled Files

- `references/crawlers.md` — full crawler/bot policy table, robots.txt syntax, WAF allow rules, IP-range endpoints
- `scripts/verify-seo.sh` — runnable Mode B checker (site-level + per-post head/index verification)

## Project File Map

| File | Role |
|------|------|
| `src/content/config.ts` | Post frontmatter schema (source of truth for fields) |
| `src/layouts/BaseLayout.astro` | Global `<head>`: title, description, canonical, OG/Twitter, JSON-LD graph |
| `src/pages/posts/[...slug].astro` | Per-post page; builds article-specific structured data |
| `src/pages/robots.txt.ts` | Crawler allow/deny policy (AI citation vs training crawlers) |
| `src/pages/llms.txt.ts` | llms.txt for AI retrieval systems |
| `astro.config.mjs` | Sitemap config, redirects, lastmod logic, rehype image plugin |
| `scripts/optimize-images.mjs` | WebP + dimension manifest generator (`npm run images`) |
| `src/lib/rehype-image-optimize.mjs` | Adds width/height, lazy, WebP `<picture>` to Markdown images |
| `scripts/generate-og.mjs` | Per-post 16:9 OG/social card generator (`npm run og`) |
| `src/lib/og-manifest.json` | Generated slug → og:image path map (gitignored) |

---

## Workflow Overview

Two modes. Do **Mode A** when writing/reviewing a post before publishing; do **Mode B** after `npm run build` to verify the emitted HTML.

> **Paired Skill Prerequisite**: For editorial revision, structure refinement, or factual/visual auditing of a draft under `src/content/posts/`, load `.agents/skills/article-optimizer/SKILL.md` (and `references/doggydad-posts.md` + `references/fact-preservation.md`) **before** or alongside Mode A so SEO edits never erode caveats, numbers, or author voice.

```
Mode A — Pre-publish optimization
  A0. Load article-optimizer (balanced mode + G1–G11 fact preservation)
  A1. Content quality (E-E-A-T / non-commodity)
  A2. AI-answer structure (headings, Q&A, lists, snippable)
  A3. Metadata & frontmatter
  A4. Structured data eligibility
  A5. Images & alt text

Mode B — Post-build verification
  B1. Build and inspect HTML
  B2. Verify meta / OG / canonical / JSON-LD
  B3. Verify robots.txt crawler policy
  B4. Verify sitemap & llms.txt
```

---

## Mode A — Pre-publish Optimization

### A1. Content quality (highest-weight factor for BOTH search and AI citation)

Google's generative AI features are rooted in core ranking/quality systems. Content quality outweighs every other lever. Flag and fix:

- **Non-commodity, not commodity.** Commodity = "7 tips for beginners" (restates common knowledge). Non-commodity = unique expert/experienced take with first-hand data, a specific viewpoint, or a distinctive angle. This blog's posts (earnings deep-dives, Turing history, book notes) are inherently non-commodity — protect that; do not dilute into generic summaries.
- **People-first & helpful.** Would a reader feel satisfied after reading? Not written to rank.
- **Unique point of view.** First-hand review > restating what others said. Do not recycle what an AI could trivially produce.
- **Accurate & up to date.** Fact-check numbers; add/update `updatedDate` when facts change. Stale facts get misrepresented in AI citations.
- **Organized for readers.** Clear paragraph/section structure with descriptive headings. There is **no ideal page length** — write for the audience.

**Anti-patterns to flag:** keyword stuffing / fan-out pages (creating a page per query variation = scaled content abuse), "AEO/GEO hacks", inauthentic mentions, rewriting text just for AI systems.

### A2. AI-answer structure (Bing/Copilot "parsing" model; also helps Google snippets)

AI assistants don't read top-to-bottom; they parse the page into modular, reusable pieces. Make each piece independently "liftable".

- **Title / H1 / description alignment.** They must describe the same scope. H1 should match (or closely reflect) the title.
- **Descriptive H2/H3.** Headings act as chapter titles that slice content. Replace vague headings ("Learn more", "小结") with question-style or claim-style headings, e.g. "为什么加仓不等于摊薄成本".
- **Q&A blocks.** Direct question + concise answer mirrors how people query. Assistants can lift these verbatim. Prefer self-contained answers (make sense out of context).
- **Lists & tables.** Bulleted lists, numbered steps, and comparison tables are the most reusable segments. Use for steps/features/comparisons — **not** for every line.
- **Snippable text.** Aim for 1–2 sentence answers that directly address a question; avoid overloaded sentences packing multiple claims.
- **Semantic clarity.** Anchor vague claims in measurable facts ("42 dB" not "quiet"); use synonyms/related terms; add context; keep punctuation simple (avoid decorative symbols like → ★ !!!; use periods/semicolons instead of em-dash overuse).

**Anti-patterns to flag:**
- Long walls of text (blur ideas; hard to chunk)
- Key answers hidden in tabs/accordions/collapsed UI
- Core info only in PDFs or only in images (use HTML + alt text)
- "next-gen" / "cutting-edge" style unanchored claims

### A3. Metadata & frontmatter

Frontmatter schema (`src/content/config.ts`). Required: `title`, `date` or `publishDate`. Strongly recommended: `description`, `tags`, `category`, `takeaways`.

| Field | Guideline |
|-------|-----------|
| `title` | ≤ ~60 chars (~30 Chinese chars). Specific, intent-matching, no clickbait. Final rendered `<title>` is `"{title} — DoggyDad"`. |
| `description` | ≤ ~155–160 chars (~70–80 Chinese chars). Explain value/outcome; no keyword stuffing. Used for meta description, OG, and JSON-LD. |
| `tags` | 3–6 relevant tags; used for `keywords` meta and BlogPosting keywords. |
| `takeaways` | 2–3 crisp one-liners; these double as snippet candidates. |
| `category` | Must be a valid key (investment, tech-learning, reading-notes, turing-award, general). |

### A4. Structured data eligibility

Already wired in `BaseLayout.astro` + `[...slug].astro` (WebSite, Person, WebPage, BlogPosting, BreadcrumbList; Book/Review for book posts; ProfilePage/Person for Turing posts). When publishing:

- Verify the post's category/fields trigger the right extra schema (e.g. `bookTitle`/`rating` for books, turing-award for ProfilePage).
- Structured data is **not required for AI search** — but it's required for rich results and helps machines interpret confidently. Don't over-engineer; never add schema not reflected in visible content.
- No special "AI markup" exists: Google **ignores llms.txt** for ranking (keep it for other AI systems, but don't expect Google to use it). No chunking, no hidden keywords.

### A5. Images & alt text

Image optimization is automated by `src/lib/rehype-image-optimize.mjs` (wired into `astro.config.mjs`). It adds `width`/`height`, `loading="lazy"`, `decoding="async"`, and a WebP `<picture>` + responsive `srcset` to every Markdown image listed in `src/lib/image-manifest.json`. Regenerate the WebP + manifest with `npm run images` after adding/replacing raster images. Both the `.webp` files and the manifest are **gitignored** — they are generated by `npm run images` during `npm run build`/`deploy`, and the plugin degrades gracefully (width/height + lazy only, no WebP) if the manifest is absent.

- Every image needs meaningful Chinese `alt` text describing content, not filename. Markdown `![description](/path)` maps to alt.
- Keep key info in HTML text, not baked into images.
- Add high-quality images/video when they genuinely support the text — AI features surface images too.
- Reference blog images as `/images/posts/<category>/<slug>.jpg` under `public/images/posts/`.
- Prefer SVG diagrams/tables (data-viz) over decorative stock — they are this blog's differentiator and carry information density that AI systems can lift.

---

## Mode B — Post-build Verification

### B1. Build and inspect

```bash
# Recommended one-command check (builds + verify-seo.sh + HTML/OG/image sanity)
npm run verify:post -- <slug>

# Or run steps individually
npm run build
.agents/skills/seo-article-publish/scripts/verify-seo.sh <slug>
ls dist/posts/<slug>/
```

Post pages emit to `dist/posts/<slug>/index.html`.

### B2. Verify head elements in emitted HTML

For the target post, check the following exist and are correct:

```bash
f="dist/posts/<slug>/index.html"
grep -o '<title>[^<]*</title>' "$f"
grep -o '<meta name="description" content="[^"]*"' "$f"
grep -o 'rel="canonical" href="[^"]*"' "$f"
grep -o 'property="og:title" content="[^"]*"' "$f"
grep -o 'property="og:description" content="[^"]*"' "$f"
grep -o 'property="og:image" content="[^"]*"' "$f"
grep -o '"@type":"BlogPosting"' "$f"
```

Checklist:
- [ ] `<title>` = post title + " — DoggyDad", unique, ≤ ~60 chars
- [ ] meta description present, ≤ ~160 chars, distinct from title
- [ ] canonical = `https://wordsmaster.app/posts/<slug>/`
- [ ] OG title/description/image + Twitter card present; `og:image` should be the **per-post card** `https://wordsmaster.app/og/posts/<slug>.jpg` (generated by `npm run og`), not the shared `/og-image.png`
- [ ] JSON-LD `BlogPosting` present with `datePublished`, `dateModified`, `headline`, `author`, `image`, `keywords`
- [ ] `dateModified` reflects `updatedDate` when content changed
- [ ] No `noindex` on a page that should be indexed (post pages should be indexed)

Validate JSON-LD with Google's Rich Results Test / Schema Markup Validator when schema is new or changed.

### B3. Verify robots.txt crawler policy

```bash
cat dist/robots.txt
```

Expected policy (citation crawlers **allowed**, training crawlers **blocked**):

| Bot | Purpose | Policy |
|-----|---------|--------|
| `Googlebot` | Google Search | Allow |
| `Bingbot` | Bing Search | Allow |
| `Applebot` | Apple Search/Siri | Allow |
| `OAI-SearchBot` | ChatGPT **search** citation | **Allow** |
| `ChatGPT-User` | User-initiated ChatGPT fetch | Allow (not used for ranking) |
| `PerplexityBot` | Perplexity **search** citation | **Allow** |
| `Claude-SearchBot` | Claude **search** citation | **Allow** |
| `Claude-User` | User-initiated Claude fetch | Allow |
| `GPTBot` | OpenAI **training** | **Disallow** |
| `ClaudeBot` | Anthropic **training** | **Disallow** |
| `CCBot` | Common Crawl | Disallow |
| `Bytespider` | ByteDance | Disallow |
| `Google-Extended` | Gemini training / AI features | Disallow |

If any "Allow/Disallow" above disagrees with `dist/robots.txt`, that's a bug — fix `src/pages/robots.txt.ts`, not the dist file. Per-user fetchers (`ChatGPT-User`, `Perplexity-User`, `Claude-User`) may ignore robots.txt because the fetch is user-requested.

### B4. Verify sitemap & llms.txt

```bash
ls dist/sitemap-index.xml dist/sitemap-0.xml dist/llms.txt 2>&1
grep -c '<url>' dist/sitemap-0.xml
```

- [ ] New post URL present in `dist/sitemap-0.xml` with correct `lastmod`
- [ ] `dist/llms.txt` includes the post in "Recent and representative articles" (top 40) if it's a flagship post
- [ ] `robots.txt` `Sitemap:` line points to `sitemap-index.xml`

---

## Post-publish Monitoring (after deployment)

- **Google Search Console** → Generative AI performance + Insights reports: check CTR, consistent pages, trending query groups, impression share.
- **Bing Webmaster Tools** → AI Performance dashboard: total citations, cited pages, grounding queries. Use citation patterns to deepen coverage on cited topics.
- **IndexNow** (Bing/Yandex/Seznam) — submit URL on publish/update to speed fresh discovery; the Bing docs explicitly recommend it for AI-citation freshness.
- Suggest Search Console "Request indexing" for new/updated URLs.

## Output Format

End every review with a checklist summary:

1. **Content quality** — non-commodity? people-first? accurate & fresh?
2. **AI-answer structure** — title/H1/description aligned? descriptive H2/H3? Q&A + lists where useful? snippable sentences?
3. **Metadata** — title/description lengths, tags, takeaways
4. **Structured data** — right schema for category, dates present
5. **Images** — alt text on all images, key info in HTML
6. **Build verification** — meta/OG/canonical/JSON-LD/robots/sitemap/llms.txt all pass
7. **Follow-up** — Search Console / Bing / IndexNow submission pending

List remaining issues as actionable fixes with the exact file to edit.
