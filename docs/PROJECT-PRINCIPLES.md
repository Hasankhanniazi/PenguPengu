# PenguPengu Search — Project Principles

## 1. Product identity

- Product: **PenguPengu Search**
- Brand personality: friendly but professional.
- Tagline: **Search with curiosity.**
- Visual direction: a calm ocean, a small piece of land or island, and a group of original penguin characters.
- The penguin mascot must be original. Do not copy or closely imitate DuckDuckGo's duck, Pingu, or another existing character or brand.

## 2. Independent search infrastructure

PenguPengu aims to operate its own search pipeline:

1. Approved source directory.
2. Our crawler.
3. Content extraction and safety processing.
4. Duplicate detection and canonicalisation.
5. Our search index.
6. Our search API and ranking.
7. PenguPengu frontend.

### No paid search APIs

- Do not purchase search API access.
- Do not depend on third-party search-engine result feeds.
- Do not build PenguPengu as a permanent wrapper around another search engine.
- Prefer open-source components that we can run and control.

### What crawling means

An independent web index needs source documents. PenguPengu's own crawler will therefore retrieve publicly accessible pages from selected websites, subject to permission, robots.txt, applicable terms, rate limits, and content rights. This is different from paying an external search API to provide ready-made search results.

We will not bypass logins, paywalls, technical access controls, or website restrictions. If the intended policy changes to prohibit fetching pages from any external website at all, the crawler/index plan must be revised because it would no longer be a web crawler.

## 3. Free-first operating rule

- Prefer free and open-source software.
- Prefer free hosting/storage tiers where their limits genuinely fit the workload.
- No paid subscription, API, hosting upgrade, or other recurring expense should be introduced without discussing it first.
- Track storage, compute, bandwidth, and maintenance requirements.
- Do not promise that a growing, continuously updated search engine can operate forever at zero cost. If free resources are insufficient, pause or reduce the workload rather than silently adding paid services.

## 4. Privacy

- Never sell personal data or search histories.
- Do not build personal search-history profiles.
- If search history is implemented, keep it on the user's device by default, make saving controllable, and provide deletion controls.
- Do not add hidden tracking, invasive analytics, or browser fingerprinting.
- Minimise server logs and avoid retaining raw personal search histories.
- Be transparent that the service processes a query to return results and that network providers, hosting infrastructure, destination websites, and other network intermediaries may observe some connection information.
- Do not claim complete anonymity.

## 5. Family-friendly content policy

- Do not intentionally crawl, index, or display pornographic or explicit adult-content pages.
- Apply screening at both domain and page level; a domain-only blocklist is not sufficient.
- Exclude prohibited sections and user-generated pages where necessary.
- Review uncertain results, quarantine accidental discoveries, and remove prohibited material from the index.
- Provide a reporting mechanism when the product is ready.
- The core exclusion policy must not be switchable off through an ordinary user preference.
- PenguPengu controls its own crawler, index, and results; it cannot prevent someone from visiting a website directly through another service or browser.

## 6. Respect for publishers and the open web

- Crawl only publicly accessible pages that we are permitted to fetch.
- Respect robots.txt, site terms, crawl delays, and reasonable request rates.
- Identify the crawler and provide an appropriate contact route when operationally possible.
- Do not bypass authentication or paywalls.
- Do not copy or redistribute videos, episodes, books, comics, manga, or other protected media. The search engine's purpose is to discover and link to legitimate sources, not to host their content.
- Provide a process to review publisher concerns and indexing requests.

## 7. Build in order

The first milestone is the frontend experience. Crawler, storage, and indexing work comes later, beginning with a tightly limited 100-page anime experiment. Features must be described honestly: a visual prototype is not a functioning search index.
