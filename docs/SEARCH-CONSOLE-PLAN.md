# PenguPengu Search Console — Future Concept

## Status

**Future idea — not part of the initial frontend or 100-page experiment.**

PenguPengu may later provide a Search Console for website owners and publishers. It would be inspired by the general purpose of Google Search Console, while having its own design, workflows, and policies.

## Purpose

Give website owners a transparent way to tell PenguPengu about their websites and understand whether eligible pages have been discovered and indexed.

## Possible capabilities

1. **Website ownership verification** — verify that a user controls a domain before showing private site information or accepting management actions.
2. **Sitemap submission** — allow a verified owner to submit a sitemap for discovery.
3. **Individual URL submission** — request discovery or a recrawl of an eligible public page.
4. **Indexing status** — show whether a page is discovered, queued, indexed, excluded, or has an error.
5. **Exclusion explanations** — explain common reasons a page was not indexed.
6. **Crawl diagnostics** — show relevant fetch errors and basic technical guidance.
7. **Site management** — let verified owners manage their properties and authorised users.

## Important rules

- Submission does not guarantee crawling, indexing, or ranking.
- The same privacy, safety, source-quality, and crawl-policy requirements apply to submitted URLs.
- Ownership verification is required before showing private property reports or allowing management actions.
- The console must not become a way to bypass the source allowlist, robots rules, site restrictions, or adult-content policy.
- Do not promise instant indexing or preferential ranking in exchange for submission.

## When to build it

Consider implementation only after PenguPengu has a working crawler and index, reliable URL discovery and indexing status, stable source and page safety policies, a functioning search experience, and a clear privacy and account-security design.
