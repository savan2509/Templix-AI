import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { allFallbackTemplates } from "../src/data/templates-fallback";
import { FAQ_TOPIC_SLUGS, getAllFaqTopics } from "../src/data/faq-topics";
import { INDIVIDUAL_FAQS } from "../src/data/faq-individual";
import { ALL_USE_CASE_SLUGS, build14SectionHtml, getUseCaseBySlug } from "../src/lib/use-case-data";
import { STATIC_BLOG_POSTS } from "../src/lib/blog-data";
import { MASTER_LANDING_PAGES } from "../src/lib/landing-page-data";
import { CATEGORY_HUBS } from "../src/data/categories";
import { SERVICES_DATA } from "../src/data/services";
import { PRODUCTS_DATA } from "../src/data/products";
import { normalizeLocaleHref } from "../src/lib/seo/href";

const sitemapXml = fs.readFileSync(path.join(process.cwd(), "public/sitemap.xml"), "utf8");
const sitemapPaths = new Set(
  [...sitemapXml.matchAll(/<loc>https:\/\/templix-ai\.whitesparksoft\.com([^<]+)<\/loc>/g)].map(
    (m) => m[1]
  )
);

const assertValidInternalPath = (source: string, href: string) => {
  const cleanHref = href.split("#")[0].split("?")[0];
  const normalized = normalizeLocaleHref(cleanHref, "en");
  assert.ok(!normalized.includes("/en/en/"), `${source}: double locale prefix in ${href}`);
  assert.ok(
    !normalized.includes("/editor/new"),
    `${source}: broken /editor/new link in ${href}`
  );
  assert.ok(
    sitemapPaths.has(normalized),
    `${source}: internal link "${href}" (resolved "${normalized}") not found in public/sitemap.xml`
  );
};

// 1. No duplicate template titles across all templates
const seenTitles = new Map<string, string>();
for (const tpl of allFallbackTemplates) {
  const key = tpl.title.trim().toLowerCase();
  const prev = seenTitles.get(key);
  assert.ok(
    !prev,
    `Duplicate template title "${tpl.title}" shared by "${prev}" and "${tpl.slug}"`
  );
  seenTitles.set(key, tpl.slug);
}

// 2. FAQ topic clusters: >= 8 Q&As, bounded metadata, valid normalized internal links
const topics = getAllFaqTopics();
assert.equal(topics.length, 33, "Expected 33 FAQ topic clusters");
assert.equal(
  FAQ_TOPIC_SLUGS.length,
  topics.length + INDIVIDUAL_FAQS.length,
  "All 183 FAQ slugs resolve cleanly"
);
for (const topic of topics) {
  assert.ok(
    topic.questions.length >= 8,
    `faq/${topic.slug}: expected >= 8 FAQs, got ${topic.questions.length}`
  );
  assert.ok(
    topic.metaTitle.length <= 60,
    `faq/${topic.slug}: metaTitle exceeds 60 chars (${topic.metaTitle.length})`
  );
  assert.ok(
    topic.metaDescription.length <= 160,
    `faq/${topic.slug}: metaDescription exceeds 160 chars (${topic.metaDescription.length})`
  );
  for (const link of topic.internalLinks) {
    assertValidInternalPath(`faq/${topic.slug}`, link.href);
  }
}

// 3. Individual FAQs: valid /en/ links, clean metadata, substantive category-specific HTML
assert.equal(INDIVIDUAL_FAQS.length, 150, "Expected 150 individual FAQ entries");
for (const faq of INDIVIDUAL_FAQS) {
  assert.ok(
    faq.metaTitle.length <= 60,
    `faq/${faq.slug}: metaTitle exceeds 60 chars (${faq.metaTitle.length})`
  );
  assert.ok(
    faq.metaDescription.length <= 160,
    `faq/${faq.slug}: metaDescription exceeds 160 chars (${faq.metaDescription.length})`
  );
  assert.ok(
    !faq.summary.includes("zero sign-up paywalls") &&
      !faq.contentHtml.includes("zero sign-up paywalls"),
    `faq/${faq.slug}: contains legacy boilerplate claim`
  );
  assert.ok(
    faq.contentHtml.includes("<h2") && faq.contentHtml.length > 400,
    `faq/${faq.slug}: thin or unstructured HTML`
  );
  for (const link of faq.internalLinks) {
    assert.ok(link.href.startsWith("/en/"), `faq/${faq.slug}: bare link ${link.href}`);
    assertValidInternalPath(`faq/${faq.slug}`, link.href);
  }
  for (const match of faq.contentHtml.matchAll(/href=["'](\/[^"']+)["']/g)) {
    assert.ok(match[1].startsWith("/en/"), `faq/${faq.slug} HTML: bare link ${match[1]}`);
    assertValidInternalPath(`faq/${faq.slug} HTML`, match[1]);
  }
}

// 4. Use cases: category-appropriate HTML (no Resume/ATS boilerplate on non-resumes) + valid links
assert.equal(ALL_USE_CASE_SLUGS.length, 95, "Expected 95 use-case slugs");
for (const slug of ALL_USE_CASE_SLUGS) {
  const uc = getUseCaseBySlug(slug);
  assert.ok(uc, `Expected use-case entry for ${slug}`);
  const html = build14SectionHtml(uc);
  assert.ok(!html.includes("/editor/new"), `use-cases/${slug}: HTML links to /editor/new`);
  assert.ok(
    !html.includes("/blog/templix-ai-vs-"),
    `use-cases/${slug}: HTML links to redirecting /blog/templix-ai-vs-*`
  );
  if (uc.category !== "Resumes") {
    assert.ok(
      !html.includes("Preferred by 98% of ATS parsers") &&
        !html.includes("98% of global ATS screeners"),
      `use-cases/${slug} (${uc.category}): leaks Resume/ATS boilerplate`
    );
  }
  for (const link of uc.relatedLinks) {
    assertValidInternalPath(`use-cases/${slug}`, link.href);
  }
  for (const match of html.matchAll(/href=["'](\/[^"']+)["']/g)) {
    assertValidInternalPath(`use-cases/${slug} HTML`, match[1]);
  }
}

// 5. Blog posts & hub pages: valid internal links and zero /editor/new HTML links
for (const post of STATIC_BLOG_POSTS) {
  assert.ok(
    !post.content.includes("/editor/new"),
    `blog/${post.slug}: contains /editor/new link`
  );
  for (const match of post.content.matchAll(/href=["'](\/[^"']+)["']/g)) {
    const renderedHref = match[1].replace(/^\/%LOCALE%/i, "/en");
    assertValidInternalPath(`blog/${post.slug}`, renderedHref);
  }
}

for (const lp of Object.values(MASTER_LANDING_PAGES)) {
  for (const link of [
    ...lp.relatedTemplates,
    ...lp.relatedBlogs,
    ...lp.relatedUseCases,
    ...lp.relatedComparisons,
    ...lp.relatedAiTools,
  ]) {
    assertValidInternalPath(`lp/${lp.slug}`, link.href);
  }
}

for (const cat of CATEGORY_HUBS) {
  for (const link of cat.relatedProducts) {
    assertValidInternalPath(`category/${cat.slug}`, link.href);
  }
}

for (const svc of SERVICES_DATA) {
  for (const link of [...svc.relatedServices, ...svc.relatedTemplates, ...svc.relatedTools]) {
    assertValidInternalPath(`services/${svc.slug}`, link.href);
  }
}

for (const prod of PRODUCTS_DATA) {
  for (const link of [...prod.relatedTemplates, ...prod.relatedBlogs, ...prod.relatedComparisons]) {
    assertValidInternalPath(`products/${prod.slug}`, link.href);
  }
}

console.log(
  `Non-invoice indexing checks passed (${seenTitles.size} unique templates, ${topics.length} FAQ clusters, ${INDIVIDUAL_FAQS.length} individual FAQs, ${ALL_USE_CASE_SLUGS.length} use cases, ${STATIC_BLOG_POSTS.length} blog posts).`
);
