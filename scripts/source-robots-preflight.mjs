import { readFile } from "node:fs/promises";
import { checkRobotsTxt } from "../source-permission.mjs";

const registry = JSON.parse(await readFile(new URL("../config/source-registry.json", import.meta.url), "utf8"));
const targetIds = new Set(["loox-media-grab", "comic-realm-reports"]);
const targets = registry.sources.filter(source => targetIds.has(source.id));
const userAgent = "PenguPenguBot/0.1 (+https://hasankhanniazi.github.io/PenguPengu/)";

const report = [];
for (const source of targets) {
  const result = await checkRobotsTxt(source.url, { userAgent, timeoutMs: 15000 });
  report.push({
    source: source.name,
    robotsUrl: result.robotsUrl || new URL("/robots.txt", source.url).href,
    status: result.status,
    allowed: result.allowed,
    reason: result.reason,
    matchedRule: result.matchedRule || null,
    crawlDelay: result.crawlDelay ?? null,
    httpStatus: result.httpStatus ?? null
  });
  await new Promise(resolve => setTimeout(resolve, 1500));
}

console.log("PenguPengu robots.txt preflight — checks robots.txt only; does not crawl pages.");
console.log(JSON.stringify(report, null, 2));
