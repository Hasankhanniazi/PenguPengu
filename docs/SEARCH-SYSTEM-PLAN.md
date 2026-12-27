# PenguPengu Search — Search System Plan

## Purpose

This document records the intended backend direction. Implementation begins only after the first frontend design has been reviewed.

## Independence and data sources

PenguPengu will not buy search APIs, import third-party search-engine result feeds, or rely on an external search index. The long-term objective is to operate our own crawler, content-processing pipeline, index, search service, and ranking.

Our crawler will fetch permitted public pages from approved websites. This is necessary to build an index of web content and is not the same as using a paid search API. We will respect robots.txt, applicable terms, access restrictions, crawl rates, and content rights. We will not bypass logins or paywalls.

## First experiment: 100 anime-related pages

The first data/indexing test is intentionally small:

- Maximum initial scope: **100 pages total**.
- Topic: anime-related content.
- Pages must come from a small, reviewed list of suitable websites and publicly accessible sections.
- The 100-page limit refers to pages, not websites.
- Do not crawl entire domains by default.
- Do not crawl or store video, episode, manga, comic, or other media files.
- Store extracted text and the metadata needed for search, rather than building a media archive.
- Keep temporary raw crawl data only as long as it is useful and justified.

Before crawling, verify the source's crawl rules and permissions. The 100-page target is a test limit, not permission to ignore a website's restrictions.

## First search-engine implementation\n\nThe first implementation uses a versioned static JSON index (`search-index.json`) and browser-side ranking. The browser downloads the index, then matches queries locally without sending each query to a search API. This is a small test architecture, not the final architecture for a large web index. The initial index is empty until the approved 100-page collection is crawled and reviewed.\n\nEach indexed document should contain a title, canonical URL, source name, description, keywords, extracted text, and a positive safety-review flag. The frontend must reject unsafe or malformed records, render text safely, show clear loading/error/empty states, and never claim results exist when the index is empty.\n\n## Suggested processing flow

1. **Source allowlist:** approved domains, permitted paths, excluded paths, page cap, language, and crawl schedule.
2. **Crawler:** fetch only permitted public pages at a respectful rate.
3. **Extraction:** obtain page title, main text, canonical URL, description, language, publication/update date where available, and useful links.
4. **Safety and quality checks:** reject prohibited adult content, spam, malware indicators, irrelevant pages, and unsuitable content.
5. **Deduplication:** identify duplicate or near-duplicate content and canonical URL variants.
6. **Storage:** keep only necessary processed documents and crawl state; document retention and deletion.
7. **Indexing:** build a searchable index from approved processed documents.
8. **Search service:** accept a query and return ranked matching documents.
9. **Frontend:** display clear titles, snippets, source names, and links.

## Source registry

Each approved source should eventually record:
- Domain and permitted subdomains.
- Topic/category (initially anime).
- Allowed and excluded URL paths.
- Crawl permission/robots status and terms review.
- Page limit and crawl frequency.
- Language.
- Safety review status.
- Last crawl, next crawl, and crawl errors.
- Notes or publisher contact information.

## Candidate technology direction

The technology stack is not final. Evaluate open-source components only after the frontend milestone. Earlier candidates include:
- Apache Nutch or another suitable open-source crawler.
- OpenSearch for a larger search index, or a lighter initial option if more practical.
- A processing layer for extraction, safety checks, and deduplication.
- A small search API connecting the index to the frontend.

Do not assume that choosing a crawler automatically connects it to an index. The integration, resource requirements, and deployment process must be tested.

## Growth policy

Do not jump from 100 pages to millions. Increase page limits in measured steps only after checking search relevance, content safety, crawl errors and freshness, duplicate rate, storage and index size, compute and bandwidth, and whether the workload remains within the approved free-resource budget.

If free resources cannot support the next step, keep the smaller index or pause expansion. Do not silently add paid infrastructure.

## Open questions for the implementation stage

- Which crawler and index are light enough for the first experiment?
- Where can they run reliably within the no-paid-services constraint?
- What retention policy should apply to raw fetched responses?
- What exact source list and permitted paths make up the first 100 pages?
- What safety checks can be realistically tested before any public launch?
