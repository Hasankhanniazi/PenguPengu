const APPROVED = new Set(["approved"]);
const CHECKED = ["robotsStatus", "termsStatus", "contentRightsStatus", "safetyStatus"];

function escapeRegex(value) {
  return value.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
}

function pathPatternToRegex(pattern) {
  const anchored = pattern.endsWith("$");
  const body = anchored ? pattern.slice(0, -1) : pattern;
  const source = body.split("*").map(escapeRegex).join(".*");
  return new RegExp("^" + source + (anchored ? "$" : ""));
}

function parseRobotsTxt(text = "") {
  const groups = [];
  let group = null;
  let hasDirective = false;

  for (const rawLine of String(text).split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const colon = line.indexOf(":");
    if (colon < 0) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();
    if (key === "user-agent") {
      if (!group || hasDirective) {
        group = { agents: [], rules: [], crawlDelay: null };
        groups.push(group);
        hasDirective = false;
      }
      group.agents.push(value.toLowerCase());
    } else if (group && ["allow", "disallow", "crawl-delay"].includes(key)) {
      hasDirective = true;
      if (key === "crawl-delay") {
        const delay = Number(value);
        if (Number.isFinite(delay) && delay >= 0) group.crawlDelay = delay;
      } else if (value) {
        group.rules.push({ type: key, path: value });
      }
    }
  }
  return groups;
}

function evaluateRobotsTxt(text, url, userAgent = "PenguPenguBot") {
  let target;
  try { target = new URL(url); } catch { return { allowed: false, reason: "invalid-url" }; }
  const groups = parseRobotsTxt(text);
  const agent = userAgent.toLowerCase();
  const exact = groups.filter(g => g.agents.some(a => a !== "*" && agent.includes(a)));
  const selected = exact.length ? exact : groups.filter(g => g.agents.includes("*"));
  if (!selected.length) return { allowed: true, reason: "no-matching-rules", crawlDelay: null };

  const rules = selected.flatMap(g => g.rules);
  const matching = rules
    .filter(rule => pathPatternToRegex(rule.path).test(target.pathname + target.search))
    .sort((a, b) => b.path.replace(/[.*$]/g, "").length - a.path.replace(/[.*$]/g, "").length);
  if (!matching.length) {
    const delays = selected.map(g => g.crawlDelay).filter(Number.isFinite);
    return { allowed: true, reason: "no-matching-path-rule", crawlDelay: delays.length ? Math.max(...delays) : null };
  }
  const longest = matching[0].path.replace(/[.*$]/g, "").length;
  const tied = matching.filter(r => r.path.replace(/[.*$]/g, "").length === longest);
  const allowed = tied.some(r => r.type === "allow");
  const delays = selected.map(g => g.crawlDelay).filter(Number.isFinite);
  return {
    allowed,
    reason: allowed ? "robots-allow" : "robots-disallow",
    matchedRule: tied[0],
    crawlDelay: delays.length ? Math.max(...delays) : null
  };
}

function canCrawlSource(source, robotsResult) {
  if (!source || !APPROVED.has(source.approvalStatus)) {
    return { allowed: false, reason: "source-not-explicitly-approved" };
  }
  if (!CHECKED.every(key => source[key] === "approved")) {
    return { allowed: false, reason: "required-review-incomplete" };
  }
  if (!robotsResult || robotsResult.status !== "checked" || robotsResult.allowed !== true) {
    return { allowed: false, reason: "robots-not-confirmed-allowed" };
  }
  return { allowed: true, reason: "all-gates-passed" };
}

async function checkRobotsTxt(sourceUrl, options = {}) {
  const fetchImpl = options.fetchImpl || fetch;
  const userAgent = options.userAgent || "PenguPenguBot";
  let robotsUrl;
  try {
    const origin = new URL(sourceUrl);
    robotsUrl = new URL("/robots.txt", origin.origin).href;
  } catch {
    return { status: "unknown", allowed: false, reason: "invalid-source-url" };
  }

  try {
    const response = await fetchImpl(robotsUrl, {
      method: "GET",
      headers: { "User-Agent": userAgent, "Accept": "text/plain" },
      signal: AbortSignal.timeout(options.timeoutMs || 10000),
      redirect: "follow"
    });
    if (!response.ok) {
      return { status: "unknown", allowed: false, httpStatus: response.status, reason: "robots-fetch-not-successful" };
    }
    const text = await response.text();
    const result = evaluateRobotsTxt(text, sourceUrl, userAgent);
    return { status: "checked", ...result, robotsUrl, robotsText: text };
  } catch (error) {
    return { status: "unknown", allowed: false, reason: "robots-fetch-failed", error: error?.name || "Error" };
  }
}

export { parseRobotsTxt, evaluateRobotsTxt, canCrawlSource, checkRobotsTxt };
