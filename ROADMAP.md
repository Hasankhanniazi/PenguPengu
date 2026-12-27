# PenguPengu Search — Roadmap 🐧

This roadmap records the intended development order. We will complete and review each stage before moving on. Dates are intentionally omitted until the work and available resources are clearer.

## Guiding rules

- Build PenguPengu Search as its own product and repository.
- Prioritise the user-facing design before crawler and indexing infrastructure.
- Do not purchase search APIs or rely on third-party search-engine result feeds or indexes.
- Build and operate our own crawler, processing pipeline, index, and ranking.
- Start with a controlled experiment of **100 anime-related pages**.
- Expand the index gradually, based on quality, safety, reliability, and available resources.
- Prefer open-source software and genuinely free tiers. Do not introduce paid services without discussing and approving the cost first.
- Never describe a free tier as a permanent guarantee of zero operating cost.
- Keep privacy and family-friendly content exclusion as core requirements throughout development.

## Stage 1 — Brand experience and frontend

**First priority**

- [ ] Create the first PenguPengu Search homepage.
- [ ] Develop the ocean, small-land/island, and group-of-penguins visual concept.
- [ ] Create an original penguin mascot and visual identity; do not copy existing mascots or logos.
- [ ] Build a familiar, simple search layout with a prominent search field.
- [ ] Make the interface responsive, including small Android screens.
- [ ] Add accessible keyboard behaviour, clear-search interaction, and basic navigation.
- [ ] Use placeholder search submission only; do not imply that a real search index exists.
- [ ] Review the design and refine it before backend work begins.

**Completion goal:** A polished, usable frontend prototype that establishes PenguPengu's visual identity and search experience.

## Stage 2 — Define the independent search system

- [ ] Document the system architecture and data flow.
- [ ] Evaluate suitable open-source crawler, content-processing, and indexing tools.
- [ ] Define how approved sources, page limits, crawl schedules, and exclusions will be controlled.
- [ ] Define page extraction, canonical URLs, duplicate detection, language metadata, and safe-content checks.
- [ ] Design a small, maintainable search API and results interface.
- [ ] Decide where the crawler and index can run within genuinely free resource limits.
- [ ] Check free-tier limits and operational requirements before selecting infrastructure.

**Completion goal:** A documented, realistic design for a small independent search engine before implementing the crawler.

## Stage 3 — First crawler and index experiment: 100 anime pages

- [ ] Select a small set of reputable anime-related websites and permitted public sections.
- [ ] Check robots.txt, website terms, crawl restrictions, and content rights before crawling.
- [ ] Limit the first experiment to **100 pages total**, not 100 websites.
- [ ] Crawl politely, identify the crawler, respect rate limits, and avoid unnecessary repeat downloads.
- [ ] Extract useful text and metadata; do not copy or host videos, episodes, manga, or other media.
- [ ] Apply adult-content exclusion, spam checks, canonicalisation, and duplicate detection.
- [ ] Store only the data needed to provide search; define retention for temporary raw crawl data.
- [ ] Index the processed pages and test query relevance.
- [ ] Check that prohibited content is not surfaced.
- [ ] Record resource use, errors, coverage, and limitations.

**Completion goal:** A small, demonstrable search index containing no more than 100 approved anime-related pages.

## Stage 4 — Search results and quality improvements

- [x] Connect the frontend search form to the first browser-side search engine and versioned JSON index.
- [x] Present clear result titles, snippets, source names, and destination links.
- [ ] Improve ranking using relevance, page quality, freshness, language, and duplicate/spam suppression.
- [ ] Test empty searches, spelling variations, no-result queries, and mobile layouts.
- [ ] Make limitations transparent when the index does not contain an answer.

**Completion goal:** Users can search the initial 100-page collection and receive understandable, relevant results.

## Stage 5 — Privacy, safety, and reliability review

- [ ] Keep search history local to the user's device if history is offered; make saving optional and provide clear deletion controls.
- [ ] Avoid advertising trackers, fingerprinting, and unnecessary analytics.
- [ ] Minimise operational logs and avoid retaining personal search histories.
- [ ] Explain that a query must be processed by the service to return results and that network providers or destination websites may still observe some activity.
- [ ] Maintain domain and page-level adult-content exclusion controls.
- [ ] Provide a way to report unsafe or incorrectly classified results.
- [ ] Test crawler failures, index rebuild procedures, and resource limits.

**Completion goal:** Privacy and safety requirements are tested rather than treated as marketing claims.

## Stage 6 — Gradual index expansion

- [ ] Expand beyond anime only after the first experiment is stable.
- [ ] Add new topics and approved sources in measured batches.
- [ ] Set different page limits and crawl frequencies for different source types.
- [ ] Monitor index quality, freshness, safety, storage, bandwidth, and compute use.
- [ ] Pause expansion if quality, safety, or resource limits are not being met.

**Completion goal:** Sustainable growth based on measured results, not a target number of pages alone.

## Stage 7 — PenguPengu Search Console (future)

A separate tool for website owners and publishers, inspired by the general purpose of Google Search Console.

Possible future capabilities:

- [ ] Website ownership verification.
- [ ] Submit a sitemap or individual page for discovery.
- [ ] Request a recrawl of eligible pages.
- [ ] View indexing status and reasons a page was excluded.
- [ ] See crawl errors and basic technical guidance.
- [ ] Manage verified websites and authorised users.
- [ ] Provide clear rules for prohibited content, spam, and crawl eligibility.

This is a future product area. It will not be built during the first frontend or 100-page experiment. Submission will not guarantee indexing or ranking.

## Later possibilities

Additional languages, richer ranking, broader topic coverage, and a PenguPengu Browser may be considered after the search engine's core experience is working. They are not prerequisites for the first prototype.

---

**Roadmap status:** Initial plan. Tasks should be checked off only when implemented and tested.
