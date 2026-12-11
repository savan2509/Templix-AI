import assert from "node:assert/strict";
import { allFallbackTemplates } from "../src/data/templates-fallback";
import { getTemplateDefaults, getTemplateValues } from "../src/features/templates/sample-values";
import { collectTemplateTokens } from "../src/features/templates/field-fallbacks";
import { SEARCH_TEMPLATE_CONTENT } from "../src/features/templates/search-content";
import { getTemplateCopy, getTemplateFaqs } from "../src/features/templates/template-content";
import { getProfessionContent } from "../src/features/templates/profession-content";
import { TemplateEngine } from "../src/features/templates/engine";
import { getCategoryFaqs } from "../src/data/faq-category";
import { generateProductSchema } from "../src/data/schemas/product";
import { SEOEngine } from "../src/services/seo";
import { STATIC_BLOG_POSTS } from "../src/lib/blog-data";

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
    } else {
      assert.ok(STATIC_BLOG_POSTS.some((post) => `/blog/${post.slug}` === link.path));
    }
  }
}

const event = getTemplateValues(find("event-proposal"));
for (const field of ["eventObjective", "successMeasures", "eventSchedule", "budgetNotes", "clientResponsibilities"]) {
  assert.ok(event[field].length > 40, `Event proposal needs useful ${field}`);
}

// Verify new market-gap templates reconcile cleanly and render distinct copy.
for (const slug of ["invoice-blank", "invoice-self-employed", "invoice-simple", "invoice-handyman", "invoice-independent-contractor"]) {
  const tpl = find(slug);
  const vals = getTemplateValues(tpl);
  for (const token of collectTemplateTokens(tpl)) {
    assert.ok(vals[token]?.trim(), `${slug}: unresolved ${token}`);
  }
  const copy = getTemplateCopy(tpl);
  assert.ok(copy.whoFor[0] !== getTemplateCopy(find("invoice-small-business")).whoFor[0], `${slug}: expected distinct copy`);
}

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

console.log("Search template checks passed: catering totals, timesheet regression, proposal fields, copy, schemas, FAQs and internal links.");
