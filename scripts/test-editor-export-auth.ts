import assert from "node:assert/strict";
import { allFallbackTemplates } from "../src/data/templates-fallback";
import { TemplateEngine } from "../src/features/templates/engine";
import { getTemplateValues } from "../src/features/templates/sample-values";
import {
  generatePdfBytes,
  generateDocxUint8Array,
  sanitizeFilename,
  sanitizePdfText,
} from "../src/features/editor/services";
import { parseGuestSessionCookie } from "../src/lib/guest-session";
import { PDFDocument } from "pdf-lib";

async function run() {
  // 1. Cookie parser validation
  assert.equal(parseGuestSessionCookie(undefined), null);
  assert.equal(parseGuestSessionCookie("1"), null);
  assert.equal(parseGuestSessionCookie("not-json"), null);
  assert.equal(parseGuestSessionCookie(encodeURIComponent(JSON.stringify({ email: "a@b.com" }))), null);
  assert.equal(parseGuestSessionCookie(encodeURIComponent(JSON.stringify({ id: "   " }))), null);

  const valid = parseGuestSessionCookie(
    encodeURIComponent(JSON.stringify({ id: "usr_test", email: "user@templix.ai", name: "Test User" }))
  );
  assert.deepEqual(valid, {
    id: "usr_test",
    email: "user@templix.ai",
    name: "Test User",
    role: "USER",
  });

  // 2. Filename & PDF text sanitization
  assert.equal(sanitizeFilename('Plumbing / Q4: Invoice*?"<>|  #1'), "Plumbing_Q4_Invoice_#1");
  assert.equal(sanitizeFilename("   "), "Templix_Document");
  assert.equal(sanitizePdfText("Total ₹1,500 ✓ → “Paid”"), 'Total Rs. 1,500 [ok] -> "Paid"');

  // 3. Real template rendering + PDF + DOCX generation
  for (const slug of [
    "invoice-plumbing",
    "invoice-catering",
    "event-proposal",
    "ai-consulting-statement-of-work",
    "plumbing-work-order",
    "packing-slip-template",
    "bill-of-sale-template",
    "promissory-note-template",
    "conditional-lien-waiver",
    "statement-of-account",
    "weekly-timesheet-template",
    "late-rent-notice-letter",
    "electrical-work-order",
    "bill-of-lading-template",
    "certificate-of-completion",
    "performance-improvement-plan",
    "roofing-work-order",
    "change-request-form",
    "subcontractor-lien-waiver-final",
    "two-weeks-notice-letter",
    "non-solicitation-agreement",
    "vendor-onboarding-form",
    "demand-letter-payment",
    "client-onboarding-checklist",
    "lawn-care-service-agreement",
    "construction-daily-log",
    "landscaping-work-order",
    "auto-repair-work-order",
  ]) {
    const tpl = allFallbackTemplates.find((t) => t.slug === slug);
    assert.ok(tpl, `Template ${slug} exists`);
    const values = getTemplateValues(tpl);
    const rendered = TemplateEngine.renderTemplate(tpl.content.editorState, values);

    const pdfBytes = await generatePdfBytes(rendered, tpl.title);
    assert.ok(pdfBytes.length > 500, `PDF generated for ${slug} (${pdfBytes.length} bytes)`);
    assert.equal(String.fromCharCode(...pdfBytes.slice(0, 5)), "%PDF-", `${slug} starts with %PDF-`);
    const pdfRawText = Buffer.from(pdfBytes).toString("latin1");
    assert.ok(!pdfRawText.includes("[Table Data Section]"), `${slug} PDF omits legacy placeholder label`);

    const loadedPdf = await PDFDocument.load(pdfBytes);
    assert.ok(loadedPdf.getPageCount() >= 1, `${slug} PDF parses cleanly with >=1 page`);

    const docxBytes = await generateDocxUint8Array(rendered, tpl.title);
    assert.ok(docxBytes.length > 1000, `DOCX generated for ${slug} (${docxBytes.length} bytes)`);
    assert.equal(docxBytes[0], 0x50, `${slug} DOCX starts with PK zip byte 0`);
    assert.equal(docxBytes[1], 0x4b, `${slug} DOCX starts with PK zip byte 1`);
  }

  // 4. Rich mixed blocks (orderedList, blockquote, horizontalRule, ₹ symbol, long text wrapping)
  const mixedDoc = {
    type: "doc",
    content: [
      { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "Service Summary ₹45,000" }] },
      { type: "blockquote", content: [{ type: "paragraph", content: [{ type: "text", text: "Warranty covers 90 days of installation labor across all listed plumbing fixtures." }] }] },
      { type: "orderedList", content: [{ type: "listItem", content: [{ type: "paragraph", content: [{ type: "text", text: "First milestone step with sufficient text length to confirm clean multi-line wrapping inside the PDF margin." }] }] }] },
      { type: "horizontalRule" },
    ],
  };
  const mixedPdf = await generatePdfBytes(mixedDoc, "Mixed / Summary?");
  const mixedDocx = await generateDocxUint8Array(mixedDoc, "Mixed / Summary?");
  assert.ok(mixedPdf.length > 400 && mixedDocx.length > 1000);

  console.log("✅ Editor export, filename hygiene & multi-auth cookie tests passed!");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
