# PenguPengu Source Review — Candidate Register

Review date: 2026-12-27  
Scope: first experiment, maximum 100 approved article pages across selected sources.

This is an operational permission register, not legal advice or a blanket legal determination. A source is enabled only after its current robots.txt, terms, access restrictions, content rights, and family-safety suitability have been checked. Public accessibility alone is not approval.

## Candidate register

| # | Source | Current status | Findings / next condition |
|---|---|---|---|
| 1 | https://looxmediagrab.com/ | OWNER PERMISSION REPORTED; ROBOTS ALLOWS ROOT; TERMS/RIGHTS REVIEW PENDING | User reports the site owner/friend has authorised use. Live GitHub Actions preflight retrieved robots.txt and the rule matching / was Allow /. No crawl-delay was supplied. This is not blanket approval: confirm permission scope, terms, content rights and safety before fetching pages. |
| 2 | https://www.cbr.com/ | BLOCKED PENDING WRITTEN PERMISSION | CBR is a Valnet publication. Valnet's current Terms of Use prohibit automated crawling/spidering and scraping/extraction without applicable permission. |
| 3 | https://comicbook.com/ | BLOCKED PENDING WRITTEN PERMISSION / CLARIFICATION | Terms restrict use of site materials beyond personal or educational purposes without express written consent. Obtain permission explicitly covering automated search indexing and displayed metadata/snippets. |
| 4 | https://www.ign.com/ | BLOCKED PENDING WRITTEN PERMISSION | IGN is listed under Ziff Davis. Its terms restrict robots/spiders and automated crawling, scraping, harvesting, extraction and indexing except where expressly permitted. |
| 5 | https://screenrant.com/ | BLOCKED PENDING WRITTEN PERMISSION | ScreenRant is a Valnet publication. Valnet's current terms prohibit automated crawling/spidering and scraping/extraction without applicable permission. |
| 6 | https://animecorner.me/ | REVIEW REQUIRED | Editorial policy is not a crawler licence. Current robots.txt, terms and content permissions need verification. |
| 7 | https://www.animetrending.com/ | REVIEW REQUIRED | Privacy policy is not a crawler licence. Current robots.txt, terms and content permissions need verification. |
| 8 | https://fictionhorizon.com/ | REVIEW REQUIRED | Terms page found, but permission for automated search crawling/indexing is not established. Verify current robots.txt and relevant terms. |
| 9 | https://myanimelist.net/ | SEARCH-INDEXING EXCEPTION REPORTED; VERIFY LIVE OFFICIAL TERMS + ROBOTS | Third-party reproduction of terms reports a search-indexing exception to direct users to MAL with attribution and prominent direct links. Verify live official terms and robots.txt before activation. If confirmed, index only permitted public search-result metadata; do not collect profiles, forums, comments, messages or user data. No AI training. |
| 10 | https://gamerant.com/ | BLOCKED PENDING WRITTEN PERMISSION | Game Rant is a Valnet publication. Valnet's current terms prohibit automated crawling/spidering and scraping/extraction without applicable permission. |
| 11 | https://comicrealmreports.blogspot.com/ | OWNER PERMISSION REPORTED; BLOGGER ROBOTS STATUS UNKNOWN; CONTENT RIGHTS REVIEW PENDING | User states this is their own former entertainment blog and grants PenguPengu permission to use it for this search-engine test. Live preflight requested /robots.txt and Blogger returned HTTP 404. Our strict checker treats this as unknown/blocked; it does not prove Blogger forbids crawling or grant permission. Check Blogger search visibility/settings, platform terms and rights for each post before fetching. |

## Owner-authorised candidates: live robots-only preflight

GitHub Actions workflow run 1 completed successfully on 2026-12-27. It checked only the two owner-authorised candidate domains, sequentially, and did not fetch article pages.

- Loox Media Grab: robots.txt retrieval succeeded; the rule matching the root path was Allow /. No crawl-delay was reported. Its registry robots gate is marked approved, but the source itself remains pending until terms, permission scope, content rights and safety checks pass.
- Comic Realm Reports: Blogger returned HTTP 404 for /robots.txt. The checker intentionally treats every non-success response as unknown/blocked. This is a conservative PenguPengu policy, not a claim that HTTP 404 itself is a robots disallow. Check Blogger's official terms and blog settings; do not treat the missing file as permission.

## Explicitly excluded from this experiment

- Wikipedia: user asked about its policy but explicitly does not want Wikipedia content crawled for this test. Do not add it to the crawler allowlist or fetch article content. Its robots.txt and API policies are documented below only as research.
  
## Interpreting robots.txt, terms, and legal risk

- robots.txt is a standard set of crawler instructions. It is not a complete legal permission or copyright licence, and its absence does not automatically grant permission.
- A site may permit search-engine crawling while restricting other bots, bulk extraction, republishing, or AI training.
- Site terms, copyright/licensing, privacy/data-protection rules, access controls, and applicable law can all matter. The answer depends on jurisdiction and facts.
- Never rely on claims that a site has "no jurisdiction" or that there is no legal recourse if a crawler is polite. That is not a safe or accurate general rule.
- A public page can be accessible to a human while automated access or reuse remains restricted.

## Clay article assessment

The Clay article is useful as an introductory checklist: inspect robots.txt, terms, headers, open-data statements, and official APIs. It is not a definitive permission list or legal authority. Its broad statements that public data is generally safe to scrape and that missing robots.txt may imply permission should not be used as PenguPengu's approval rule. Copyright, privacy, terms, rate limits, and local law still need separate review. Clay is also a commercial data-enrichment platform; PenguPengu does not need to use Clay or its services.

## Wikipedia policy research (not a crawl approval)

The live English Wikipedia robots.txt was inspected on 2026-12-27. For the general User-agent group it allows article paths by default while disallowing technical paths such as /w/, /api/, /trap/, and Special pages, with additional language/project-specific exclusions. The file warns that irresponsible high-speed spiders may be blocked and explicitly asks crawlers to obey its rules. This is not permission to crawl for this experiment, because Wikipedia is explicitly excluded by the user.

Wikimedia's official API guidance requires a meaningful User-Agent with contact information, serial rather than concurrent requests, caching, backoff, and use of maxlag for non-interactive tasks. Wikimedia API content is available under free licences with attribution and licence requirements that vary by project/API. If Wikipedia is ever considered in a future, separate project, use official APIs or dumps where appropriate and comply with the applicable licences, attribution, robots and API policies. Do not copy or index Wikipedia content in the current test.

## Crawler safeguards for this experiment

- Hard cap: 100 approved article pages total; do not force an equal quota per site.
- Use a clear PenguPengu crawler User-Agent and a public contact/policy page where feasible; never disguise the crawler.
- Fetch and parse robots.txt before each crawl session; obey applicable disallow rules and crawl-delay directives.
- Do not assume a permission for Googlebot or Bingbot automatically applies to PenguPenguBot.
- Do not bypass logins, paywalls, CAPTCHAs, access controls, rate limits, or technical restrictions.
- Use conservative request rates, per-host limits, timeouts, and backoff on errors or 429/503 responses.
- Do not download or host article images, video, audio, or other media.
- Store only the minimum approved search metadata and short original snippets needed for search; retain canonical source URL and attribution. Follow source-specific snippet and linking conditions.
- Do not collect user profiles, comments, account data, messages, or other personal data.
- Family-safety screening must run before a document is admitted to the public index. Uncertain pages go to quarantine, not the live index.
- Keep blocked, unverified, and permission-pending sources disabled by default.
- On 403, 401, 429, CAPTCHA, robots disallow, or an explicit denial, stop that host's crawl. Never retry by changing identity, proxies, or request patterns.
- A robots.txt allow rule is not, by itself, a copyright licence or override of site terms.

## Review outcome

Two owner-authorised test candidates have been reported: Loox Media Grab (friend's site) and Comic Realm Reports (user's former blog). The live robots-only check succeeded for Loox and returned an allow rule for the root path. Blogger returned HTTP 404 for Comic Realm Reports' robots.txt, so the project's strict checker keeps that robots gate unknown/blocked. Neither source is approved for article crawling yet: terms, permission scope, content rights and safety checks remain. Anime Corner, Anime Trending, Fiction Horizon and MyAnimeList require further verification. CBR, ScreenRant, Game Rant and IGN remain blocked pending written permission; ComicBook.com remains blocked pending written permission or clarification.

The crawler must read an explicit source allowlist and fail closed for any source not marked approved. Do not begin broad crawling simply because a domain is listed here.
