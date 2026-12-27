import { canCrawlSource, checkRobotsTxt, evaluateRobotsTxt } from "../source-permission.mjs";

const USER_AGENT = "PenguPenguBot/0.1 (+https://hasankhanniazi.github.io/PenguPengu/)";
const MIN_DELAY_SECONDS = 2;
const MAX_HTML_BYTES = 2_000_000;
const MAX_DESCRIPTION = 500;
const MAX_KEYWORDS = 20;
const MAX_QUEUE = 500;

function decodeEntities(value = "") {
  return String(value)
    .replace(/&amp;/gi, "&").replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'").replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
function cleanText(value = "") {
  return decodeEntities(String(value).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ")).trim();
}
function getMeta(html, key, attribute = "name") {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    const attr = tag.match(new RegExp(attribute + "\\s*=\\s*(['\"])(.*?)\\1", "i"));
    if (!attr || attr[2].toLowerCase() !== key.toLowerCase()) continue;
    const content = tag.match(/content\s*=\s*(['"])([\s\S]*?)\1/i);
    if (content) return cleanText(content[2]);
  }
  return "";
}
function getTitle(html) {
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  return cleanText(title?.[1] || getMeta(html, "og:title", "property"));
}
function getCanonical(html, fallback) {
  const link = (html.match(/<link\b[^>]*>/gi) || []).find(tag => /rel\s*=\s*(['"])canonical\1/i.test(tag));
  const href = link?.match(/href\s*=\s*(['"])(.*?)\1/i)?.[2];
  try { return href ? new URL(decodeEntities(href), fallback).href : fallback; } catch { return fallback; }
}
function extractLinks(html, baseUrl, origin) {
  const links = [];
  for (const match of html.matchAll(/<a\b[^>]*href\s*=\s*(['"])(.*?)\1[^>]*>/gi)) {
    if (/\brel\s*=\s*(['"])[^'"]*\bnofollow\b/i.test(match[0])) continue;
    try {
      const url = new URL(decodeEntities(match[2]), baseUrl);
      if (url.origin !== origin || !["http:", "https:"].includes(url.protocol)) continue;
      if (/\.(?:jpg|jpeg|png|gif|webp|svg|pdf|zip|mp4|mp3|webm)(?:$|\?)/i.test(url.pathname)) continue;
      url.hash = "";
      links.push(url.href);
    } catch { /* Ignore malformed links. */ }
  }
  return links;
}
function isArticlePage(html, url, description) {
  const type = getMeta(html, "og:type", "property").toLowerCase();
  return type === "article" || /<article\b/i.test(html) ||
    /\/(?:article|articles|blog|news|reviews?)\//i.test(new URL(url).pathname) ||
    Boolean(getMeta(html, "article:published_time", "property") && description);
}
function canonicalKey(value) {
  const url = new URL(value);
  url.hash = "";
  url.searchParams.forEach((_, key) => {
    if (/^(utm_|fbclid|gclid)/i.test(key)) url.searchParams.delete(key);
  });
  return url.href.replace(/\/$/, "");
}
function hasNoIndexDirective(html, headers) {
  const header = headers?.get?.("x-robots-tag") || "";
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  const meta = metaTags.filter(tag => /name\s*=\s*(['"])(robots|googlebot)\1/i.test(tag))
    .map(tag => tag.match(/content\s*=\s*(['"])(.*?)\1/i)?.[2] || "").join(",");
  return /\b(noindex|none)\b/i.test(header + "," + meta);
}

function hasNoFollowDirective(html, headers) {
  const header = headers?.get?.("x-robots-tag") || "";
  const metaTags = html.match(/<meta\b[^>]*>/gi) || [];
  const meta = metaTags.filter(tag => /name\s*=\s*(['"])(robots|googlebot)\1/i.test(tag))
    .map(tag => tag.match(/content\s*=\s*(['"])(.*?)\1/i)?.[2] || "").join(",");
  return /\b(nofollow|none)\b/i.test(header + "," + meta);
}

function safetyReview(title, description, html) {
  // Inspect visible text for screening only; do not store full page text.
  const visibleText = cleanText(html).toLowerCase();
  const metadata = (title + " " + description).toLowerCase();
  const patterns = [
    /\b(porn|pornographic|xxx|hentai|nude|nudity|sexually explicit|explicit sex|adult video|sex toy|escort service)\b/i
  ];
  return patterns.some(pattern => pattern.test(metadata) || pattern.test(visibleText))
    ? { safe: false, reason: "possible-explicit-adult-content" }
    : { safe: true, reason: null };
}
function metadataFromHtml(html, url) {
  const title = getTitle(html);
  const description = getMeta(html, "description") || getMeta(html, "og:description", "property");
  const keywords = getMeta(html, "keywords").split(",").map(x => x.trim()).filter(Boolean).slice(0, MAX_KEYWORDS);
  return {
    title: title.slice(0, 200),
    url: getCanonical(html, url),
    description: description.slice(0, MAX_DESCRIPTION),
    keywords,
    sourceType: getMeta(html, "og:type", "property").slice(0, 40)
  };
}

export async function crawlApprovedSource(source, experiment, options = {}) {
  const fetchImpl = options.fetchImpl || fetch;
  const maxPages = Math.max(1, Math.min(
    Number(options.maxPages) || 5,
    Number(experiment?.maximumApprovedPages) || 100,
    100
  ));
  let base;
  try { base = new URL(source.url); } catch {
    return { status: "blocked", reason: "invalid-source-url", pages: [], quarantined: [], visited: 0 };
  }
  if (!["https:", "http:"].includes(base.protocol)) {
    return { status: "blocked", reason: "unsupported-protocol", pages: [], quarantined: [], visited: 0 };
  }

  const robots = options.robotsResult || await checkRobotsTxt(source.url, {
    fetchImpl, userAgent: USER_AGENT, timeoutMs: 10000
  });
  const gate = canCrawlSource(source, robots);
  if (!gate.allowed) {
    return { status: "blocked", reason: gate.reason, robots, pages: [], quarantined: [], visited: 0 };
  }

  const robotsText = options.robotsText ?? robots.robotsText ?? "";
  const delaySeconds = Math.max(MIN_DELAY_SECONDS, Number(robots.crawlDelay) || 0);
  const wait = options.wait || (ms => new Promise(resolve => setTimeout(resolve, ms)));
  const queue = [base.href];
  const queued = new Set(queue);
  const visited = new Set();
  const pages = [];
  const quarantined = [];
  let lastRequestAt = 0;
  let stoppedReason = null;

  while (queue.length && visited.size < maxPages && visited.size < MAX_QUEUE) {
    const current = queue.shift();
    const key = canonicalKey(current);
    if (visited.has(key)) continue;
    visited.add(key);

    const rule = evaluateRobotsTxt(robotsText, current, USER_AGENT);
    if (!rule.allowed) continue;

    const elapsed = Date.now() - lastRequestAt;
    if (lastRequestAt && elapsed < delaySeconds * 1000) await wait(delaySeconds * 1000 - elapsed);

    let response;
    try {
      response = await fetchImpl(current, {
        method: "GET",
        headers: { "User-Agent": USER_AGENT, "Accept": "text/html,application/xhtml+xml" },
        redirect: "manual",
        signal: AbortSignal.timeout(12000)
      });
    } catch {
      stoppedReason = "network-error";
      break;
    }
    lastRequestAt = Date.now();
    if ([401, 403, 429].includes(response.status)) { stoppedReason = "access-denied-or-rate-limited"; break; }
    if (response.status >= 500) { stoppedReason = "server-error"; break; }
    if (response.status >= 300 && response.status < 400) continue;
    if (!response.ok) continue;
    const type = response.headers?.get?.("content-type") || "";
    if (!/text\/html|application\/xhtml\+xml/i.test(type)) continue;
    const length = Number(response.headers?.get?.("content-length") || 0);
    if (length > MAX_HTML_BYTES) continue;
    const html = await response.text();
    if (html.length > MAX_HTML_BYTES) continue;

    const metadata = metadataFromHtml(html, current);
    // A source's noindex/none instruction is respected even if robots.txt allows fetching.
    if (hasNoIndexDirective(html, response.headers)) continue;
    const homepageOnly = source.crawlMode === "homepage-metadata-only";
    const article = homepageOnly || isArticlePage(html, current, metadata.description);
    const followLinks = !homepageOnly && !hasNoFollowDirective(html, response.headers);
    let canonicalOrigin = "";
    try { canonicalOrigin = new URL(metadata.url).origin; } catch { /* Invalid canonical URL. */ }
    if (article && metadata.title && canonicalOrigin === base.origin && canonicalKey(metadata.url) === canonicalKey(current) && !pages.some(page => canonicalKey(page.url) === canonicalKey(metadata.url))) {
      const safety = safetyReview(metadata.title, metadata.description, html);
      const record = {
        title: metadata.title,
        url: metadata.url,
        description: metadata.description,
        keywords: metadata.keywords,
        safe: safety.safe
      };
      if (safety.safe) pages.push(record);
      else quarantined.push({ ...record, reason: safety.reason });
    }

    if (!followLinks) continue;
    for (const link of extractLinks(html, current, base.origin)) {
      const linkKey = canonicalKey(link);
      if (!queued.has(linkKey) && queue.length < MAX_QUEUE) {
        queued.add(linkKey);
        queue.push(link);
      }
    }
  }

  return {
    status: "completed",
    sourceId: source.id,
    visited: visited.size,
    collected: pages.length,
    quarantined: quarantined.length,
    stoppedReason,
    pages,
    quarantined
  };
}
