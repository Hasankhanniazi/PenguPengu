import { readFile, mkdir, writeFile } from "node:fs/promises";
import { crawlApprovedSource } from "./crawl-source.mjs";

const [sourceId, requestedPages = "5"] = process.argv.slice(2);
if (!sourceId) throw new Error("A source ID is required.");
const registry = JSON.parse(await readFile(new URL("../config/source-registry.json", import.meta.url), "utf8"));
const source = registry.sources.find(item => item.id === sourceId);
if (!source) throw new Error("Source ID is not present in the registry.");
const result = await crawlApprovedSource(source, registry.experiment, { maxPages: Number(requestedPages) });
await mkdir("crawl-output", { recursive: true });
await writeFile("crawl-output/result.json", JSON.stringify({
  generatedAt: new Date().toISOString(),
  source: { id: source.id, name: source.name },
  ...result
}, null, 2));
console.log(JSON.stringify({
  status: result.status, reason: result.reason, visited: result.visited,
  collected: result.collected, quarantined: result.quarantined,
  stoppedReason: result.stoppedReason
}, null, 2));
if (result.status !== "completed") process.exitCode = 2;
