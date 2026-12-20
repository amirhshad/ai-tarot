# Lessons Learned

Append new entries after any fix, correction, or discovered edge case. Use the self-anneal skill.

Format:
```
## [YYYY-MM-DD] — Brief title
**What happened:** one sentence
**Root cause:** one sentence
**Prevention:** what was added/changed to prevent recurrence
```

---

## 2026-03-23 — Documentation restructure
**What happened:** Root CLAUDE.md had grown to 171 lines with tables, pricing, and architecture details, causing context dilution and forgotten business rules.
**Root cause:** No separation between constitution (how to behave) and reference material (specs, schemas, routes).
**Prevention:** Slim CLAUDE.md points to `docs/` for details and `directives/` for SOPs. Local CLAUDE.md files guard risky domains. Skills enforce quality checks.

## 2026-12-20 — Vercel Hobby CPU, ISR and transfer limits nearly exhausted by ~2,200 visitors
**What happened:** Middleware used 65% of Fluid CPU, and one visit to the card hub triggered 95 prefetches (4.9 MB).
**Root cause:** Middleware ran on every request only to rewrite English URLs; every `Link` prefetched a payload that embedded the full translation file; the header called `/api/auth/me` on every page load; every cold start sent ~75 schema statements to Turso.
**Prevention:** English rewrites live in `next.config.mjs` (`beforeFiles`) and the middleware matcher lists only requests that need a decision. `Link` from `@/i18n/navigation` does not prefetch unless given `prefetch={null}`. A namespace used with `useTranslations` must be listed in `src/i18n/client-messages.ts`. Tests cover the matcher, the rewrite exclusions, the namespaces and the schema check. `next start` does not reproduce Vercel's RSC routing: after changing rewrites, inspect `.vercel/output/config.json` from a local `vercel build`.
