import test from "node:test";
import assert from "node:assert/strict";
import { parseRobotsTxt, evaluateRobotsTxt, canCrawlSource, checkRobotsTxt } from "../source-permission.mjs";

test("parses robots groups and comments", () => {
  const groups = parseRobotsTxt("User-agent: *\nDisallow: /private # no\nAllow: /private/public\n");
  assert.equal(groups.length, 1);
  assert.equal(groups[0].rules.length, 2);
});

test("applies the most specific path rule and allow wins ties", () => {
  const robots = "User-agent: *\nDisallow: /private\nAllow: /private/public\n";
  assert.equal(evaluateRobotsTxt(robots, "https://example.com/private/a").allowed, false);
  assert.equal(evaluateRobotsTxt(robots, "https://example.com/private/public/a").allowed, true);
});

test("uses PenguPenguBot-specific group before wildcard", () => {
  const robots = "User-agent: *\nDisallow: /\n\nUser-agent: PenguPenguBot\nAllow: /articles\n";
  assert.equal(evaluateRobotsTxt(robots, "https://example.com/articles/1").allowed, true);
  assert.equal(evaluateRobotsTxt(robots, "https://example.com/other").allowed, true);
});

test("fails closed when a source is not explicitly approved", () => {
  const source = { approvalStatus: "pending", robotsStatus: "approved", termsStatus: "approved", contentRightsStatus: "approved", safetyStatus: "approved" };
  assert.equal(canCrawlSource(source, { status: "checked", allowed: true }).allowed, false);
});

test("requires every review gate even when robots allows", () => {
  const source = { approvalStatus: "approved", robotsStatus: "approved", termsStatus: "approved", contentRightsStatus: "unchecked", safetyStatus: "approved" };
  assert.equal(canCrawlSource(source, { status: "checked", allowed: true }).reason, "required-review-incomplete");
});

test("permits only when all gates and robots check pass", () => {
  const source = { approvalStatus: "approved", robotsStatus: "approved", termsStatus: "approved", contentRightsStatus: "approved", safetyStatus: "approved" };
  assert.equal(canCrawlSource(source, { status: "checked", allowed: true }).allowed, true);
});

test("treats robots fetch errors and 404 as unknown and blocked", async () => {
  const failed = await checkRobotsTxt("https://example.com", { fetchImpl: async () => { throw new Error("offline"); } });
  assert.equal(failed.status, "unknown");
  assert.equal(failed.allowed, false);
  const missing = await checkRobotsTxt("https://example.com", { fetchImpl: async () => ({ ok: false, status: 404 }) });
  assert.equal(missing.status, "unknown");
  assert.equal(missing.allowed, false);
});
