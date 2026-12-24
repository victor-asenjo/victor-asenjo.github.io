// Checks the built site (dist/), so run `npm run build` first. CI runs it before every deploy.
import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import test from "node:test";

const SITE = "https://victor-asenjo.github.io";
const pages = globSync("dist/**/*.html").map((file) => {
  const path = file.replaceAll("\\", "/").replace(/^dist/, "").replace(/index\.html$/, "");
  return { path, html: readFileSync(file, "utf8") };
});
const indexable = pages.filter((p) => p.path !== "/404.html");
const one = (html, re) => html.match(re)?.[1];
const decode = (s = "") => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n)).replaceAll("&quot;", '"').replaceAll("&amp;", "&");

test("every project folder has a page and a share image", () => {
  const slugs = globSync("src/content/projects/*/index.md").map((f) => f.replaceAll("\\", "/").split("/").at(-2));
  assert.ok(slugs.length >= 20);
  for (const slug of slugs) {
    assert.ok(existsSync(`dist/work/${slug}/index.html`), slug);
    assert.ok(statSync(`dist/og/${slug}.jpg`).size > 5000, `og ${slug}`);
  }
});

test("each page has its own title, description, canonical address and a single h1", () => {
  const seen = new Set();
  for (const { path, html } of indexable) {
    const title = decode(one(html, /<title>(.*?)<\/title>/));
    const description = decode(one(html, /<meta name="description" content="(.*?)"/));
    assert.ok(title.length >= 15 && title.length <= 65, `${path} title: ${title.length} characters`);
    assert.ok(description.length >= 80 && description.length <= 160, `${path} description: ${description.length} characters`);
    for (const text of [title, description]) assert.ok(!seen.has(text), `${path} repeats "${text}"`), seen.add(text);
    assert.equal(one(html, /<link rel="canonical" href="(.*?)"/), SITE + path);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${path} h1`);
    assert.ok(!html.includes('name="robots" content="noindex"'), `${path} is hidden from search engines`);
  }
});

test("the 404 page stays out of search results", () => {
  assert.match(pages.find((p) => p.path === "/404.html").html, /name="robots" content="noindex"/);
});

test("structured data parses and points at real pages", () => {
  for (const { path, html } of indexable) {
    const data = JSON.parse(one(html, /<script type="application\/ld\+json">(.*?)<\/script>/s));
    assert.ok(data["@graph"].some((n) => n["@type"] === "Person"), path);
  }
});

test("the sitemap lists exactly the indexable pages", () => {
  const listed = [...readFileSync("dist/sitemap-0.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]).sort();
  assert.deepEqual(listed, indexable.map((p) => SITE + p.path).sort());
  assert.match(readFileSync("dist/robots.txt", "utf8"), /sitemap-index\.xml/);
});

test("no internal link, image or anchor is broken", () => {
  for (const { path, html } of pages) {
    const refs = [...html.matchAll(/\s(?:href|src)="(.*?)"/g)].map((m) => decode(m[1]));
    for (const m of html.matchAll(/\ssrcset="(.*?)"/g)) refs.push(...decode(m[1]).split(", ").map((s) => s.trim().split(" ")[0]));
    for (const ref of refs) {
      if (/^(https?:|mailto:|data:)/.test(ref)) continue;
      const url = new URL(ref, SITE + (path === "/404.html" ? "/" : path));
      const file = `dist${decodeURIComponent(url.pathname)}`;
      const target = file.endsWith("/") ? `${file}index.html` : file;
      assert.ok(existsSync(target), `${path} links to ${ref}`);
      if (url.hash && target.endsWith(".html")) {
        const html2 = path === "/404.html" && ref.startsWith("#") ? html : readFileSync(target, "utf8");
        assert.ok(html2.includes(`id="${url.hash.slice(1)}"`), `${path} links to missing ${ref}`);
      }
    }
  }
});

test("files other services depend on are still served", () => {
  for (const file of ["app-ads.txt", "sitemap.xml", "VictorAsenjoCarvajalCV.pdf", "og.jpg", "favicon.png"]) assert.ok(existsSync(`dist/${file}`), file);
});

test("controls that need JavaScript hold their place from the first paint", () => {
  for (const { path, html } of pages) {
    for (const tag of html.match(/<(?:form|button)\b[^>]*class="(?:filters|theme)"[^>]*>/g) ?? []) assert.doesNotMatch(tag, /\shidden/, path);
    assert.match(html, /<noscript><style>[^<]*\.filters/, path);
  }
});
