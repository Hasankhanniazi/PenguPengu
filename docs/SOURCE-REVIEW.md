# PenguPengu Source Review — First 10 Candidates

Review date: 2026-12-27  
Scope: initial experiment, maximum 100 approved article pages across candidate sources.

This is a review register, not permission to crawl. A source may only be enabled after its current robots.txt, terms, access restrictions, content rights, and family-safety suitability have been checked. Public accessibility alone is not approval.

## Candidate register

| # | Source | Initial status | Notes / next condition |
|---|---|---|---|
| 1 | https://looxmediagrab.com/ | PENDING OWNER PERMISSION | Friend's site. Obtain the site owner's explicit permission for PenguPengu's crawler to fetch public pages and index limited metadata/text snippets with direct links. Then review robots.txt and site content. |
| 2 | https://www.cbr.com/ | HOLD — WRITTEN PERMISSION REQUIRED | CBR is a Valnet publication. Valnet's current Terms of Use prohibit manual or automated crawling/spidering and scraping/extraction without an applicable permission. Do not crawl unless Valnet gives written permission. |
| 3 | https://comicbook.com/ | HOLD — WRITTEN PERMISSION REQUIRED | Current ComicBook.com Terms of Use restrict use/reproduction of site materials without express written consent. Obtain written permission covering search indexing and any displayed metadata/snippets before collection. |
| 4 | https://www.ign.com/ | HOLD — WRITTEN PERMISSION REQUIRED | IGN is listed under Ziff Davis. Ziff Davis's current Terms of Use restrict robots/spiders and crawling, scraping, extraction, and indexing absent express permission. |
| 5 | https://screenrant.com/ | HOLD — WRITTEN PERMISSION REQUIRED | ScreenRant is a Valnet publication. Valnet's current Terms of Use prohibit crawling/spidering and scraping/extraction without permission. |
| 6 | https://animecorner.me/ | REVIEW REQUIRED | Current robots.txt, terms, and content permissions not yet verified. No crawling until checked. |
| 7 | https://www.animetrending.com/ | REVIEW REQUIRED | Current robots.txt, terms, and content permissions not yet verified. No crawling until checked. |
| 8 | https://fictionhorizon.com/ | REVIEW REQUIRED | Current operator/terms and robots.txt not yet verified. No crawling until checked. |
| 9 | https://myanimelist.net/ | REVIEW REQUIRED — VERIFY OFFICIAL TERMS | A third-party archived capture of terms effective 2026-12-15 reports a search-engine indexing exception requiring attribution and a prominent direct link, while prohibiting other automated collection. The official terms page could not be independently fetched during this review. Verify the live official terms and robots.txt before any crawl; if permitted, index only search-result metadata/snippets and link directly to MAL. No profile, forum, or user data collection. |
| 10 | https://gamerant.com/ | HOLD — WRITTEN PERMISSION REQUIRED | Game Rant is a Valnet publication. Valnet's current Terms of Use prohibit crawling/spidering and scraping/extraction without permission. |

## Crawler safeguards for this experiment

- Hard cap: 100 approved article pages total; do not force an equal quota per site.
- Use a clear PenguPengu crawler User-Agent and contact/policy page where feasible; never disguise the crawler.
- Fetch and parse robots.txt before each crawl session; obey disallow rules and crawl-delay directives where present.
- Do not bypass logins, paywalls, CAPTCHAs, access controls, rate limits, or technical restrictions.
- Use conservative request rates, per-host limits, timeouts, and backoff on errors or 429/503 responses.
- Do not download or host article images, video, audio, or other media.
- Store only the minimum approved search metadata and short original snippets needed for search; retain canonical source URL and attribution.
- Do not collect user profiles, comments, account data, or other personal data.
- Family-safety screening must run before a document is admitted to the public index. Uncertain pages go to quarantine, not the live index.
- Keep blocked, unverified, or permission-pending sources disabled by default.
- A robots.txt allow rule is not, by itself, a copyright licence or override of site terms.

## Review outcome

No source in this list is yet marked fully approved for automated crawling. Loox Media Grab is the first candidate to revisit once its owner confirms permission. Other sources remain on hold or require further verification. The crawler must read this register/configuration and fail closed for any source that is not explicitly approved.
