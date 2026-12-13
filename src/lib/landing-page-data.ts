// Data repository for the 30 dedicated SEO Master Landing Pages on Templix AI.
// Each entry includes full metadata, 15 required content sections, 8-10 schema FAQs,
// and 50 internal links (20 Templates, 10 Blogs, 10 Use Cases, 10 Comparisons, 5 AI Tools).

export interface LandingPageData {
  slug: string;
  h1: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  metaTitle: string;
  metaDescription: string;
  heroSubtitle: string;
  toolSlug?: string;
  categorySlug?: string;
  whatIsThis: string;
  keyBenefits: { title: string; desc: string; icon: string }[];
  features: { title: string; desc: string }[];
  howItWorks: { step: number; title: string; desc: string }[];
  whoCanUseIt: { role: string; desc: string }[];
  examples: { title: string; content: string }[];
  faqs: { q: string; a: string }[];
  relatedTemplates: { name: string; href: string; category: string }[];
  relatedBlogs: { title: string; href: string }[];
  relatedUseCases: { title: string; href: string }[];
  relatedComparisons: { title: string; href: string }[];
  relatedAiTools: { name: string; href: string; desc: string }[];
}

// ── Shared Helper Link Bundles ───────────────────────────────────────────────
const COMMON_COMPARISONS = [
  { title: "Templix AI vs Zety", href: "/compare/templix-ai-vs-zety" },
  { title: "Templix AI vs Resume.io", href: "/compare/templix-ai-vs-resume-io" },
  { title: "Templix AI vs Enhancv", href: "/compare/templix-ai-vs-enhancv" },
  { title: "Templix AI vs Novorésumé", href: "/compare/templix-ai-vs-novoresume" },
  { title: "Templix AI vs Kickresume", href: "/compare/templix-ai-vs-kickresume" },
  { title: "Templix AI vs ChatGPT for Documents", href: "/compare/templix-ai-vs-chatgpt" },
  { title: "Templix AI vs Canva Docs", href: "/compare/templix-ai-vs-canva-docs" },
  { title: "Templix AI vs Google Docs", href: "/compare/templix-ai-vs-google-docs" },
  { title: "Templix AI vs Smallpdf", href: "/compare/templix-ai-vs-smallpdf" },
  { title: "PDF vs Word: Which Format to Send", href: "/blog/pdf-vs-word-which-format" },
];

const COMMON_BLOGS = [
  { title: "How to Write an ATS-Friendly Resume in 2026", href: "/blog/how-to-write-an-ats-friendly-resume-2026" },
  { title: "Invoice vs Receipt: Key Differences", href: "/blog/invoice-vs-receipt" },
  { title: "Service Agreement vs Contract Guide", href: "/blog/service-agreement-vs-contract" },
  { title: "How to Write a Business Proposal", href: "/blog/how-to-write-a-business-proposal" },
  { title: "How to Write a Freelance Invoice", href: "/blog/how-to-write-freelance-invoice" },
  { title: "Understanding Non-Disclosure Agreements", href: "/blog/nda-guide-protect-your-business" },
  { title: "Freelancer Tax Forms: W-9 vs W-8BEN", href: "/blog/freelancer-tax-forms-w9-w8ben" },
  { title: "Business Letter Format Guide", href: "/blog/business-letter-format" },
  { title: "GST Rates in India Explained", href: "/blog/gst-rates-in-india-explained" },
  { title: "How to Write an ATS Resume for Interviews", href: "/blog/how-to-write-ats-friendly-resume-interviews" },
];

const COMMON_USE_CASES = [
  { title: "Resume Builder for Software Engineers", href: "/use-cases/resume-builder-for-software-engineers" },
  { title: "Resume Builder for Freshers & Graduates", href: "/use-cases/resume-builder-for-freshers" },
  { title: "Resume Builder for Students & Interns", href: "/use-cases/resume-builder-for-students" },
  { title: "Invoice Generator for Freelancers", href: "/use-cases/invoice-generator-for-freelancers" },
  { title: "Invoice Generator for Small Businesses", href: "/use-cases/invoice-generator-for-small-business" },
  { title: "Cover Letter Generator for Job Seekers", href: "/use-cases/cover-letter-generator" },
  { title: "Business Proposal Generator for Agencies", href: "/use-cases/business-proposal-generator" },
  { title: "Service Contract Generator for Consultants", href: "/use-cases/contract-generator" },
  { title: "GST Invoice Generator India", href: "/use-cases/gst-invoice-generator-india" },
  { title: "Offer Letter Generator for Hiring", href: "/use-cases/offer-letter-generator" },
];

const COMMON_TOOLS = [
  { name: "AI Resume Builder", href: "/ai-resume-builder", desc: "Create ATS-optimized resumes instantly with AI" },
  { name: "ATS Resume Checker", href: "/ats-resume-checker", desc: "Analyze resume ATS compatibility & score" },
  { name: "AI Invoice Generator", href: "/ai-invoice-generator", desc: "Generate professional GST & business invoices" },
  { name: "AI Cover Letter Generator", href: "/ai-cover-letter-generator", desc: "Draft job-winning cover letters in seconds" },
  { name: "AI Contract Generator", href: "/ai-contract-generator", desc: "Draft legal agreements & service contracts" },
];

const COMMON_RESUME_TEMPLATES = [
  { name: "Modern Software Engineer Resume", href: "/templates/resumes/resume-software-engineer", category: "resumes" },
  { name: "Executive Resume Template", href: "/templates/resumes/resume-executive", category: "resumes" },
  { name: "Creative Graphic Designer Resume", href: "/templates/resumes/resume-graphic-designer", category: "resumes" },
  { name: "ATS-Optimized Resume Template", href: "/templates/resumes/resume-ats-optimized", category: "resumes" },
  { name: "Fresher & Graduate Resume", href: "/templates/resumes/resume-fresher-graduate", category: "resumes" },
  { name: "Registered Nurse Resume", href: "/templates/resumes/resume-registered-nurse", category: "resumes" },
  { name: "Teacher & Educator Resume", href: "/templates/resumes/resume-teacher", category: "resumes" },
  { name: "Marketing Manager Resume", href: "/templates/resumes/resume-marketing-manager", category: "resumes" },
  { name: "Accountant Resume Template", href: "/templates/resumes/resume-accountant", category: "resumes" },
  { name: "Project Manager Resume Template", href: "/templates/resumes/resume-project-manager", category: "resumes" },
  { name: "DevOps Engineer Resume", href: "/templates/resumes/resume-devops-engineer", category: "resumes" },
  { name: "Customer Service Resume", href: "/templates/resumes/resume-customer-service", category: "resumes" },
  { name: "Data Analyst Resume Template", href: "/templates/resumes/resume-data-analyst", category: "resumes" },
  { name: "Paralegal & Legal Resume", href: "/templates/resumes/resume-paralegal", category: "resumes" },
  { name: "Recruiter & HR Resume", href: "/templates/resumes/resume-recruiter", category: "resumes" },
  { name: "UX Designer Resume", href: "/templates/resumes/resume-ux-designer", category: "resumes" },
  { name: "Financial Analyst Resume", href: "/templates/resumes/resume-financial-analyst", category: "resumes" },
  { name: "Product Manager Resume", href: "/templates/resumes/resume-product-manager", category: "resumes" },
  { name: "Sales Representative Resume", href: "/templates/resumes/resume-sales-representative", category: "resumes" },
  { name: "College Student Resume", href: "/templates/resumes/resume-student", category: "resumes" },
];

const COMMON_INVOICE_TEMPLATES = [
  { name: "Standard Freelance Invoice", href: "/templates/invoices/invoice-freelancer", category: "invoices" },
  { name: "Plumbing Service Invoice", href: "/templates/invoices/invoice-plumbing", category: "invoices" },
  { name: "Timesheet Hourly Invoice", href: "/templates/invoices/invoice-timesheet", category: "invoices" },
  { name: "Catering Event Invoice", href: "/templates/invoices/invoice-catering", category: "invoices" },
  { name: "Contractor Hourly Invoice", href: "/templates/invoices/invoice-contractor", category: "invoices" },
  { name: "Statement of Account Template", href: "/templates/invoices/statement-of-account", category: "invoices" },
  { name: "Plumbing Work Order Template", href: "/templates/invoices/plumbing-work-order", category: "invoices" },
  { name: "Electrical Work Order Template", href: "/templates/invoices/electrical-work-order", category: "invoices" },
  { name: "GST Tax Invoice (India)", href: "/templates/invoices/invoice-gst", category: "invoices" },
  { name: "Small Business Sales Invoice", href: "/templates/invoices/invoice-small-business", category: "invoices" },
  { name: "Web Developer Project Invoice", href: "/templates/invoices/invoice-web-developer", category: "invoices" },
  { name: "Consulting Services Invoice", href: "/templates/invoices/invoice-consulting", category: "invoices" },
  { name: "Cleaning Service Invoice", href: "/templates/invoices/invoice-cleaning-service", category: "invoices" },
  { name: "HVAC Service Invoice", href: "/templates/invoices/invoice-hvac-service", category: "invoices" },
  { name: "Milestone Payment Invoice", href: "/templates/invoices/invoice-milestone", category: "invoices" },
  { name: "Commercial Retainer Invoice", href: "/templates/invoices/invoice-retainer", category: "invoices" },
  { name: "Pro Forma Invoice Template", href: "/templates/invoices/invoice-proforma", category: "invoices" },
  { name: "Cash & Payment Receipt", href: "/templates/invoices/cash-payment-receipt", category: "invoices" },
  { name: "Legal Services Invoice", href: "/templates/invoices/invoice-legal-services", category: "invoices" },
  { name: "Rental Property Invoice", href: "/templates/invoices/invoice-rental", category: "invoices" },
];

const COMMON_CONTRACT_TEMPLATES = [
  { name: "Service Agreement Contract", href: "/templates/contracts/service-agreement", category: "contracts" },
  { name: "NDA Non-Disclosure Agreement", href: "/templates/contracts/nda-template", category: "contracts" },
  { name: "Independent Contractor Agreement", href: "/templates/contracts/independent-contractor-agreement", category: "contracts" },
  { name: "Freelance Agreement Contract", href: "/templates/contracts/freelance-agreement", category: "contracts" },
  { name: "Conditional Lien Waiver Form", href: "/templates/contracts/conditional-lien-waiver", category: "contracts" },
  { name: "Unconditional Lien Waiver Form", href: "/templates/contracts/unconditional-lien-waiver", category: "contracts" },
  { name: "Final Unconditional Lien Waiver", href: "/templates/contracts/subcontractor-lien-waiver-final", category: "contracts" },
  { name: "Straight Bill of Lading (BOL)", href: "/templates/contracts/bill-of-lading-template", category: "contracts" },
  { name: "Bill of Sale Template", href: "/templates/contracts/bill-of-sale-template", category: "contracts" },
  { name: "Vehicle Bill of Sale", href: "/templates/contracts/vehicle-bill-of-sale", category: "contracts" },
  { name: "Promissory Note Template", href: "/templates/contracts/promissory-note-template", category: "contracts" },
  { name: "Rental Agreement Lease", href: "/templates/contracts/rental-agreement", category: "contracts" },
  { name: "Employment Contract Template", href: "/templates/contracts/employment-contract", category: "contracts" },
  { name: "Partnership Agreement", href: "/templates/contracts/partnership-agreement", category: "contracts" },
  { name: "Consulting Agreement", href: "/templates/contracts/consulting-agreement", category: "contracts" },
  { name: "Subcontractor Agreement", href: "/templates/contracts/subcontractor-agreement", category: "contracts" },
  { name: "Warranty Certificate Template", href: "/templates/contracts/warranty-certificate-template", category: "contracts" },
  { name: "Board Resolution Template", href: "/templates/contracts/board-resolution-template", category: "contracts" },
  { name: "Co-Founder Agreement", href: "/templates/contracts/cofounder-agreement", category: "contracts" },
  { name: "Retainer Agreement Contract", href: "/templates/contracts/retainer-agreement", category: "contracts" },
];

const COMMON_PROPOSAL_TEMPLATES = [
  { name: "Event Proposal Template", href: "/templates/proposals/event-proposal", category: "proposals" },
  { name: "AI Consulting SOW Template", href: "/templates/proposals/ai-consulting-statement-of-work", category: "proposals" },
  { name: "Business Proposal Template", href: "/templates/proposals/business-proposal", category: "proposals" },
  { name: "Project Proposal Template", href: "/templates/proposals/project-proposal", category: "proposals" },
  { name: "Project Change Request (CR)", href: "/templates/proposals/change-request-form", category: "proposals" },
  { name: "Construction Change Order", href: "/templates/proposals/construction-change-order", category: "proposals" },
  { name: "Subcontractor Scope of Work", href: "/templates/proposals/subcontractor-scope-of-work", category: "proposals" },
  { name: "Software Development Proposal", href: "/templates/proposals/software-development-proposal", category: "proposals" },
  { name: "Digital Marketing Proposal", href: "/templates/proposals/digital-marketing-proposal", category: "proposals" },
  { name: "SEO Services Proposal", href: "/templates/proposals/seo-services-proposal", category: "proposals" },
  { name: "Web Design Proposal", href: "/templates/proposals/web-design-proposal", category: "proposals" },
  { name: "Consulting Proposal", href: "/templates/proposals/consulting-proposal", category: "proposals" },
  { name: "Catering Proposal Template", href: "/templates/proposals/catering-proposal", category: "proposals" },
  { name: "Construction Bid Proposal", href: "/templates/proposals/construction-bid-proposal", category: "proposals" },
  { name: "One-Page Executive Proposal", href: "/templates/proposals/proposal-one-page", category: "proposals" },
  { name: "Marketing Proposal Template", href: "/templates/proposals/marketing-proposal", category: "proposals" },
  { name: "Branding Proposal Template", href: "/templates/proposals/branding-proposal", category: "proposals" },
  { name: "Grant Proposal Template", href: "/templates/proposals/grant-proposal", category: "proposals" },
  { name: "Sponsorship Proposal", href: "/templates/proposals/sponsorship-proposal", category: "proposals" },
  { name: "IT Project Proposal", href: "/templates/proposals/it-project-proposal", category: "proposals" },
];

// Helper to create a comprehensive 15-section Landing Page entry
function createLandingEntry(
  slug: string,
  h1: string,
  primaryKeyword: string,
  secondaryKeywords: string[],
  metaTitle: string,
  metaDescription: string,
  toolSlug: string,
  categorySlug: string,
  type: "resume" | "invoice" | "proposal" | "contract" | "letter" | "writing"
): LandingPageData {
  const isInvoice = type === "invoice";
  const isProposal = type === "proposal";
  const isContract = type === "contract";

  const templates = isInvoice
    ? COMMON_INVOICE_TEMPLATES
    : isContract
    ? COMMON_CONTRACT_TEMPLATES
    : isProposal
    ? COMMON_PROPOSAL_TEMPLATES
    : COMMON_RESUME_TEMPLATES;

  const isResume = type === "resume" || type === "letter";
  const sampleExamples = isInvoice
    ? [
        { title: "Sample Itemized Invoice Output", content: `Itemized Parts & Labor: Tankless Water Heater Assembly ($920.00) + Master Plumbing Installation ($305.00). Subtotal $1,225.00 + 8% Tax ($98.00) = $1,323.00 Due Net 15.` },
        { title: "Custom Prompt Result", content: `Input: "Biweekly hourly consulting bill for 40 hours at $95/hr with 8% tax." Output: Clean tabular invoice with hours log, subtotal $3,800.00, tax $304.00, and ACH payment instructions.` },
      ]
    : isContract
    ? [
        { title: "Sample Commercial Clause Output", content: `Intellectual Property & Payment Term: Contractor assigns ownership of final deliverables upon receipt of cleared final payment; invoices payable Net 15 under mutually executed Statement of Work.` },
        { title: "Custom Prompt Result", content: `Input: "Mutual NDA for SaaS software product demo and API review." Output: Concise confidentiality clause with 3-year survival, standard public-domain carve-outs, and dual signature blocks.` },
      ]
    : isProposal
    ? [
        { title: "Sample Executive Proposal Scope", content: `Objective & Milestones: Deliver Phase 1 Discovery, UX Wireframes, and Sprint Implementation over 6 weeks with fixed milestone billing (40% kickoff, 30% staging, 30% launch) and explicit change-control terms.` },
        { title: "Custom Prompt Result", content: `Input: "Corporate conference event proposal for 250 guests covering staging, catering, and run-of-show." Output: Structured KPI objectives, catering/AV budget breakdown, and client responsibility timeline.` },
      ]
    : [
        { title: "Sample High-Impact Output", content: `Professional ${h1} document structured for clean visual hierarchy and smooth HR software parsing.` },
        { title: "Custom Prompt Result", content: `Input: "Senior Engineer with 6 years experience in distributed systems." Output: "Led cross-functional team of 8 engineers delivering 99.99% uptime across core customer API workflows."` },
      ];

  return {
    slug,
    h1,
    primaryKeyword,
    secondaryKeywords,
    metaTitle,
    metaDescription,
    heroSubtitle: `Generate structured, ${isResume ? "recruiter-ready" : "client-ready"} ${primaryKeyword} documents online — zero watermarks and clean PDF or Word export.`,
    toolSlug,
    categorySlug,
    whatIsThis: `The ${h1} by Templix AI is a structured document creation workflow designed to build clean, business-ready files in minutes. Whether you are preparing a resume, agreement, proposal, or invoice, Templix AI pairs ready layouts with optional AI writing assistance.`,
    keyBenefits: [
      { title: isResume ? "ATS-Friendly Hierarchy" : "Structured Document Formatting", desc: isResume ? "Uses single-column headings and readable text designed for smooth ATS parsing." : "Keeps tables, totals, headings, and clauses cleanly organized for PDF and Word." , icon: "Sparkles" },
      { title: "Instant AI Generation", desc: "Turn simple text notes or bullet points into complete, polished professional documents.", icon: "Zap" },
      { title: "Zero Data Logging", desc: "Your data stays private. We do not store or sell your confidential input to train public models.", icon: "Lock" },
      { title: "Export to PDF & Word", desc: "Download print-ready PDF files or editable DOCX formats with a single click.", icon: "Download" },
    ],
    features: [
      { title: "Real-time Live Preview", desc: "See your document update instantly on-screen as you type or adjust AI prompts." },
      { title: "Customizable Color Schemes", desc: "Choose from modern dark mode, executive navy, or clean corporate styling." },
      { title: "Built-in Tax & Math Calculators", desc: "Automated subtotal, tax rate, and net due math verification eliminates calculation errors." },
      { title: "Multi-Language Output", desc: "Translate your generated document into over 100 languages with full grammatical accuracy." },
    ],
    howItWorks: [
      { step: 1, title: "Select Template or Enter Prompt", desc: "Pick a starting template layout or describe your objective in plain English." },
      { step: 2, title: "AI Content Generation", desc: "Our AI engine writes polished paragraphs, action verb bullet points, and itemized data." },
      { step: 3, title: "Review & Customize", desc: "Tweak fonts, colors, line spacing, and fields using our live visual document editor." },
      { step: 4, title: "Export & Share", desc: "Download high-resolution PDF or Word documents instantly without watermark fees." },
    ],
    whoCanUseIt: [
      { role: "Freelancers & Contractors", desc: "Bill clients effortlessly and maintain professional branding across all touchpoints." },
      { role: "Job Seekers & Professionals", desc: "Land more interviews by delivering ATS-tailored resumes and tailored cover letters." },
      { role: "Small Business Owners", desc: "Streamline operations with legal contracts, proposals, invoices, and payment receipts." },
      { role: "HR & Recruitment Teams", desc: "Generate compliant offer letters, termination notices, and job descriptions in minutes." },
    ],
    examples: sampleExamples,
    faqs: [
      { q: `What is the ${h1}?`, a: `The ${h1} is a free AI-powered online generator by Templix AI that automates professional document creation in under two minutes.` },
      { q: `Is the ${h1} completely free?`, a: `Yes. Templix AI provides free access to generate, edit, and export documents with zero hidden fees or required credit cards.` },
      { q: isResume ? "Will my resume be ATS-friendly?" : "Can I customize table rows and fields?", a: isResume ? "Yes. Templix AI resume structures use clean headings, standard fonts, and readable text designed for ATS compatibility." : "Yes. You can add or remove table rows, edit section text, and update totals inside the editor before exporting." },
      { q: `Can I download my file in Word or PDF format?`, a: `Yes! Preview free online, then sign in or launch an instant workspace to download a print-ready PDF or an editable DOCX file.` },
      { q: `Is my document data kept private?`, a: `Yes. Templix AI does not sell your confidential inputs to third parties or use private uploads to train public AI models.` },
      { q: `How does the AI generator work?`, a: `Our AI analyzes your prompt or inputs, selects optimal industry terminology, and builds a formatted document automatically.` },
      { q: `Can I edit the generated document manually?`, a: `Yes. You can edit text, adjust table columns, change colors, and reorder sections anytime in our live editor.` },
      { q: `Does this generator support multiple currencies and tax rates?`, a: `Yes. It supports multi-currency inputs ($, €, £, ₹, etc.) and custom GST/VAT tax percentage calculations.` },
    ],
    relatedTemplates: templates,
    relatedBlogs: COMMON_BLOGS,
    relatedUseCases: COMMON_USE_CASES,
    relatedComparisons: COMMON_COMPARISONS,
    relatedAiTools: COMMON_TOOLS,
  };
}

// ── The 30 Master SEO Landing Pages Data Map ─────────────────────────────────
export const MASTER_LANDING_PAGES: Record<string, LandingPageData> = {
  "ai-resume-builder": createLandingEntry(
    "ai-resume-builder",
    "AI Resume Builder",
    "AI resume builder",
    ["ATS resume builder", "free resume builder", "online resume maker", "CV builder"],
    "Free AI Resume Builder – ATS-Friendly Resume Maker",
    "Create professional ATS-friendly resumes in minutes using AI. Download in PDF or Word for free.",
    "ai-resume-builder",
    "resumes",
    "resume"
  ),
  "ats-resume-checker": createLandingEntry(
    "ats-resume-checker",
    "ATS Resume Checker",
    "ATS resume checker",
    ["resume analyzer", "resume score checker", "ATS scanner", "resume optimization"],
    "Free ATS Resume Checker – Improve Resume Score",
    "Analyze your resume, improve ATS compatibility, and increase interview chances with our free AI checker.",
    "ats-resume-checker",
    "resumes",
    "resume"
  ),
  "resume-templates": createLandingEntry(
    "resume-templates",
    "Resume Templates",
    "resume templates",
    ["free resume templates", "ATS resume templates", "professional resume", "CV templates"],
    "Free Resume Templates – ATS-Friendly Resume Formats",
    "Browse 80+ free ATS-friendly resume templates. Customize in our free builder and download in PDF or Word.",
    "ai-resume-builder",
    "resumes",
    "resume"
  ),
  "resume-examples": createLandingEntry(
    "resume-examples",
    "Resume Examples",
    "resume examples",
    ["resume samples", "CV examples", "resume format", "job resume"],
    "Resume Examples & Samples for Every Job Title",
    "Explore 100+ recruiter-approved resume examples for software engineers, nurses, managers, freshers, and more.",
    "ai-resume-builder",
    "resumes",
    "resume"
  ),
  "cv-builder": createLandingEntry(
    "cv-builder",
    "CV Builder",
    "CV builder",
    ["online CV maker", "professional CV", "AI CV builder", "CV templates"],
    "Free CV Builder – Create Academic & Job CVs Online",
    "Build a professional curriculum vitae (CV) with AI guidance. Download in PDF or Word for free.",
    "ai-resume-builder",
    "resumes",
    "resume"
  ),
  "ai-cover-letter-generator": createLandingEntry(
    "ai-cover-letter-generator",
    "AI Cover Letter Generator",
    "AI cover letter generator",
    ["cover letter builder", "job application letter", "professional cover letter"],
    "AI Cover Letter Generator – Job Letters",
    "Generate personalized, job-tailored cover letters instantly with AI. Match job descriptions cleanly and export watermark-free PDF or Word files.",
    "ai-cover-letter-generator",
    "letters",
    "letter"
  ),
  "cover-letter-templates": createLandingEntry(
    "cover-letter-templates",
    "Cover Letter Templates",
    "cover letter templates",
    ["free cover letter", "cover letter examples", "job cover letter"],
    "Free Cover Letter Templates (PDF & Word)",
    "Browse free cover letter templates matching top resume designs. Download in PDF or Word.",
    "ai-cover-letter-generator",
    "letters",
    "letter"
  ),
  "ai-invoice-generator": createLandingEntry(
    "ai-invoice-generator",
    "AI Invoice Generator",
    "invoice generator",
    ["invoice maker", "online invoice generator", "PDF invoice", "business invoice"],
    "Free AI Invoice Generator (PDF & Tax)",
    "Create GST-ready, itemized business invoices in seconds with AI. Add line items, automatic tax math, and payment terms, then export PDF or Word.",
    "ai-invoice-generator",
    "invoices",
    "invoice"
  ),
  "gst-invoice-generator": createLandingEntry(
    "gst-invoice-generator",
    "GST Invoice Generator",
    "GST invoice generator",
    ["GST bill generator", "tax invoice", "India GST invoice", "invoice software"],
    "Free GST Invoice Generator – Tax Ready Invoice Maker",
    "Create GST-compliant invoices with automatic tax breakdown (CGST, SGST, IGST). Export to PDF.",
    "ai-invoice-generator",
    "invoices",
    "invoice"
  ),
  "invoice-templates": createLandingEntry(
    "invoice-templates",
    "Invoice Templates",
    "invoice templates",
    ["free invoice templates", "Word invoice", "Excel invoice", "PDF invoice"],
    "Free Invoice Templates – Word, PDF & Tax",
    "Download 80+ free invoice templates for freelancers, contractors, small businesses, and agencies.",
    "ai-invoice-generator",
    "invoices",
    "invoice"
  ),
  "receipt-generator": createLandingEntry(
    "receipt-generator",
    "Receipt Generator",
    "receipt generator",
    ["payment receipt", "cash receipt", "receipt template", "online receipt maker"],
    "Free Receipt Generator – Create Payment Receipts",
    "Create itemized, printable payment receipts in seconds. Record customer payments, balances settled, and transaction dates with PDF or Word export.",
    "ai-receipt-generator",
    "invoices",
    "invoice"
  ),
  "quotation-generator": createLandingEntry(
    "quotation-generator",
    "Quotation Generator",
    "quotation generator",
    ["quote generator", "quotation template", "business quotation"],
    "Free Quotation Generator – Business Quotes",
    "Generate accurate price quotations and itemized bids for clients in minutes. Add line items, taxes, and expiry dates with clean PDF or Word downloads.",
    "ai-quotation-generator",
    "quotations",
    "invoice"
  ),
  "estimate-generator": createLandingEntry(
    "estimate-generator",
    "Estimate Generator",
    "estimate generator",
    ["estimate template", "project estimate", "cost estimation"],
    "Free Estimate Generator – Project Quotes",
    "Build itemized project cost estimates and contractor quotes for client approval online. Auto-calculate totals and export print-ready PDF or Word.",
    "ai-quotation-generator",
    "quotations",
    "invoice"
  ),
  "purchase-order-generator": createLandingEntry(
    "purchase-order-generator",
    "Purchase Order Generator",
    "purchase order generator",
    ["purchase order template", "PO generator", "procurement document"],
    "Purchase Order Generator – Free PO Maker",
    "Generate formal procurement purchase orders online with itemized SKU tables, vendor terms, shipping addresses, and print-ready PDF or Word export.",
    "purchase-order-generator",
    "invoices",
    "invoice"
  ),
  "business-proposal-generator": createLandingEntry(
    "business-proposal-generator",
    "Business Proposal Generator",
    "business proposal generator",
    ["proposal maker", "project proposal", "client proposal"],
    "AI Business Proposal Generator – Free Proposal Maker",
    "Generate business proposals, project proposals, and client proposals using AI.",
    "ai-proposal-generator",
    "proposals",
    "proposal"
  ),
  "proposal-templates": createLandingEntry(
    "proposal-templates",
    "Proposal Templates",
    "proposal templates",
    ["business proposal template", "project proposal template", "proposal examples"],
    "Free Proposal Templates – Download Project Proposals",
    "Browse 50+ free business proposal templates. Customize and export to PDF or Word.",
    "ai-proposal-generator",
    "proposals",
    "proposal"
  ),
  "ai-contract-generator": createLandingEntry(
    "ai-contract-generator",
    "AI Contract Generator",
    "contract generator",
    ["legal contract", "agreement generator", "business contract"],
    "AI Contract Generator – Create Legal Agreements",
    "Generate service agreements, freelance contracts, NDAs, and more with AI.",
    "ai-contract-generator",
    "contracts",
    "contract"
  ),
  "nda-generator": createLandingEntry(
    "nda-generator",
    "NDA Generator",
    "NDA generator",
    ["non disclosure agreement", "confidentiality agreement", "NDA template"],
    "Free NDA Generator – Mutual Confidentiality",
    "Draft mutual or one-way non-disclosure agreements (NDAs) in minutes. Customize confidentiality scope, exclusions, and term, then export PDF or Word.",
    "ai-nda-generator",
    "contracts",
    "contract"
  ),
  "service-agreement-generator": createLandingEntry(
    "service-agreement-generator",
    "Service Agreement Generator",
    "service agreement generator",
    ["service contract", "legal agreement", "client agreement"],
    "Service Agreement Generator – Contracts",
    "Draft clear service agreements and freelance client contracts online. Include deliverables, milestone payments, IP clauses, and PDF or Word export.",
    "ai-contract-generator",
    "contracts",
    "contract"
  ),
  "rental-agreement-generator": createLandingEntry(
    "rental-agreement-generator",
    "Rental Agreement Generator",
    "rental agreement generator",
    ["lease agreement", "rent agreement", "property agreement"],
    "Rental Agreement Generator – Free Leases",
    "Create clear residential or commercial lease and rental agreements online. Customize monthly rent, security deposit, and terms with clean PDF export.",
    "ai-contract-generator",
    "contracts",
    "contract"
  ),
  "offer-letter-generator": createLandingEntry(
    "offer-letter-generator",
    "Offer Letter Generator",
    "offer letter generator",
    ["employment offer", "HR templates", "employee offer letter"],
    "Free Job Offer Letter Generator – Formal HR Letters",
    "Generate professional employment offer letters with salary and start date details.",
    "ai-letter-generator",
    "letters",
    "letter"
  ),
  "experience-letter-generator": createLandingEntry(
    "experience-letter-generator",
    "Experience Letter Generator",
    "experience letter generator",
    ["experience certificate", "work experience letter", "HR documents"],
    "Free Experience Letter Generator – Work Certificates",
    "Generate official employee work experience certificates and service letters with AI. Include role tenure, dates, and duties with clean PDF/Word export.",
    "ai-letter-generator",
    "letters",
    "letter"
  ),
  "salary-slip-generator": createLandingEntry(
    "salary-slip-generator",
    "Salary Slip Generator",
    "salary slip generator",
    ["payslip generator", "payroll slip", "salary statement"],
    "Free Salary Slip Generator – Online Payslip Creator",
    "Build monthly employee salary slips with earnings and deduction breakdowns.",
    "ai-invoice-generator",
    "invoices",
    "invoice"
  ),
  "internship-certificate-generator": createLandingEntry(
    "internship-certificate-generator",
    "Internship Certificate Generator",
    "internship certificate generator",
    ["internship certificate", "completion certificate", "intern certificate"],
    "Internship Certificate Generator – Free HR",
    "Draft formal internship completion certificates and letters for students.",
    "ai-letter-generator",
    "letters",
    "letter"
  ),
  "ai-letter-generator": createLandingEntry(
    "ai-letter-generator",
    "AI Letter Generator",
    "AI letter generator",
    ["formal letter generator", "business letter", "application letter"],
    "AI Letter Generator – Create Professional Letters",
    "Generate business letters, formal letters, and official letters using AI.",
    "ai-letter-generator",
    "letters",
    "letter"
  ),
  "ai-email-writer": createLandingEntry(
    "ai-email-writer",
    "AI Email Writer",
    "AI email writer",
    ["email generator", "business email writer", "professional email"],
    "AI Email Writer – Generate Professional Emails",
    "Write business emails, follow-ups, sales emails, and customer emails instantly.",
    "ai-email-writer",
    "letters",
    "writing"
  ),
  "ai-writer": createLandingEntry(
    "ai-writer",
    "AI Writer",
    "AI writer",
    ["AI writing assistant", "content generator", "AI text writer"],
    "Free AI Writer – Business Content Assistant",
    "Write clear articles, business copy, executive summaries, and structured reports faster with AI. Choose your tone and length in the browser editor.",
    "ai-paragraph-generator",
    "reports",
    "writing"
  ),
  "ai-blog-generator": createLandingEntry(
    "ai-blog-generator",
    "AI Blog Generator",
    "AI blog generator",
    ["AI article writer", "blog writer", "SEO content generator"],
    "AI Blog Generator – Write SEO Blog Posts Fast",
    "Generate structured, SEO-friendly blog posts in minutes. Build outlines, readable headings, and concise takeaways with custom tone controls.",
    "ai-blog-generator",
    "reports",
    "writing"
  ),
  "ai-paragraph-generator": createLandingEntry(
    "ai-paragraph-generator",
    "AI Paragraph Generator",
    "AI paragraph generator",
    ["paragraph writer", "AI text generator", "content writer"],
    "AI Paragraph Generator – Create High-Quality Content",
    "Generate crisp, engaging paragraphs for websites, articles, proposals, and essays with AI. Customize length and writing tone directly online.",
    "ai-paragraph-generator",
    "reports",
    "writing"
  ),
  "ai-content-generator": createLandingEntry(
    "ai-content-generator",
    "AI Content Generator",
    "AI content generator",
    ["AI content writer", "AI copywriter", "marketing content generator"],
    "Free AI Content Generator – Copy & Marketing Writer",
    "Generate engaging content for websites, blogs, ads, and social media with AI.",
    "ai-paragraph-generator",
    "reports",
    "writing"
  ),
};

export const ALL_MASTER_LANDING_SLUGS = Object.keys(MASTER_LANDING_PAGES);

export function getLandingPageData(slug: string): LandingPageData | undefined {
  return MASTER_LANDING_PAGES[slug];
}
