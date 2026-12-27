const STOP_WORDS = new Set(["a","an","and","are","as","at","be","by","for","from","in","is","it","of","on","or","the","to","with"]);
export function normalizeText(value = "") {
  return String(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/\s+/g, " ");
}
export function tokenize(query = "") {
  return [...new Set(normalizeText(query).split(" ").filter(word => word && !STOP_WORDS.has(word)))];
}
function validDocument(document) {
  if (!document || document.safe !== true || typeof document.title !== "string" || !document.title.trim()) return false;
  try { const url = new URL(document.url); return url.protocol === "https:" || url.protocol === "http:"; } catch { return false; }
}
function canonicalUrl(value) {
  try { const url = new URL(value); url.hash = ""; return url.href.replace(/\/$/, ""); } catch { return ""; }
}
export function createSnippet(document, query, maxLength = 190) {
  const source = String(document.description || document.content || "").replace(/\s+/g, " ").trim();
  if (!source) return "";
  const normalized = normalizeText(source), terms = tokenize(query);
  let position = -1;
  for (const term of terms) { const found = normalized.indexOf(term); if (found >= 0 && (position < 0 || found < position)) position = found; }
  if (source.length <= maxLength) return source;
  const start = Math.max(0, (position < 0 ? 0 : position) - Math.floor(maxLength / 3));
  const end = Math.min(source.length, start + maxLength);
  return (start > 0 ? "…" : "") + source.slice(start, end).trim() + (end < source.length ? "…" : "");
}
export function searchDocuments(documents, query, limit = 20) {
  const terms = tokenize(query);
  if (!terms.length || !Array.isArray(documents)) return [];
  const phrase = normalizeText(query), seenUrls = new Set(), ranked = [];
  for (const document of documents) {
    if (!validDocument(document)) continue;
    const canonical = canonicalUrl(document.url);
    if (!canonical || seenUrls.has(canonical)) continue;
    seenUrls.add(canonical);
    const title = normalizeText(document.title), description = normalizeText(document.description || "");
    const keywords = normalizeText(Array.isArray(document.keywords) ? document.keywords.join(" ") : "");
    const content = normalizeText(document.content || "");
    let score = 0, matchedTerms = 0;
    for (const term of terms) {
      let matched = false;
      if (title.includes(term)) { score += 8; matched = true; }
      if (keywords.includes(term)) { score += 5; matched = true; }
      if (description.includes(term)) { score += 3; matched = true; }
      if (content.includes(term)) { score += 1; matched = true; }
      if (matched) matchedTerms += 1;
    }
    if (!matchedTerms) continue;
    score += (matchedTerms / terms.length) * 3;
    if (phrase.length > 2 && title.includes(phrase)) score += 10;
    if (phrase.length > 2 && description.includes(phrase)) score += 5;
    if (title === phrase) score += 20;
    ranked.push({ ...document, score, snippet: createSnippet(document, query) });
  }
  return ranked.sort((a,b) => b.score-a.score || a.title.localeCompare(b.title)).slice(0, Math.max(1,limit));
}
export function searchWebsiteDirectory(entries, query, limit = 10) {
  if (!Array.isArray(entries) || !tokenize(query).length) return [];
  const documents = entries.map(entry => ({
    title: entry.name,
    url: entry.url,
    source: entry.name,
    description: entry.description || "",
    keywords: Array.isArray(entry.aliases) ? entry.aliases : [],
    safe: true,
    resultType: "homepage"
  }));
  return searchDocuments(documents, query, limit).map(result => ({ ...result, resultType: "homepage" }));
}
export function searchAll(documents, entries, query, limit = 20) {
  const pages = searchDocuments(documents, query, limit);
  const homepages = searchWebsiteDirectory(entries, query, limit);
  const merged = new Map();
  for (const page of pages) merged.set(canonicalUrl(page.url), page);
  for (const homepage of homepages) {
    const key = canonicalUrl(homepage.url);
    const page = merged.get(key);
    if (page) {
      merged.set(key, {
        ...homepage,
        ...page,
        resultType: "homepage",
        score: Math.max(page.score, homepage.score),
        snippet: page.snippet || homepage.snippet,
        description: page.description || homepage.description
      });
    } else {
      merged.set(key, homepage);
    }
  }
  return [...merged.values()]
    .sort((a,b) => b.score-a.score || a.title.localeCompare(b.title))
    .slice(0, Math.max(1, limit));
}
