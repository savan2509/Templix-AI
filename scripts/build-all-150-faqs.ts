import * as fs from "fs";
import * as path from "path";

export interface IndividualFAQ {
  slug: string;
  category: string;
  categoryTitle: string;
  question: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  summary: string;
  contentHtml: string;
  internalLinks: { text: string; href: string }[];
  relatedFaqSlugs: string[];
}

// All 150 question definitions
const RAW_QUESTIONS = [
  // ── 1. RESUME FAQS (30) ───────────────────────────────────────────────────
  { cat: "resumes", title: "Resume FAQs", q: "What is an ATS-friendly resume?", slug: "what-is-an-ats-friendly-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I create a professional resume?", slug: "how-to-create-a-professional-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "What should I include in a resume?", slug: "what-to-include-in-a-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "How long should a resume be?", slug: "how-long-should-a-resume-be" },
  { cat: "resumes", title: "Resume FAQs", q: "What is the best resume format?", slug: "what-is-the-best-resume-format" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I write a resume summary?", slug: "how-to-write-a-resume-summary" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I list work experience?", slug: "how-to-list-work-experience-on-a-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I add skills to a resume?", slug: "how-to-add-skills-to-a-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I write a resume with no experience?", slug: "how-to-write-a-resume-with-no-experience" },
  { cat: "resumes", title: "Resume FAQs", q: "What are the best resume templates?", slug: "best-resume-templates" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I optimize my resume for ATS?", slug: "how-to-optimize-resume-for-ats" },
  { cat: "resumes", title: "Resume FAQs", q: "Should I include references on a resume?", slug: "should-i-include-references-on-a-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "What are resume keywords?", slug: "what-are-resume-keywords" },
  { cat: "resumes", title: "Resume FAQs", q: "Can AI create a professional resume?", slug: "can-ai-create-a-professional-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I write achievements on a resume?", slug: "how-to-write-achievements-on-a-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "What's the difference between a CV and a resume?", slug: "difference-between-cv-and-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "Should I include a photo on my resume?", slug: "should-i-include-a-photo-on-my-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I update an old resume?", slug: "how-to-update-an-old-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "What fonts are best for resumes?", slug: "best-fonts-for-resumes" },
  { cat: "resumes", title: "Resume FAQs", q: "How many pages should a resume be?", slug: "how-many-pages-should-a-resume-be" },
  { cat: "resumes", title: "Resume FAQs", q: "What is a resume objective?", slug: "what-is-a-resume-objective" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I write a resume for freshers?", slug: "how-to-write-a-resume-for-freshers" },
  { cat: "resumes", title: "Resume FAQs", q: "How do I make my resume stand out?", slug: "how-to-make-my-resume-stand-out" },
  { cat: "resumes", title: "Resume FAQs", q: "How often should I update my resume?", slug: "how-often-should-i-update-my-resume" },
  { cat: "resumes", title: "Resume FAQs", q: "Can I download my resume as PDF?", slug: "can-i-download-my-resume-as-pdf" },
  { cat: "resumes", title: "Resume FAQs", q: "What resume mistakes should I avoid?", slug: "resume-mistakes-to-avoid" },
  { cat: "resumes", title: "Resume FAQs", q: "Is a one-page resume enough?", slug: "is-a-one-page-resume-enough" },
  { cat: "resumes", title: "Resume FAQs", q: "What are ATS resume keywords?", slug: "what-are-ats-resume-keywords" },
  { cat: "resumes", title: "Resume FAQs", q: "How do recruiters scan resumes?", slug: "how-do-recruiters-scan-resumes" },
  { cat: "resumes", title: "Resume FAQs", q: "Which resume builder is best?", slug: "which-resume-builder-is-best" },

  // ── 2. INVOICE FAQS (25) ──────────────────────────────────────────────────
  { cat: "invoices", title: "Invoice FAQs", q: "What is an invoice?", slug: "what-is-an-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do I create an invoice?", slug: "how-to-create-an-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "What should an invoice include?", slug: "what-should-an-invoice-include" },
  { cat: "invoices", title: "Invoice FAQs", q: "What is a GST invoice?", slug: "what-is-a-gst-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do I send an invoice?", slug: "how-to-send-an-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do I number invoices?", slug: "how-to-number-invoices" },
  { cat: "invoices", title: "Invoice FAQs", q: "Can I create invoices online?", slug: "can-i-create-invoices-online" },
  { cat: "invoices", title: "Invoice FAQs", q: "What is a proforma invoice?", slug: "what-is-a-proforma-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "What is a commercial invoice?", slug: "what-is-a-commercial-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "What's the difference between an invoice and a receipt?", slug: "difference-between-invoice-and-receipt" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do freelancers create invoices?", slug: "how-freelancers-create-invoices" },
  { cat: "invoices", title: "Invoice FAQs", q: "What payment terms should I include?", slug: "invoice-payment-terms-to-include" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do I calculate GST?", slug: "how-to-calculate-gst" },
  { cat: "invoices", title: "Invoice FAQs", q: "Can I download invoices as PDF?", slug: "can-i-download-invoices-as-pdf" },
  { cat: "invoices", title: "Invoice FAQs", q: "What is an overdue invoice?", slug: "what-is-an-overdue-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do I edit an invoice?", slug: "how-to-edit-an-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "Can I add my logo to an invoice?", slug: "can-i-add-logo-to-an-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "What invoice format is best?", slug: "best-invoice-format" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do I cancel an invoice?", slug: "how-to-cancel-an-invoice" },
  { cat: "invoices", title: "Invoice FAQs", q: "What is an invoice due date?", slug: "what-is-an-invoice-due-date" },
  { cat: "invoices", title: "Invoice FAQs", q: "What software is best for invoices?", slug: "best-software-for-invoices" },
  { cat: "invoices", title: "Invoice FAQs", q: "Can AI generate invoices?", slug: "can-ai-generate-invoices" },
  { cat: "invoices", title: "Invoice FAQs", q: "Is Templix AI invoice generator free?", slug: "is-templix-ai-invoice-generator-free" },
  { cat: "invoices", title: "Invoice FAQs", q: "Can I share invoices via email?", slug: "can-i-share-invoices-via-email" },
  { cat: "invoices", title: "Invoice FAQs", q: "How do I print invoices?", slug: "how-to-print-invoices" },

  // ── 3. COVER LETTER FAQS (15) ──────────────────────────────────────────────
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "What is a cover letter?", slug: "what-is-a-cover-letter" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "Why do I need a cover letter?", slug: "why-do-i-need-a-cover-letter" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "How long should a cover letter be?", slug: "how-long-should-a-cover-letter-be" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "How do I start a cover letter?", slug: "how-to-start-a-cover-letter" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "What should I include in a cover letter?", slug: "what-to-include-in-a-cover-letter" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "Can AI write cover letters?", slug: "can-ai-write-cover-letters" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "What's the best cover letter format?", slug: "best-cover-letter-format" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "Should every job have a unique cover letter?", slug: "should-every-job-have-a-unique-cover-letter" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "Can I download my cover letter?", slug: "can-i-download-my-cover-letter" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "What cover letter mistakes should I avoid?", slug: "cover-letter-mistakes-to-avoid" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "How do I address a hiring manager?", slug: "how-to-address-a-hiring-manager" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "How do I end a cover letter?", slug: "how-to-end-a-cover-letter" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "What keywords belong in a cover letter?", slug: "cover-letter-keywords-to-use" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "Is a cover letter required?", slug: "is-a-cover-letter-required" },
  { cat: "cover-letters", title: "Cover Letter FAQs", q: "Cover letter vs resume: what differs?", slug: "difference-between-cover-letter-and-resume" },

  // ── 4. PROPOSAL FAQS (15) ─────────────────────────────────────────────────
  { cat: "proposals", title: "Proposal FAQs", q: "What is a business proposal?", slug: "what-is-a-business-proposal" },
  { cat: "proposals", title: "Proposal FAQs", q: "How do I write a proposal?", slug: "how-to-write-a-proposal" },
  { cat: "proposals", title: "Proposal FAQs", q: "What sections should a proposal include?", slug: "proposal-sections-to-include" },
  { cat: "proposals", title: "Proposal FAQs", q: "Can AI generate proposals?", slug: "can-ai-generate-proposals" },
  { cat: "proposals", title: "Proposal FAQs", q: "Proposal vs quotation: what differs?", slug: "difference-between-proposal-and-quotation" },
  { cat: "proposals", title: "Proposal FAQs", q: "How long should a proposal be?", slug: "how-long-should-a-proposal-be" },
  { cat: "proposals", title: "Proposal FAQs", q: "How do I price a proposal?", slug: "how-to-price-a-proposal" },
  { cat: "proposals", title: "Proposal FAQs", q: "What proposal templates are available?", slug: "available-proposal-templates" },
  { cat: "proposals", title: "Proposal FAQs", q: "Can I export proposals as PDF?", slug: "can-i-export-proposals-as-pdf" },
  { cat: "proposals", title: "Proposal FAQs", q: "How do I send proposals?", slug: "how-to-send-proposals" },
  { cat: "proposals", title: "Proposal FAQs", q: "What is a project proposal?", slug: "what-is-a-project-proposal" },
  { cat: "proposals", title: "Proposal FAQs", q: "What is a sales proposal?", slug: "what-is-a-sales-proposal" },
  { cat: "proposals", title: "Proposal FAQs", q: "What is a marketing proposal?", slug: "what-is-a-marketing-proposal" },
  { cat: "proposals", title: "Proposal FAQs", q: "How do I write a winning proposal?", slug: "how-to-write-a-winning-proposal" },
  { cat: "proposals", title: "Proposal FAQs", q: "What proposal mistakes should I avoid?", slug: "proposal-mistakes-to-avoid" },

  // ── 5. CONTRACTS FAQS (15) ────────────────────────────────────────────────
  { cat: "contracts", title: "Contracts FAQs", q: "What is a contract?", slug: "what-is-a-contract" },
  { cat: "contracts", title: "Contracts FAQs", q: "What is an NDA?", slug: "what-is-an-nda" },
  { cat: "contracts", title: "Contracts FAQs", q: "How do I create a contract?", slug: "how-to-create-a-contract" },
  { cat: "contracts", title: "Contracts FAQs", q: "Can AI generate contracts?", slug: "can-ai-generate-contracts" },
  { cat: "contracts", title: "Contracts FAQs", q: "What is a service agreement?", slug: "what-is-a-service-agreement" },
  { cat: "contracts", title: "Contracts FAQs", q: "Contract vs agreement: what differs?", slug: "difference-between-contract-and-agreement" },
  { cat: "contracts", title: "Contracts FAQs", q: "Are online contracts legally valid?", slug: "are-online-contracts-legally-valid" },
  { cat: "contracts", title: "Contracts FAQs", q: "What should every contract include?", slug: "what-should-every-contract-include" },
  { cat: "contracts", title: "Contracts FAQs", q: "How do I sign contracts digitally?", slug: "how-to-sign-contracts-digitally" },
  { cat: "contracts", title: "Contracts FAQs", q: "Can I edit contracts later?", slug: "can-i-edit-contracts-later" },
  { cat: "contracts", title: "Contracts FAQs", q: "What is an employment contract?", slug: "what-is-an-employment-contract" },
  { cat: "contracts", title: "Contracts FAQs", q: "What is a rental agreement?", slug: "what-is-a-rental-agreement" },
  { cat: "contracts", title: "Contracts FAQs", q: "Can I export contracts as PDF?", slug: "can-i-export-contracts-as-pdf" },
  { cat: "contracts", title: "Contracts FAQs", q: "What is a freelance contract?", slug: "what-is-a-freelance-contract" },
  { cat: "contracts", title: "Contracts FAQs", q: "Do I need a lawyer for contracts?", slug: "do-i-need-a-lawyer-to-create-contracts" },

  // ── 6. HR FAQS (15) ───────────────────────────────────────────────────────
  { cat: "hr", title: "HR FAQs", q: "What is an offer letter?", slug: "what-is-an-offer-letter" },
  { cat: "hr", title: "HR FAQs", q: "What is an appointment letter?", slug: "what-is-an-appointment-letter" },
  { cat: "hr", title: "HR FAQs", q: "What is an experience letter?", slug: "what-is-an-experience-letter" },
  { cat: "hr", title: "HR FAQs", q: "What is a salary slip?", slug: "what-is-a-salary-slip" },
  { cat: "hr", title: "HR FAQs", q: "How do I create HR documents?", slug: "how-to-create-hr-documents" },
  { cat: "hr", title: "HR FAQs", q: "Can AI generate HR documents?", slug: "can-ai-generate-hr-documents" },
  { cat: "hr", title: "HR FAQs", q: "What should an offer letter include?", slug: "what-should-an-offer-letter-include" },
  { cat: "hr", title: "HR FAQs", q: "What is an internship certificate?", slug: "what-is-an-internship-certificate" },
  { cat: "hr", title: "HR FAQs", q: "How do I issue experience letters?", slug: "how-to-issue-experience-letters" },
  { cat: "hr", title: "HR FAQs", q: "What payroll details are required?", slug: "what-payroll-information-is-required" },
  { cat: "hr", title: "HR FAQs", q: "Can I customize HR templates?", slug: "can-i-customize-hr-templates" },
  { cat: "hr", title: "HR FAQs", q: "Can I add a logo to HR letters?", slug: "can-i-add-company-logo-to-hr-documents" },
  { cat: "hr", title: "HR FAQs", q: "Can HR documents be downloaded?", slug: "can-hr-documents-be-downloaded" },
  { cat: "hr", title: "HR FAQs", q: "What's the best HR document format?", slug: "best-hr-document-format" },
  { cat: "hr", title: "HR FAQs", q: "Are HR templates free?", slug: "are-hr-templates-free" },

  // ── 7. PDF FAQS (15) ──────────────────────────────────────────────────────
  { cat: "pdf", title: "PDF FAQs", q: "How do I edit PDF files?", slug: "how-to-edit-pdf-files" },
  { cat: "pdf", title: "PDF FAQs", q: "How do I merge PDFs?", slug: "how-to-merge-pdfs" },
  { cat: "pdf", title: "PDF FAQs", q: "How do I split PDFs?", slug: "how-to-split-pdfs" },
  { cat: "pdf", title: "PDF FAQs", q: "How do I compress PDFs?", slug: "how-to-compress-pdfs" },
  { cat: "pdf", title: "PDF FAQs", q: "How do I convert PDF to Word?", slug: "how-to-convert-pdf-to-word" },
  { cat: "pdf", title: "PDF FAQs", q: "How do I convert Word to PDF?", slug: "how-to-convert-word-to-pdf" },
  { cat: "pdf", title: "PDF FAQs", q: "Can AI summarize PDFs?", slug: "can-ai-summarize-pdfs" },
  { cat: "pdf", title: "PDF FAQs", q: "Is my PDF secure?", slug: "is-my-pdf-secure" },
  { cat: "pdf", title: "PDF FAQs", q: "Can I edit PDFs online?", slug: "can-i-edit-pdfs-online" },
  { cat: "pdf", title: "PDF FAQs", q: "What is OCR?", slug: "what-is-ocr" },
  { cat: "pdf", title: "PDF FAQs", q: "Can I sign PDFs?", slug: "can-i-sign-pdfs" },
  { cat: "pdf", title: "PDF FAQs", q: "Can I password-protect PDFs?", slug: "can-i-password-protect-pdfs" },
  { cat: "pdf", title: "PDF FAQs", q: "What's the best PDF editor?", slug: "best-pdf-editor" },
  { cat: "pdf", title: "PDF FAQs", q: "Can I remove PDF pages?", slug: "can-i-remove-pdf-pages" },
  { cat: "pdf", title: "PDF FAQs", q: "Are PDF tools free?", slug: "are-pdf-tools-free" },

  // ── 8. AI TOOLS FAQS (20) ─────────────────────────────────────────────────
  { cat: "ai-tools", title: "AI Tools FAQs", q: "What is Templix AI?", slug: "what-is-templix-ai" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "How does Templix AI work?", slug: "how-does-templix-ai-work" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Is Templix AI free?", slug: "is-templix-ai-free" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "What AI models power Templix AI?", slug: "what-ai-models-does-templix-ai-use" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Can AI generate documents?", slug: "can-ai-generate-documents" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Is AI writing accurate?", slug: "is-ai-writing-accurate" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Can AI draft business documents?", slug: "can-ai-create-business-documents" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Is my data secure?", slug: "is-my-data-secure" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Can I export documents?", slug: "can-i-export-documents" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Does Templix AI support PDF?", slug: "does-templix-ai-support-pdf" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Can teams collaborate on docs?", slug: "can-i-collaborate-with-others" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "What languages are supported?", slug: "does-templix-ai-support-multiple-languages" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Can I edit AI-generated text?", slug: "can-i-edit-ai-generated-content" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "How fast does AI generate drafts?", slug: "how-fast-does-ai-generate-documents" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Can businesses use Templix AI?", slug: "can-i-use-templix-ai-for-business" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Does Templix AI work on mobile?", slug: "does-templix-ai-work-on-mobile" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Can I save my documents?", slug: "can-i-save-my-documents" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "How do I contact support?", slug: "how-do-i-contact-support" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "What makes Templix AI different?", slug: "what-makes-templix-ai-different" },
  { cat: "ai-tools", title: "AI Tools FAQs", q: "Why choose Templix AI?", slug: "why-should-i-choose-templix-ai" },
];

function getCategoryInternalLinks(cat: string) {
  switch (cat) {
    case "resumes":
      return [
        { text: "AI Resume Builder", href: "/en/ai-resume-builder" },
        { text: "ATS Resume Checker", href: "/en/tools/ats-resume-checker" },
        { text: "Resume Templates Catalog", href: "/en/templates/resumes" },
        { text: "Templix AI vs Zety", href: "/en/compare/templix-ai-vs-zety" },
      ];
    case "invoices":
      return [
        { text: "AI Invoice Generator", href: "/en/ai-invoice-generator" },
        { text: "GST Invoice Template", href: "/en/templates/invoices/invoice-gst" },
        { text: "Invoice Templates Catalog", href: "/en/templates/invoices" },
        { text: "Templix AI vs Canva", href: "/en/compare/templix-ai-vs-canva" },
      ];
    case "cover-letters":
      return [
        { text: "AI Cover Letter Generator", href: "/en/tools/ai-cover-letter-generator" },
        { text: "Cover Letter Template", href: "/en/templates/letters/cover-letter" },
        { text: "Resume & Letter Hub", href: "/en/templates/letters" },
      ];
    case "proposals":
      return [
        { text: "Business Proposal Template", href: "/en/templates/proposals/business-proposal" },
        { text: "Event Proposal Template", href: "/en/templates/proposals/event-proposal" },
        { text: "Proposal Templates Catalog", href: "/en/templates/proposals" },
        { text: "Templix AI vs Notion", href: "/en/compare/templix-ai-vs-notion" },
      ];
    case "contracts":
      return [
        { text: "Freelance Service Agreement", href: "/en/templates/contracts/freelance-agreement" },
        { text: "NDA Template", href: "/en/templates/contracts/nda-template" },
        { text: "Contract Templates Catalog", href: "/en/templates/contracts" },
      ];
    case "hr":
      return [
        { text: "Offer Letter Template", href: "/en/templates/letters/offer-letter" },
        { text: "Salary Slip Format", href: "/en/templates/letters/salary-slip-format" },
        { text: "Employment Contract Template", href: "/en/templates/contracts/employment-contract" },
      ];
    case "pdf":
      return [
        { text: "Free PDF to Word Converter", href: "/en/tools/pdf-to-word" },
        { text: "Merge PDF Tool", href: "/en/tools/merge-pdf" },
        { text: "Templix AI vs Adobe Acrobat", href: "/en/compare/templix-ai-vs-adobe-acrobat" },
      ];
    default:
      return [
        { text: "Online Document Tools", href: "/en/tools" },
        { text: "All Use Cases", href: "/en/use-cases" },
        { text: "Templix AI vs ChatGPT", href: "/en/compare/templix-ai-vs-chatgpt" },
      ];
  }
}

interface CategoryKnowledge {
  focusLabel: string;
  overview: string;
  checklist: { label: string; detail: string }[];
  mistake: string;
  workflowNote: string;
}

const CATEGORY_KNOWLEDGE: Record<string, CategoryKnowledge> = {
  resumes: {
    focusLabel: "Resume & ATS Readiness",
    overview:
      "Recruiters spend an average of six to eight seconds scanning a resume, while Applicant Tracking Systems (ATS) parse headings, dates, and skill terms mechanically before human review.",
    checklist: [
      { label: "Standard Section Headers", detail: "Use predictable labels like Experience, Skills, and Education instead of creative titles that break ATS parsers." },
      { label: "Quantified Bullet Impact", detail: "Lead each role bullet with a strong action verb followed by measurable metrics (revenue, latency reduction, hours saved)." },
      { label: "Clean Single- or Balanced-Column Hierarchy", detail: "Keep selectable text, 10–11pt sans-serif fonts (Inter, Calibri, Arial), and 0.5–0.8 inch margins." },
      { label: "Targeted Keyword Alignment", detail: "Match core tools and role competencies directly from the target job posting without keyword stuffing." },
    ],
    mistake:
      "Avoid image-heavy infographics, multi-column text boxes that scramble reading order, vague duty lists without outcomes, and unproofread role dates.",
    workflowNote:
      "Preview any Templix AI resume layout live online with pre-filled role examples, then sign in or launch your local workspace to customize bullets and export clean PDF or Word files.",
  },
  invoices: {
    focusLabel: "Billing Clarity & Payment Speed",
    overview:
      "Clear invoices prevent accounting bottlenecks because finance teams and clients can approve line items, tax identifiers, and net due dates at first glance.",
    checklist: [
      { label: "Unique Sequential Invoice Number", detail: "Use a traceable sequence (such as INV-2026-041) that links seamlessly to bank deposits and tax ledgers." },
      { label: "Exact Scope & Line-Item Breakdown", detail: "Separate unit rates, hours/quantities, subtotals, discounts, and deposits applied so totals reconcile cleanly." },
      { label: "Tax Registration & Rate Transparency", detail: "Show applicable GSTIN, VAT, or sales tax lines separately whenever your business meets statutory tax thresholds." },
      { label: "Unambiguous Payment Terms", detail: "Pair Net 7, Net 14, or Net 30 due dates with direct bank, ACH, card, or UPI settlement instructions." },
    ],
    mistake:
      "Avoid vague lump-sum charges without line breakdowns, missing payment instructions, recycled invoice numbers, or unverified arithmetic across tax and deposit rows.",
    workflowNote:
      "Preview Templix AI invoice templates free online with pre-reconciled sample math, then sign in to edit line items and export clean PDF or Word copies.",
  },
  "cover-letters": {
    focusLabel: "Hiring Manager Persuasion",
    overview:
      "An effective cover letter explains in 250–350 words why your specific past results solve the hiring team's immediate problem better than a generic application.",
    checklist: [
      { label: "Tailored Role Hook", detail: "Open paragraph one with the exact role title, team problem, and one relevant headline achievement." },
      { label: "Two Concrete Proof Points", detail: "Use paragraph two to bridge job requirements with real metrics rather than repeating your entire resume verbatim." },
      { label: "Company Fit & Context", detail: "Show briefly why you chose this organization—product stage, customer base, or engineering challenge." },
      { label: "Polite Closing CTA", detail: "Sign off cleanly on one crisp page and export as PDF matching your resume typography." },
    ],
    mistake:
      "Avoid generic 'To Whom It May Concern' templates filled with buzzwords, multi-page essays, or sending the wrong company name across batch applications.",
    workflowNote:
      "Preview Templix AI cover letter templates online and refine tone with the writing assistant once signed in for clean PDF or Word download.",
  },
  proposals: {
    focusLabel: "Scope Alignment & Deal Approval",
    overview:
      "Winning client proposals turn ambiguous client requests into concrete deliverables, milestones, explicit assumptions, and transparent pricing options.",
    checklist: [
      { label: "Client Problem Statement First", detail: "Mirror the buyer's business objective before pitching tools or features so stakeholders see alignment immediately." },
      { label: "Deliverables & Revision Boundaries", detail: "List exact included assets alongside out-of-scope exclusions to stop scope creep before kickoff." },
      { label: "Milestone Timeline & Responsibilities", detail: "Pair delivery dates with client inputs (assets, approvals) and clear validity expiration windows." },
      { label: "Deposit & Payment Schedule", detail: "Connect approval directly to a kickoff deposit percentage and objective milestone release triggers." },
    ],
    mistake:
      "Avoid burying prices without context, skipping expiry dates, omitting revision caps, or sending unformatted documents where fee tables clip across pages.",
    workflowNote:
      "Customize Templix AI proposal layouts in live preview online, then open your workspace to adjust scope tables and download crisp PDF or Word proposals.",
  },
  contracts: {
    focusLabel: "Enforceable Terms & Risk Protection",
    overview:
      "Clear written contracts protect both service providers and clients by fixing scope, ownership, confidentiality, payment remedies, and exit rules before work begins.",
    checklist: [
      { label: "Exact Party Identification", detail: "Include legal entity names, trading addresses, and authorized signer titles for every party bound by the document." },
      { label: "Deliverables & Payment Triggers", detail: "Tie fees and late-fee remedies to objective deliverable acceptance windows rather than vague satisfaction clauses." },
      { label: "IP Ownership & Confidentiality", detail: "Specify when copyright transfers (typically upon final cleared payment) and how proprietary client data stays protected." },
      { label: "Termination & Governing Law", detail: "Set written notice periods, pro-rata settlement on early exit, and the jurisdiction governing disputes." },
    ],
    mistake:
      "Avoid ambiguous milestones, undefined intellectual property ownership, missing governing law clauses, or relying solely on informal chat messages.",
    workflowNote:
      "Preview contract templates online on Templix AI, adapt optional clauses inside your signed-in workspace, and have local legal counsel review complex deals.",
  },
  hr: {
    focusLabel: "Compliant Employee Documentation",
    overview:
      "Consistent HR letters, salary slips, and certificates prevent onboarding delays, payroll confusion, and verification friction during background checks or visa filings.",
    checklist: [
      { label: "Accurate Dates & Designations", detail: "Match joining date, probation duration, role title, and exit dates cleanly across offer, appointment, and experience records." },
      { label: "Transparent Compensation Breakdown", detail: "Separate Basic pay, allowances (HRA/special), statutory deductions (PF/TDS), and net take-home figures unambiguously." },
      { label: "Authorized Company Letterhead & Signatory", detail: "Display entity registration details, HR sign-off name, title, and issue date on every official certificate." },
      { label: "Policy & Notice Period Clarity", detail: "Reference notice duration, confidentiality expectations, and handover completion requirements directly." },
    ],
    mistake:
      "Avoid mismatched CTC vs monthly gross figures, missing employee IDs on payslips, or ambiguous conditional offer contingencies.",
    workflowNote:
      "Preview HR letters and salary slip formats online, then sign in to customize letterhead fields and export clean PDF or Word records.",
  },
  pdf: {
    focusLabel: "Privacy-First Browser PDF Utilities",
    overview:
      "Browser-based PDF utilities let you combine, split, convert, and trim documents cleanly without installing heavy desktop suites or uploading files to unknown third-party servers.",
    checklist: [
      { label: "Verify Text Selectability", detail: "When converting or exporting PDFs for ATS or accounting tools, check that document text highlights cleanly rather than rasterizing into a flat image." },
      { label: "Keep Page Order & Orientation Clean", detail: "Inspect merged packets before sending so rotated landscape schedules or blank pages are removed first." },
      { label: "Optimize File Weight for Email", detail: "Compress oversized image-heavy PDFs under standard 5–10 MB email attachment limits without blurring signatures." },
      { label: "Archive Editable Originals", detail: "Retain both the source document (Word/editor draft) and final locked PDF for fast future revisions." },
    ],
    mistake:
      "Avoid uploading sensitive tax returns or signed contracts to unverified third-party servers or sending multi-megabyte uncompressed scans.",
    workflowNote:
      "Templix AI PDF tools run directly in your browser to merge, split, compress, and convert files cleanly right on your device.",
  },
  "ai-tools": {
    focusLabel: "Structured Drafting & Accuracy",
    overview:
      "Combining structured document blueprints with targeted AI rewriting speeds up first drafts while keeping legal terms, dates, and financial math grounded in clear schemas.",
    checklist: [
      { label: "Start From Domain Blueprints", detail: "Pair AI prompts with structured invoice, resume, proposal, or contract sections so critical clauses never drop out." },
      { label: "Verify Numbers, Dates & Entity Names", detail: "Always double-check currency rates, tax calculations, deadlines, and client entity spellings before exporting." },
      { label: "Match Audience Tone Deliberately", detail: "Adjust phrasing cleanly between formal corporate contracts, concise invoices, and approachable executive proposals." },
      { label: "Export Standard Formats", detail: "Save finished versions inside your workspace and download ready-to-send PDF or editable Microsoft Word (.docx) files." },
    ],
    mistake:
      "Avoid sending unreviewed AI prose containing invented figures, placeholder brackets, or generic filler that misses client context.",
    workflowNote:
      "Preview Templix AI templates free online and use your signed-in workspace for saved drafts, AI section rewrites, and clean PDF/Word exports.",
  },
};

function getSpecificGuidanceNote(slug: string, question: string): string {
  const s = slug.toLowerCase();
  if (s.includes("ats")) {
    return `Specifically for "${question}", stick to clean heading tags, reverse-chronological work dates, and plain bullet text so parsing engines never misread columns.`;
  }
  if (s.includes("gst")) {
    return `For GST compliance around "${question}", separate intra-state CGST + SGST splits from inter-state IGST and verify your 15-character GSTIN and HSN/SAC codes.`;
  }
  if (s.includes("proforma")) {
    return `Remember that a proforma document precedes formal delivery and requests advance confirmation or customs clearance rather than acting as a final tax demand.`;
  }
  if (s.includes("commercial-invoice")) {
    return `For international shipments, include Incoterms, country of origin, HS tariff classification codes, shipper/consignee details, and declared currency values.`;
  }
  if (s.includes("overdue") || s.includes("due-date") || s.includes("payment-terms")) {
    return `Keep payment terms visible right under the invoice date ("Net 14" plus calendar date, e.g. Due: May 24) and send courteous scheduled reminders.`;
  }
  if (s.includes("nda")) {
    return `Define Confidential Information precisely alongside reasonable duration limits (often 2–5 years) and standard carve-outs for publicly known facts.`;
  }
  if (s.includes("fresher") || s.includes("no-experience")) {
    return `Lead with education, hands-on capstone projects, internships, and measurable skills so recruiters evaluate capability rather than tenure length.`;
  }
  if (s.includes("merge") || s.includes("split") || s.includes("compress") || s.includes("ocr")) {
    return `Check the live page order and readability immediately after processing locally in your browser before sharing externally.`;
  }
  return `Apply these category standards consistently when handling "${question.replace(/\?$/, "")}" so your document communicates clearly on first review.`;
}

function clampTitle(cleanQuestion: string): string {
  // Root layout appends " | Templix AI" (13 chars); <= 52 keeps rendered SERP title <= 65 chars.
  const candidates = [
    `${cleanQuestion} | Guide`,
    cleanQuestion,
    cleanQuestion
      .replace(/^What's the difference between /i, "Difference: ")
      .replace(/^What is /i, "")
      .replace(/^How do I /i, "How to "),
  ];
  const fit = candidates.find((c) => c.length <= 52);
  if (fit) return fit;
  const sliced = candidates[candidates.length - 1]
    .slice(0, 52)
    .replace(/\s+[^\s]*$/, "")
    .trim();
  return sliced || candidates[candidates.length - 1].slice(0, 52);
}

function buildFaqMetaDescription(question: string, focusLabel: string): string {
  const label = focusLabel.toLowerCase();
  const candidates = [
    `Clear answer to "${question}" covering ${label}, practical checklists, common mistakes, and free Templix AI templates.`,
    `Clear answer to "${question}" covering ${label}, key checklists, and free Templix AI templates.`,
    `Guide to "${question}" covering ${label} and free Templix AI templates.`,
    `${question} Learn ${label} best practices with free Templix AI templates.`,
  ];
  const fit = candidates.find((c) => c.length <= 156);
  if (fit) return fit;
  const sliced = candidates[candidates.length - 1]
    .slice(0, 155)
    .replace(/\s+[^\s]*$/, "")
    .trim();
  return sliced.endsWith(".") ? sliced : `${sliced}.`;
}

function buildFaqHtml(qItem: (typeof RAW_QUESTIONS)[number]): string {
  const k = CATEGORY_KNOWLEDGE[qItem.cat] || CATEGORY_KNOWLEDGE["ai-tools"];
  const specific = getSpecificGuidanceNote(qItem.slug, qItem.q);
  const bulletListHtml = k.checklist
    .map(
      (item) =>
        `    <li><strong>${item.label}:</strong> ${item.detail}</li>`
    )
    .join("\n");

  return `
<div class="space-y-6 text-zinc-700 dark:text-zinc-300">
  <p class="text-lg leading-relaxed font-medium text-zinc-800 dark:text-zinc-200">
    <strong>${qItem.q}</strong> — ${k.overview}
  </p>

  <h2 class="text-xl font-bold text-zinc-900 dark:text-white mt-6 mb-3">1. ${k.focusLabel}: Direct Answer</h2>
  <p>
    ${specific} Keeping fields structured from the start prevents formatting errors and delays when your document reaches clients, finance teams, or hiring managers.
  </p>

  <h2 class="text-xl font-bold text-zinc-900 dark:text-white mt-6 mb-3">2. Key Checklist &amp; Standards</h2>
  <ul class="list-disc pl-6 space-y-2">
${bulletListHtml}
  </ul>

  <h2 class="text-xl font-bold text-zinc-900 dark:text-white mt-6 mb-3">3. Pitfalls to Watch Out For</h2>
  <p>
    ${k.mistake}
  </p>

  <h2 class="text-xl font-bold text-zinc-900 dark:text-white mt-6 mb-3">4. Creating This in Templix AI</h2>
  <p>
    ${k.workflowNote}
  </p>
</div>
  `.trim();
}

function buildSummary(qItem: (typeof RAW_QUESTIONS)[number]): string {
  const k = CATEGORY_KNOWLEDGE[qItem.cat] || CATEGORY_KNOWLEDGE["ai-tools"];
  return `${k.overview} ${getSpecificGuidanceNote(qItem.slug, qItem.q)}`;
}

console.log("Generating enriched 150 individual FAQ dataset...");

const allIndividualFaqs: IndividualFAQ[] = RAW_QUESTIONS.map((qItem, idx) => {
  const sameCategorySlugs = RAW_QUESTIONS.filter(
    (other) => other.cat === qItem.cat && other.slug !== qItem.slug
  ).map((other) => other.slug);

  const offset = sameCategorySlugs.length > 0 ? idx % sameCategorySlugs.length : 0;
  const relatedFaqSlugs = [
    ...sameCategorySlugs.slice(offset),
    ...sameCategorySlugs.slice(0, offset),
  ].slice(0, 6);
  const cleanQuestion = qItem.q.replace(/\?$/, "");
  const metaTitle = clampTitle(cleanQuestion);
  const metaDescription = buildFaqMetaDescription(
    qItem.q,
    CATEGORY_KNOWLEDGE[qItem.cat].focusLabel
  );

  return {
    slug: qItem.slug,
    category: qItem.cat,
    categoryTitle: qItem.title,
    question: qItem.q,
    h1: qItem.q,
    metaTitle,
    metaDescription,
    keywords: [qItem.q.toLowerCase(), `${qItem.cat} faq`, `templix ai ${qItem.cat}`],
    summary: buildSummary(qItem),
    contentHtml: buildFaqHtml(qItem),
    internalLinks: getCategoryInternalLinks(qItem.cat),
    relatedFaqSlugs,
  };
});

const fileHeader = `/**
 * Templix AI – 150 Individual Indexable FAQ Pages Dataset
 * Generated with category-specific guidance, valid /en/ links, and SEO-safe metadata.
 */

export interface IndividualFAQ {
  slug: string;
  category: string;
  categoryTitle: string;
  question: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  summary: string;
  contentHtml: string;
  internalLinks: { text: string; href: string }[];
  relatedFaqSlugs: string[];
}

export const INDIVIDUAL_FAQS: IndividualFAQ[] = ${JSON.stringify(allIndividualFaqs, null, 2)};

export function getIndividualFaq(slug: string): IndividualFAQ | undefined {
  return INDIVIDUAL_FAQS.find((f) => f.slug === slug);
}

export const ALL_INDIVIDUAL_FAQ_SLUGS = INDIVIDUAL_FAQS.map((f) => f.slug);
`;

const outputPath = path.join(process.cwd(), "src/data/faq-individual.ts");
fs.writeFileSync(outputPath, fileHeader, "utf-8");
console.log(`✅ Successfully regenerated 150 enriched Individual FAQs to ${outputPath}`);
