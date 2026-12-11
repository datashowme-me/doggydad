# Repository Agent Instructions

This repository powers the WordsMaster / DoggyDad Astro blog (`https://wordsmaster.app`).

## Mandatory Blog Publishing Workflow

Whenever creating, revising, reviewing, or publishing any article under `src/content/posts/`, **always load and apply BOTH project skills in order** (unless the user explicitly asks to skip one):

1. **Editorial quality & fact preservation — `.agents/skills/article-optimizer/SKILL.md`**
   - Also read `.agents/skills/article-optimizer/references/doggydad-posts.md` and `.agents/skills/article-optimizer/references/fact-preservation.md`.
   - Default mode is `balanced` unless the user specifies `formatting`, `deep`, or `Review`.
   - Enforce hard gates **G1–G11**: verify arithmetic/units/denominators, preserve caveats/attributions/citations, keep visual data faithful (explicitly label conceptual diagrams; never interpolate missing chart points), and protect the author's restrained voice.
   - Keep standalone drafts or formal evaluation bundles outside `src/content/posts/`.

2. **SEO, AI-search structure & build verification — `.agents/skills/seo-article-publish/SKILL.md`**
   - Apply **Mode A** (title/description length, 2–3 qualified `takeaways`, question/claim H2/H3, scannable tables, self-contained FAQ where useful, descriptive Chinese `alt` text, internal links to category/author/related posts).
   - Ensure a committed per-post OG card exists at `public/og/posts/<slug>.jpg` so Linux CI builds serve a unique social card instead of falling back to `/og-image.png`.
   - Run **Mode B** verification before committing:
     ```bash
     npm run verify:post -- <slug>
     # Example: npm run verify:post -- investment/40-long-term-holding-vs-stop-loss
     # Use --skip-build if dist/ was just built
     ```
   - End publish/review responses with the 7-item checklist required by `seo-article-publish/SKILL.md`.

## Content & Metadata Rules

- Place all posts under `src/content/posts/<category>/<slug>.md` (valid categories: `investment`, `tech-learning`, `reading-notes`, `turing-award`, `general`).
- Consult `src/content/config.ts` before changing frontmatter fields.
- Never commit secrets or API tokens into tracked files.
