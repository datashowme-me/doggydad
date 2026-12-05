# AI Crawler Quick Reference

Crawler policies change (new bots, renamed bots, IP ranges). Re-fetch the source docs before making robots.txt or WAF decisions. Source-of-truth endpoints:

| Provider | Doc | IP range JSON |
|----------|-----|---------------|
| OpenAI | `https://developers.openai.com/api/docs/bots` | `https://openai.com/searchbot.json` / `gptbot.json` / `chatgpt-user.json` |
| Anthropic | `https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler` | n/a (see doc) |
| Perplexity | `https://docs.perplexity.ai/docs/resources/perplexity-crawlers` | `https://www.perplexity.ai/perplexitybot.json` / `perplexity-user.json` |

## Bot policy table

| Bot | Owner | Purpose | Recommended |
|-----|-------|---------|-------------|
| `Googlebot` | Google | Search index | Allow |
| `Bingbot` | Microsoft | Bing Search index (also powers Copilot) | Allow |
| `Applebot` | Apple | Apple Search / Siri | Allow |
| `OAI-SearchBot` | OpenAI | ChatGPT **search** citation | **Allow** |
| `ChatGPT-User` | OpenAI | User-initiated ChatGPT fetch (not ranking) | Allow (may ignore robots.txt) |
| `GPTBot` | OpenAI | Foundation-model **training** | **Disallow** |
| `OAI-AdsBot` | OpenAI | Ad landing-page safety validation only | n/a (only visits ad pages) |
| `PerplexityBot` | Perplexity | Perplexity **search** citation | **Allow** |
| `Perplexity-User` | Perplexity | User-initiated fetch | Allow (ignores robots.txt) |
| `ClaudeBot` | Anthropic | Model **training** | **Disallow** |
| `Claude-SearchBot` | Anthropic | Claude **search** quality | **Allow** |
| `Claude-User` | Anthropic | User-initiated Claude fetch | Allow |
| `CCBot` | Common Crawl | Open dataset (used by many trainers) | Disallow |
| `Bytespider` | ByteDance | ByteDance crawler (training/search, widely blocked) | Disallow |
| `Google-Extended` | Google | Gemini training / AI features | Disallow |

## Key rules

### robots.txt syntax

```
User-agent: OAI-SearchBot
Allow: /

User-agent: GPTBot
Disallow: /
```

- Group by `User-agent`; each block overrides the catch-all `User-agent: *`.
- Changes take ~24h to propagate for OpenAI/Perplexity (Google faster for Googlebot).

### Anthropic-specific notes

- As of Oct 30, 2026, Anthropic honors a machine-readable "no AI training" preference signal (IETF `aipref` draft). Rules that **name `ClaudeBot` explicitly take priority** over that general signal.
- `ClaudeBot` supports the non-standard `Crawl-delay: 1` extension.
- Blocking by IP alone is unreliable — opt-out must be done via robots.txt so the crawler can read it.

### WAF (Perplexity/Cloudflare example)

If a WAF challenges bots, explicitly allow each search bot by matching **User-Agent + its published IP ranges** together (never UA alone — spoofable):

```
(http.user_agent contains "PerplexityBot" and ip.src in {<PerplexityBot IP ranges>})
```

- Cloudflare: use a **Skip** rule placed *above* blocking/challenge rules. Bot Fight Mode cannot be skipped.
- Always pull current IP ranges from the JSON endpoints; ranges are updated regularly.

### Fetching / verifying bot identity

- OpenAI/Perplexity publish IP ranges as JSON. Download and compare against server logs to confirm a request is genuinely the bot, not a spoofed UA.
- OpenAI adds a `robots.txt` marker to the UA when fetching robots.txt itself (e.g. `...; robots.txt; +https://openai.com/searchbot`).
