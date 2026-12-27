# PenguPengu Source Review — First 10 Candidates

Review date: 2026-12-27  
Scope: initial experiment, maximum 100 approved article pages across candidate sources.

This register records public-policy review, not a blanket legal determination. A source is enabled only after its current robots.txt, terms, access restrictions, content rights, and family-safety suitability have been checked. Public accessibility alone is not approval.

## Candidate register

| # | Source | Current status | Findings / next condition |
|---|---|---|---|
| 1 | https://looxmediagrab.com/ | OWNER PERMISSION REPORTED; ROBOTS REVIEW PENDING | User confirms the site owner/friend has given permission. Before first fetch, inspect the live robots.txt and site terms, confirm the permission covers automated fetching and search indexing, then restrict the test to public pages. |
| 2 | https://www.cbr.com/ | BLOCKED PENDING WRITTEN PERMISSION | CBR is a Valnet publication. Valnet's current Terms of Use (updated Jan 12, 2026) expressly prohibit manual/automated crawling or spidering and scraping, automatic downloading, data mining, extraction, collection, or harvesting. Obtain written permission from Valnet before any crawl. |
| 3 | https://comicbook.com/ | BLOCKED PENDING WRITTEN PERMISSION / CLARIFICATION | ComicBook.com's current Terms of Use (updated Aug 4, 2026) say site materials are for personal or educational use and prohibit other uses without express written consent. They do not, in the reviewed clauses, state a blanket search-crawler exception. Obtain written permission explicitly covering automated search indexing and the metadata/snippets PenguPengu would display. |
| 4 | https://www.ign.com/ | BLOCKED PENDING WRITTEN PERMISSION | IGN is expressly listed among Ziff Davis services in its Terms of Use (effective Sep 2026). Ziff Davis prohibits use of robots, spiders, site-search/retrieval applications or other devices to crawl, scrape, harvest, extract, retrieve or index any portion of its services except where expressly permitted. Its robots policy also blocks various automated bots. Do not crawl without written permission. |
| 5 | https://screenrant.com/ | BLOCKED PENDING WRITTEN PERMISSION | ScreenRant is a Valnet publication. Valnet's current Terms of Use expressly prohibit manual/automated crawling or spidering and scraping/extraction without applicable permission. |
| 6 | https://animecorner.me/ | REVIEW REQUIRED | The official editorial policy was found, but it is not a crawler licence or terms-of-use permission. Current robots.txt and applicable site terms/copyright permissions still need verification. No crawl until verified. |
| 7 | https://www.animetrending.com/ | REVIEW REQUIRED | A privacy policy was found, but it does not grant crawler permission. Current robots.txt and applicable site terms/copyright permissions still need verification. No crawl until verified. |
| 8 | https://fictionhorizon.com/ | REVIEW REQUIRED | An official Terms and Conditions page was found, but the reviewed material did not establish permission for automated search crawling/indexing. Current robots.txt and relevant terms clauses still need verification. No crawl until verified. |
| 9 | https://myanimelist.net/ | SEARCH-INDEXING EXCEPTION REPORTED; VERIFY LIVE OFFICIAL TERMS + ROBOTS | A current third-party terms tracker reproduces a MyAnimeList clause saying general-purpose search engines, AI-powered search services, and content aggregators may crawl/index solely to direct users to MAL, with clear attribution and a prominent direct link; permission can be revoked. The official live terms page and robots.txt must be checked by the crawler before activation. If confirmed, limit use to search indexing and direct users to MAL; do not collect profiles, forums, comments, messages, user names, or other user data. No AI training. |
| 10 | https://gamerant.com/ | BLOCKED PENDING WRITTEN PERMISSION | Game Rant is a Valnet publication. Valnet's current Terms of Use expressly prohibit manual/automated crawling or spidering and scraping/extraction without applicable permission. |

## Why search engines can index some sites

Search indexing is not a universal right to copy any public website. Some publishers permit search-engine crawling in their terms or through a specific search-indexing exception; others license access separately or prohibit automated collection. A robots.txt allow rule only addresses crawler access instructions and does not itself grant copyright or contractual permission. Google explains that robots.txt controls which URLs crawlers may access and is not a substitute for access control or a copyright licence.

## Crawler safeguards for this experiment

- Hard cap: 100 approved article pages total; do not force an equal quota per site.
- Use a clear PenguPengu crawler User-Agent and a public contact/policy page where feasible; never disguise the crawler.
- Fetch and parse robots.txt before each crawl session; obey disallow rules and crawl-delay directives where present.
- Respect site-specific bot rules; do not assume a rule for Googlebot or Bingbot also grants access to PenguPenguBot.
- Do not bypass logins, paywalls, CAPTCHAs, access controls, rate limits, or technical restrictions.
- Use conservative request rates, per-host limits, timeouts, and backoff on errors or 429/503 responses.
- Do not download or host article images, video, audio, or other media.
- Store only the minimum approved search metadata and short original snippets needed for search; retain canonical source URL and attribution. For sources whose terms permit only directing users to the source, keep the indexed record limited to what that permission allows.
- Do not collect user profiles, comments, account data, or other personal data.
- Family-safety screening must run before a document is admitted to the public index. Uncertain pages go to quarantine, not the live index.
- Keep blocked, unverified, or permission-pending sources disabled by default.
- On 403, 401, 429, CAPTCHA, robots disallow, or an explicit denial, stop that host's crawl and do not retry by changing identity, proxies, or request patterns.
- A robots.txt allow rule is not, by itself, a copyright licence or override of site terms.

## Review outcome

One source (Loox Media Grab) has owner permission reported by the user, but still needs a robots.txt/terms check before the first request. MyAnimeList appears to publish a search-indexing exception in a third-party reproduction of its terms; verify the live official text and robots.txt before enabling. Anime Corner, Anime Trending, and Fiction Horizon remain unverified. CBR, ScreenRant, Game Rant, and IGN are blocked pending written permission under the reviewed terms. ComicBook.com also remains blocked pending written permission or clarification.

The crawler must read an explicit source allowlist and fail closed for any source that is not marked approved. Never start a broad crawl simply because a domain is listed here.
