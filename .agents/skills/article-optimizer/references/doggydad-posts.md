# Editing DoggyDad posts

- Keep the YAML frontmatter block and preserve fields outside the edit's scope. Consult `src/content/config.ts` from the repository root before changing metadata. Keep `title` and at least one of `date` or `publishDate`. Preserve types, identifiers, and publication dates. When revising `title`, `description`, or `takeaways` within scope, check that they reflect the revised article and retain its qualifications.
- Preserve the filename, category, and slug unless the request calls for changing the article's route. When renaming a heading, check its fragment links, including links from other posts. The page renders the frontmatter title and the Markdown pipeline demotes the first top-level body heading when it is an H1. Follow adjacent posts and check the rendered heading hierarchy when changing it.
- Preserve image paths, captions, alt text, and attribution. Site-root image URLs such as `/images/posts/…` point into `public/`. Verify changed references locally and check relative links against the intended article location.
- Save standalone drafts and formal review bundles outside `src/content/posts/` so Astro does not ingest them as posts.
- Use the repository's `seo-article-publish` skill alongside this workflow when the request includes metadata optimization, publication readiness, or rendered SEO checks. Apply both within the requested edit scope.
