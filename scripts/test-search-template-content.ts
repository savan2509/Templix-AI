import assert from "node:assert/strict";
import { allFallbackTemplates } from "../src/data/templates-fallback";
import { getTemplateDefaults, getTemplateValues } from "../src/features/templates/sample-values";
import { collectTemplateTokens } from "../src/features/templates/field-fallbacks";
import { SEARCH_TEMPLATE_CONTENT } from "../src/features/templates/search-content";
import { getTemplateCopy, getTemplateFaqs } from "../src/features/templates/template-content";
import { getTemplateInsight } from "../src/features/templates/template-insights";
import { getProfessionContent } from "../src/features/templates/profession-content";
import { TemplateEngine } from "../src/features/templates/engine";
import { getCategoryFaqs } from "../src/data/faq-category";
import { generateProductSchema } from "../src/data/schemas/product";
import { SEOEngine } from "../src/services/seo";
import { STATIC_BLOG_POSTS } from "../src/lib/blog-data";
import { comparisonPosts, getComparisonFaqs } from "../src/lib/blog/posts-comparisons";
import { fitSeoTitle, fitComparisonTitle, fitSeoDescription } from "../src/lib/seo/fit-metadata";
import { professionRoutes } from "../src/features/templates/profession-content";
import { runSeoHealthAudit } from "../src/lib/seo/health-audit";
import { getRelatedUseCases } from "../src/lib/seo/internal-linking";
import { ALL_USE_CASE_SLUGS, getUseCaseBySlug } from "../src/lib/use-case-data";
import { INDUSTRIES_DATA } from "../src/data/industries";
import { SERVICES_DATA } from "../src/data/services";
import { PRODUCTS_DATA } from "../src/data/products";
import { CATEGORY_HUBS } from "../src/data/categories";
import { ALL_TOOLS } from "../src/data/tools";
import { FAQ_TOPIC_SLUGS, getFaqTopic } from "../src/data/faq-topics";
import { MASTER_LANDING_PAGES } from "../src/lib/landing-page-data";

const find = (slug: string) => {
  const template = allFallbackTemplates.find((item) => item.slug === slug);
  assert.ok(template, `Missing template: ${slug}`);
  return template;
};

for (const resolve of [getTemplateValues, getTemplateDefaults]) {
  const catering = resolve(find("invoice-catering"));
  assert.equal(catering.subtotal, "$9,040.00");
  assert.equal(catering.gratuity, "$1,627.20");
  assert.equal(catering.taxAmount, "$723.20");
  assert.equal(catering.total, "$11,390.40", "Catering total includes gratuity and tax");
  assert.equal(catering.depositPaid, "$4,556.16");
  assert.equal(catering.amountDue, "$6,834.24", "Received deposit is deducted once");
  const timesheet = resolve(find("invoice-timesheet"));
  assert.equal(timesheet.subtotal, "$1,800.00", "40 hours at $45/hour");
  assert.equal(timesheet.total, "$1,944.00");
}

for (const [slug, copy] of Object.entries(SEARCH_TEMPLATE_CONTENT)) {
  const template = find(slug);
  const values = getTemplateValues(template);
  for (const token of collectTemplateTokens(template)) {
    assert.ok(values[token]?.trim(), `${slug}: unresolved ${token}`);
  }
  assert.equal(getTemplateCopy(template).intro, copy.intro);
  assert.deepEqual(getTemplateFaqs(template), copy.faqs);
  assert.ok(copy.description.length <= 160, `${slug}: oversized meta description`);
  for (const link of copy.related) {
    if (link.path.startsWith("/templates/")) {
      const parts = link.path.split("/").filter(Boolean);
      const cat = parts[1];
      const targetSlug = parts[2];
      const isProfession = Boolean(getProfessionContent(cat, targetSlug));
      if (!isProfession) {
        const target = find(targetSlug);
        assert.equal(link.path, `/templates/${target.categorySlug}/${target.slug}`);
      }
    } else if (link.path.startsWith("/use-cases/")) {
      const ucSlug = link.path.replace("/use-cases/", "");
      assert.ok(ALL_USE_CASE_SLUGS.includes(ucSlug), `${slug}: invalid use-case link ${link.path}`);
    } else {
      assert.ok(STATIC_BLOG_POSTS.some((post) => `/blog/${post.slug}` === link.path));
    }
  }
}

const event = getTemplateValues(find("event-proposal"));
const aiSow = find("ai-consulting-statement-of-work");
for (const resolve of [getTemplateValues, getTemplateDefaults]) {
  const values = resolve(aiSow);
  for (const token of collectTemplateTokens(aiSow)) {
    assert.ok(values[token]?.trim(), `AI SOW: unresolved ${token}`);
  }
  const document = JSON.stringify(TemplateEngine.renderTemplate(aiSow.content.editorState, values));
  assert.ok(!document.includes("{{"), "AI SOW has no unresolved placeholders");
  assert.ok(document.includes("$12,000") && document.includes("190"), "Worked budget and evaluation example render");
}
assert.ok(STATIC_BLOG_POSTS.find((post) => post.slug === "how-to-write-statement-of-work")?.content.includes(`/templates/proposals/${aiSow.slug}`), "SOW guide links to the new template");
for (const field of ["eventObjective", "successMeasures", "eventSchedule", "budgetNotes", "clientResponsibilities"]) {
  assert.ok(event[field].length > 40, `Event proposal needs useful ${field}`);
}

// Verify market-gap & high-demand templates reconcile cleanly and render distinct copy.
for (const slug of [
  "invoice-blank",
  "invoice-self-employed",
  "invoice-simple",
  "invoice-handyman",
  "invoice-independent-contractor",
  "plumbing-work-order",
  "hvac-work-order",
  "maintenance-work-order",
  "packing-slip-template",
  "cash-payment-receipt",
  "bill-of-sale-template",
  "vehicle-bill-of-sale",
  "promissory-note-template",
  "construction-change-order",
  "subcontractor-scope-of-work",
  "conditional-lien-waiver",
  "unconditional-lien-waiver",
  "statement-of-account",
  "donation-receipt-template",
  "security-deposit-receipt",
  "weekly-timesheet-template",
  "meeting-minutes-template",
  "late-rent-notice-letter",
  "electrical-work-order",
  "bill-of-lading-template",
  "certificate-of-completion",
  "warranty-certificate-template",
  "lease-renewal-letter",
  "performance-improvement-plan",
  "board-resolution-template",
  "contractor-punch-list-template",
  "roofing-work-order",
  "painting-work-order",
  "moving-work-order",
  "change-request-form",
  "expense-reimbursement-form",
  "asset-handover-form",
  "subcontractor-lien-waiver-final",
  "two-weeks-notice-letter",
  "non-solicitation-agreement",
  "vendor-onboarding-form",
  "demand-letter-payment",
  "sublease-agreement-template",
  "employee-exit-checklist",
  "client-onboarding-checklist",
  "lawn-care-service-agreement",
  "move-in-move-out-checklist",
  "construction-daily-log",
  "landscaping-work-order",
  "auto-repair-work-order",
  "lease-termination-notice",
  "commercial-lease-loi",
  "joint-venture-mou",
  "cease-and-desist-letter",
  "power-of-attorney-form",
  "freelance-retainer-invoice",
  "medical-receipt-invoice",
  "employee-handbook-acknowledgment",
  "standard-operating-procedure-template",
  "mutual-nda-template",
  "consulting-retainer-agreement",
  "freelance-deposit-invoice",
  "saas-subscription-invoice",
  "general-liability-waiver",
  "photography-model-release",
  "employee-onboarding-checklist",
  "work-from-home-policy",
]) {
  const tpl = find(slug);
  const vals = getTemplateValues(tpl);
  for (const token of collectTemplateTokens(tpl)) {
    assert.ok(vals[token]?.trim(), `${slug}: unresolved ${token}`);
  }
  const renderedTpl = JSON.stringify(TemplateEngine.renderTemplate(tpl.content.editorState, vals));
  assert.ok(!renderedTpl.includes("{{"), `${slug}: rendered body contains raw token`);
  const copy = getTemplateCopy(tpl);
  assert.ok(copy.whoFor[0] !== getTemplateCopy(find("invoice-small-business")).whoFor[0], `${slug}: expected distinct copy`);
}

// Verify Statement of Account and Wave 8 invoice subtotal/tax/total math + batch 6/7/8 template insights
for (const resolve of [getTemplateValues, getTemplateDefaults]) {
  const stmt = resolve(find("statement-of-account"));
  assert.equal(stmt.subtotal, "$2,920.00");
  assert.equal(stmt.total, "$2,920.00");
  const retainerInv = resolve(find("freelance-retainer-invoice"));
  assert.equal(retainerInv.subtotal, "$2,800.00");
  assert.equal(retainerInv.taxAmount, "$224.00");
  assert.equal(retainerInv.total, "$3,024.00");
  const medicalInv = resolve(find("medical-receipt-invoice"));
  assert.equal(medicalInv.subtotal, "$365.00");
  assert.equal(medicalInv.tax, "0%");
  assert.equal(medicalInv.taxAmount, "$0.00");
  assert.equal(medicalInv.total, "$365.00");
  const depositInv = resolve(find("freelance-deposit-invoice"));
  assert.equal(depositInv.subtotal, "$2,250.00");
  assert.equal(depositInv.taxAmount, "$180.00");
  assert.equal(depositInv.total, "$2,430.00");
  const saasInv = resolve(find("saas-subscription-invoice"));
  assert.equal(saasInv.subtotal, "$5,100.00");
  assert.equal(saasInv.taxAmount, "$408.00");
  assert.equal(saasInv.total, "$5,508.00");
}
for (const insightSlug of [
  "invoice-template-word",
  "non-compete-agreement",
  "salary-slip-format",
  "resume-product-manager",
  "saas-business-plan",
  "plumbing-work-order",
  "gst-quotation",
  "event-proposal",
  "ai-consulting-statement-of-work",
  "conditional-lien-waiver",
  "confidentiality-agreement",
  "roofing-work-order",
  "graphic-design-quotation",
  "bill-of-lading-template",
  "change-request-form",
  "two-weeks-notice-letter",
  "video-production-proposal",
  "non-solicitation-agreement",
  "vendor-onboarding-form",
  "client-onboarding-checklist",
  "resume-qa-engineer",
  "security-services-proposal",
  "employment-confirmation-letter",
  "lawn-care-service-agreement",
  "auto-repair-work-order",
  "quarterly-report",
  "resume-federal",
  "website-audit-report",
  "salon-business-plan",
  "llc-operating-agreement",
  "service-level-agreement",
  "home-remodeling-contract",
  "statement-of-work-template",
  "contractor-estimate-template",
  "progress-billing-invoice",
  "time-and-materials-invoice",
  "salary-increment-letter",
  "commercial-lease-loi",
  "joint-venture-mou",
  "cease-and-desist-letter",
  "power-of-attorney-form",
  "freelance-retainer-invoice",
  "medical-receipt-invoice",
  "employee-handbook-acknowledgment",
  "standard-operating-procedure-template",
  "mutual-nda-template",
  "consulting-retainer-agreement",
  "freelance-deposit-invoice",
  "saas-subscription-invoice",
  "general-liability-waiver",
  "photography-model-release",
  "employee-onboarding-checklist",
  "work-from-home-policy",
]) {
  assert.ok(getTemplateInsight(insightSlug)?.heading, `${insightSlug}: missing bespoke insight`);
}

// Guard against SERP title overflow (>65 rendered chars with " | Templix AI") on secondary hubs
assert.ok(INDUSTRIES_DATA.length >= 12, `Expected >= 12 industry verticals, got ${INDUSTRIES_DATA.length}`);
for (const [label, rows] of [
  ["industries", INDUSTRIES_DATA.map((i) => ({ slug: i.slug, title: i.metaTitle }))],
  ["services", SERVICES_DATA.map((s) => ({ slug: s.slug, title: s.metaTitle }))],
  ["products", PRODUCTS_DATA.map((p) => ({ slug: p.slug, title: p.metaTitle }))],
  ["categories", CATEGORY_HUBS.map((c) => ({ slug: c.slug, title: c.metaTitle }))],
  ["tools", ALL_TOOLS.map((t) => ({ slug: t.slug, title: t.metaTitle || t.title }))],
  ["faqs", FAQ_TOPIC_SLUGS.map((s) => ({ slug: s, title: getFaqTopic(s)!.metaTitle }))],
  ["landing", Object.values(MASTER_LANDING_PAGES).map((l) => ({ slug: l.slug, title: l.metaTitle }))],
  ["use-cases", ALL_USE_CASE_SLUGS.map((s) => ({ slug: s, title: getUseCaseBySlug(s)!.metaTitle }))],
] as const) {
  for (const row of rows) {
    const cleanTitle = row.title.replace(/\s*\|\s*Templix AI$/i, "").trim();
    assert.ok(
      cleanTitle.length <= 52,
      `${label}/${row.slug}: clean metaTitle exceeds 52 chars (${cleanTitle.length}): "${cleanTitle}"`
    );
  }
}
for (const ucSlug of ALL_USE_CASE_SLUGS) {
  const uc = getUseCaseBySlug(ucSlug)!;
  assert.ok(!/\b(Mba|It|Hr|Gst)\b/.test(uc.metaTitle), `use-cases/${ucSlug}: improper acronym casing in "${uc.metaTitle}"`);
}

// Guard against new templates landing without bespoke expert TemplateInsight coverage
const RETIRED_SLUGS = new Set(["freelance-contract"]);
const activeUncovered = allFallbackTemplates
  .filter((tpl) => !RETIRED_SLUGS.has(tpl.slug) && !getTemplateInsight(tpl.slug))
  .map((tpl) => `${tpl.categorySlug}/${tpl.slug}`);
assert.deepEqual(activeUncovered, [], `Active templates missing TemplateInsight: ${activeUncovered.join(", ")}`);

// Verify TemplateEngine safely handles quotes, backslashes, and newlines in prefills.
const rendered = TemplateEngine.renderTemplate(
  { type: "doc", content: [{ type: "paragraph", content: [{ type: "text", text: "Hello {{clientName}}" }] }] },
  { clientName: 'Acme "Pro" \\ Co.\nSuite 200' },
);
assert.equal(rendered.content[0].content[0].text, 'Hello Acme "Pro" \\ Co.\nSuite 200');

const cateringSchema = JSON.stringify(SEOEngine.generateTemplateSchema({
  title: "Catering Invoice Template",
  description: "Test",
  slug: "/templates/invoices/invoice-catering",
  locale: "en",
}));
const cateringProductSchema = JSON.stringify(generateProductSchema({
  slug: "invoice-catering",
  title: "Catering Invoice Template",
  description: "Test",
  categoryName: "Invoices",
  categorySlug: "invoices",
}));
const sharedFaqsText = JSON.stringify([...getCategoryFaqs("invoices"), ...getCategoryFaqs(null)]);
for (const payload of [cateringSchema, cateringProductSchema, sharedFaqsText]) {
  assert.ok(!/no sign-up|no account(,| required| or)/i.test(payload), "Shared template schemas/FAQs must not claim account-free export");
}

// Verify fitted titles, descriptions, deduplication, and comparison FAQs across core collections
const seenTemplateTitles = new Map<string, string>();
for (const tpl of allFallbackTemplates) {
  const baseName = tpl.title.replace(/\s+Template$/i, "").trim();
  const docName = /\bformats?$/i.test(baseName) ? baseName : `${baseName} Template`;
  const cands = [`Free ${docName} (PDF & Word)`, `Free ${docName}`, docName];
  const rawMeta = cands.find((c) => c.length >= 37 && c.length <= 47) ?? cands.find((c) => c.length <= 47) ?? docName;
  const fittedTitle = fitSeoTitle(SEARCH_TEMPLATE_CONTENT[tpl.slug]?.metaTitle ?? rawMeta, 52);
  assert.ok(fittedTitle.length <= 52 && !fittedTitle.endsWith("..."), `Template ${tpl.slug}: bad fitted title "${fittedTitle}"`);
  const key = fittedTitle.toLowerCase();
  assert.ok(!seenTemplateTitles.has(key), `Duplicate fitted template title "${fittedTitle}" for ${tpl.slug} and ${seenTemplateTitles.get(key)}`);
  seenTemplateTitles.set(key, tpl.slug);
  const desc = fitSeoDescription(SEARCH_TEMPLATE_CONTENT[tpl.slug]?.description ?? tpl.description, 158);
  assert.ok(desc.length >= 70 && desc.length <= 160, `Template ${tpl.slug}: invalid description length ${desc.length}`);
}

const seenBlogTitles = new Map<string, string>();
for (const post of STATIC_BLOG_POSTS.filter((p) => !p.slug.startsWith("templix-ai-vs-"))) {
  const fitted = fitSeoTitle(post.metaTitle || post.title, 52);
  const desc = fitSeoDescription(post.metaDescription || post.description, 158);
  assert.ok(fitted.length <= 52, `Blog ${post.slug}: fitted title > 52 (${fitted.length})`);
  assert.ok(desc.length <= 160, `Blog ${post.slug}: fitted desc > 160 (${desc.length})`);
  assert.ok(!seenBlogTitles.has(fitted.toLowerCase()), `Duplicate fitted blog title "${fitted}" on ${post.slug} and ${seenBlogTitles.get(fitted.toLowerCase())}`);
  seenBlogTitles.set(fitted.toLowerCase(), post.slug);
}

for (const comp of comparisonPosts) {
  const fitted = fitComparisonTitle(comp.metaTitle || comp.title, 52);
  const desc = fitSeoDescription(comp.metaDescription || comp.description, 158);
  assert.ok(fitted.length <= 52, `Compare ${comp.slug}: fitted title > 52 (${fitted.length})`);
  assert.ok(desc.length <= 160, `Compare ${comp.slug}: fitted desc > 160 (${desc.length})`);
  assert.ok(getComparisonFaqs(comp.slug).length >= 2, `Compare ${comp.slug}: missing FAQ entries for FAQPage schema`);
  assert.ok(!comp.content.includes("532+") && !comp.content.includes("595+"), `Compare ${comp.slug}: stale count in body`);
}
assert.ok(
  comparisonPosts.find((c) => c.slug === "templix-ai-vs-notion")?.content.includes("600+"),
  "Compare templix-ai-vs-notion must include updated 600+ count"
);

for (const pr of professionRoutes()) {
  const pc = getProfessionContent(pr.category, pr.niche)!;
  const fittedTitle = fitSeoTitle(pc.metaTitle || "", 52);
  const fittedDesc = fitSeoDescription(pc.subtitle || "", 158);
  assert.ok(fittedTitle.length <= 52, `Profession ${pr.category}/${pr.niche}: title > 52`);
  assert.ok(fittedDesc.length <= 160, `Profession ${pr.category}/${pr.niche}: desc > 160`);
}

// Guard tools, master landing pages, and services meta description lengths (70-160 chars)
for (const tool of ALL_TOOLS) {
  assert.ok(tool.description.length >= 70 && tool.description.length <= 160, `Tool ${tool.slug}: description length ${tool.description.length}`);
}
for (const lp of Object.values(MASTER_LANDING_PAGES)) {
  assert.ok(lp.metaDescription.length >= 70 && lp.metaDescription.length <= 160, `Landing ${lp.slug}: metaDescription length ${lp.metaDescription.length}`);
}
for (const svc of SERVICES_DATA) {
  assert.ok(svc.metaDescription.length >= 70 && svc.metaDescription.length <= 160, `Service ${svc.slug}: metaDescription length ${svc.metaDescription.length}`);
}

// Guard internal linking & SEO health audit score (zero H1 dupes, zero orphans)
for (const uc of getRelatedUseCases("invoices", 6)) {
  const slug = uc.href.replace("/en/use-cases/", "");
  assert.ok(ALL_USE_CASE_SLUGS.includes(slug), `getRelatedUseCases: invalid slug ${uc.href}`);
}
const health = runSeoHealthAudit(true);
assert.equal(health.duplicateTitles, 0, `SEO health audit found ${health.duplicateTitles} duplicate titles`);
assert.equal(health.orphanPages, 0, `SEO health audit found ${health.orphanPages} orphan pages`);
assert.equal(health.healthScorePercentage, 100, `Expected 100% health score, got ${health.healthScorePercentage}%`);

console.log("Search template checks passed: catering totals, timesheet regression, proposal fields, copy, schemas, FAQs and internal links.");
