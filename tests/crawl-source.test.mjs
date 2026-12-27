// Controlled crawler safety regression tests.
import test from "node:test";
import assert from "node:assert/strict";
import { crawlApprovedSource } from "../scripts/crawl-source.mjs";

const source = {
  id: "test-source", url: "https://example.test/",
  approvalStatus: "approved", robotsStatus: "approved",
  termsStatus: "approved", contentRightsStatus: "approved", safetyStatus: "approved"
};
const robotsResult = { status: "checked", allowed: true, crawlDelay: 0 };

test("blocks sources unless every registry gate is approved", async () => {
  const result = await crawlApprovedSource({ ...source, approvalStatus: "pending" }, { maximumApprovedPages: 100 }, {
    robotsResult, fetchImpl: async () => { throw new Error("must not fetch"); }
  });
  assert.equal(result.status, "blocked");
  assert.equal(result.reason, "source-not-explicitly-approved");
});

test("collects article metadata only and never requests media", async () => {
  const html = '<html><head><title>Sample Article</title><meta name="description" content="A short summary."><meta property="og:type" content="article"><meta name="keywords" content="comics, news"></head><body><article><p>Full article text must not be stored.</p><img src="/image.jpg"></article><a href="/articles/next">Next</a></body></html>';
  const requested = [];
  const fetchImpl = async url => {
    requested.push(url);
    return { ok: true, status: 200, headers: { get: key => key === "content-type" ? "text/html" : null }, text: async () => html };
  };
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 100 }, {
    robotsResult, fetchImpl, wait: async () => {}
  });
  assert.equal(result.collected, 2);
  assert.ok(result.pages.every(page => !("content" in page)));
  assert.ok(requested.every(url => !/\.(jpg|png|mp4)$/i.test(url)));
});

test("quarantines obvious explicit adult metadata", async () => {
  const html = '<title>XXX explicit sex article</title><meta name="description" content="Explicit adult content"><meta property="og:type" content="article"><article></article>';
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 100 }, {
    robotsResult,
    fetchImpl: async () => ({ ok: true, status: 200, headers: { get: () => "text/html" }, text: async () => html }),
    wait: async () => {}
  });
  assert.equal(result.collected, 0);
  assert.equal(result.quarantined.length, 1);
});

test("caps a crawl at the experiment maximum", async () => {
  let calls = 0;
  const html = '<title>Page</title><meta property="og:type" content="article"><article></article><a href="/articles/2">2</a><a href="/articles/3">3</a>';
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 1 }, {
    robotsResult,
    fetchImpl: async () => { calls++; return { ok: true, status: 200, headers: { get: () => "text/html" }, text: async () => html }; },
    wait: async () => {}
  });
  assert.equal(calls, 1);
  assert.equal(result.visited, 1);
});

test("stops immediately when the host returns 429", async () => {
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 100 }, {
    robotsResult,
    fetchImpl: async () => ({ ok: false, status: 429, headers: { get: () => "text/html" }, text: async () => "" }),
    wait: async () => {}
  });
  assert.equal(result.stoppedReason, "access-denied-or-rate-limited");
  assert.equal(result.collected, 0);
});


test("quarantines adult terms found in visible page text, not only metadata", async () => {
  const html = '<title>Entertainment story</title><meta property="og:type" content="article"><article><p>Unrelated intro.</p><p>This page promotes hentai and nude adult material.</p></article>';
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 100 }, {
    robotsResult,
    fetchImpl: async () => ({ ok: true, status: 200, headers: { get: () => "text/html" }, text: async () => html }),
    wait: async () => {}
  });
  assert.equal(result.collected, 0);
  assert.equal(result.quarantined.length, 1);
});

test("does not collect pages marked noindex in robots meta", async () => {
  const html = '<title>Private search-excluded article</title><meta name="robots" content="noindex,follow"><meta property="og:type" content="article"><article></article>';
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 100 }, {
    robotsResult,
    fetchImpl: async () => ({ ok: true, status: 200, headers: { get: () => "text/html" }, text: async () => html }),
    wait: async () => {}
  });
  assert.equal(result.collected, 0);
  assert.equal(result.quarantined.length, 0);
});

test("does not collect pages marked noindex by X-Robots-Tag", async () => {
  const html = '<title>Search-excluded article</title><meta property="og:type" content="article"><article></article>';
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 100 }, {
    robotsResult,
    fetchImpl: async () => ({ ok: true, status: 200, headers: { get: key => key === "content-type" ? "text/html" : key === "x-robots-tag" ? "noindex" : null }, text: async () => html }),
    wait: async () => {}
  });
  assert.equal(result.collected, 0);
});


test("does not follow links on pages marked nofollow", async () => {
  const html = '<title>Landing</title><meta name="robots" content="index,nofollow"><article></article><a href="/articles/private">Private</a>';
  const requested = [];
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 10 }, {
    robotsResult,
    fetchImpl: async url => {
      requested.push(url);
      return { ok: true, status: 200, headers: { get: key => key === "content-type" ? "text/html" : null }, text: async () => html };
    },
    wait: async () => {}
  });
  assert.equal(result.visited, 1);
  assert.deepEqual(requested, ["https://example.test/"]);
});

test("skips a redirect without abandoning other queued same-origin pages", async () => {
  const root = '<title>Home</title><a href="/redirect">Redirect</a><a href="/articles/valid">Valid article</a>';
  const article = '<title>Valid article</title><meta property="og:type" content="article"><article></article>';
  const requested = [];
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 10 }, {
    robotsResult,
    fetchImpl: async url => {
      requested.push(url);
      if (url.endsWith("/redirect")) return { ok: false, status: 302, headers: { get: () => null }, text: async () => "" };
      return { ok: true, status: 200, headers: { get: key => key === "content-type" ? "text/html" : null }, text: async () => url.endsWith("/articles/valid") ? article : root };
    },
    wait: async () => {}
  });
  assert.ok(requested.includes("https://example.test/articles/valid"));
  assert.equal(result.collected, 1);
  assert.equal(result.stoppedReason, null);
});

test("does not index a page whose canonical URL points to another page", async () => {
  const html = '<title>Duplicate article</title><link rel="canonical" href="/articles/original"><meta property="og:type" content="article"><article></article>';
  const result = await crawlApprovedSource(source, { maximumApprovedPages: 10 }, {
    robotsResult,
    fetchImpl: async () => ({ ok: true, status: 200, headers: { get: key => key === "content-type" ? "text/html" : null }, text: async () => html }),
    wait: async () => {}
  });
  assert.equal(result.collected, 0);
});

test("homepage-metadata-only sources collect just the homepage and never discover links", async () => {
  const homepageSource = { ...source, crawlMode: "homepage-metadata-only" };
  const html = '<title>Loox Media Grab</title><meta name="description" content="A social media downloader."><meta name="keywords" content="downloader, social media"><a href="/privacy">Privacy</a><a href="/tools">Tools</a>';
  const requested = [];
  const result = await crawlApprovedSource(homepageSource, { maximumApprovedPages: 100 }, {
    robotsResult,
    fetchImpl: async url => {
      requested.push(url);
      return { ok: true, status: 200, headers: { get: key => key === "content-type" ? "text/html" : null }, text: async () => html };
    },
    wait: async () => {}
  });
  assert.equal(result.status, "completed");
  assert.equal(result.visited, 1);
  assert.equal(result.collected, 1);
  assert.equal(result.pages[0].title, "Loox Media Grab");
  assert.deepEqual(requested, ["https://example.test/"]);
});
