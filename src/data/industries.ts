/**
 * Industry Landing Pages Data
 *
 * Implements Point 2 & Point 3:
 * Dedicated industry verticals targeting high-intent commercial queries:
 * /industries/construction, /industries/real-estate, /industries/healthcare, etc.
 */

export interface IndustryData {
  slug: string;
  name: string;
  headline: string;
  description: string;
  iconName: string;
  metaTitle: string;
  metaDescription: string;
  featuredCategories: string[];
  recommendedTemplates: { title: string; slug: string; category: string }[];
  faqs: { question: string; answer: string }[];
}

export const INDUSTRIES_DATA: IndustryData[] = [
  {
    slug: "construction",
    name: "Construction & Contractors",
    headline: "Professional Construction Invoices, Contracts, and Estimates",
    description: "Purpose-built document templates for general contractors, builders, electricians, plumbers, and trade professionals. Manage project milestones, bids, and change orders effortlessly.",
    iconName: "HardHat",
    metaTitle: "Construction Invoices, Contracts & Bids",
    metaDescription: "Free printable & editable construction invoices, contractor agreements, progress billing, and bid templates in PDF & Word on Templix AI.",
    featuredCategories: ["invoices", "contracts", "proposals", "quotations"],
    recommendedTemplates: [
      { title: "Plumbing Service Invoice", slug: "invoice-plumbing", category: "invoices" },
      { title: "Plumbing Work Order Template", slug: "plumbing-work-order", category: "invoices" },
      { title: "Electrical Work Order Template", slug: "electrical-work-order", category: "invoices" },
      { title: "Progress Billing Invoice Template", slug: "progress-billing-invoice", category: "invoices" },
      { title: "Home Remodeling Contract Template", slug: "home-remodeling-contract", category: "contracts" },
      { title: "Contractor Estimate Template", slug: "contractor-estimate-template", category: "quotations" },
      { title: "Contractor Invoice Template", slug: "invoice-contractor", category: "invoices" },
      { title: "Construction Change Order", slug: "construction-change-order", category: "proposals" },
      { title: "Subcontractor Scope of Work (SOW)", slug: "subcontractor-scope-of-work", category: "proposals" },
      { title: "Conditional Lien Waiver Template", slug: "conditional-lien-waiver", category: "contracts" },
      { title: "Contractor Punch List Template", slug: "contractor-punch-list-template", category: "reports" },
      { title: "Certificate of Completion", slug: "certificate-of-completion", category: "reports" },
      { title: "Independent Contractor Agreement", slug: "independent-contractor-agreement", category: "contracts" },
      { title: "HVAC Service Invoice", slug: "invoice-hvac-service", category: "invoices" },
    ],
    faqs: [
      {
        question: "What should a construction invoice template include?",
        answer: "A standard construction invoice must include contractor license details, client info, itemized materials & labor breakdowns, milestone billing schedule, tax breakdown, and payment due terms.",
      },
      {
        question: "Can I customize contractor payment terms?",
        answer: "Yes, Templix AI allows you to specify progress billing, retainer fees, net-30 payment terms, and direct bank details.",
      },
      {
        question: "Are construction contract templates legally binding?",
        answer: "Our contractor agreements contain industry-standard clauses covering scope of work, warranty, liability limits, and dispute resolution.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate & Property",
    headline: "Real Estate Agreements, Rental Contracts, and Commission Invoices",
    description: "Streamline lease agreements, property management notices, agent commission invoices, and client proposals with legal clarity.",
    iconName: "Building2",
    metaTitle: "Real Estate Leases, Receipts & Invoices",
    metaDescription: "Download free real estate document templates: lease agreements, property management invoices, and broker proposals in PDF & Word format.",
    featuredCategories: ["contracts", "invoices", "proposals"],
    recommendedTemplates: [
      { title: "Rental Agreement Template", slug: "rental-agreement", category: "contracts" },
      { title: "Rental Invoice Template", slug: "invoice-rental", category: "invoices" },
      { title: "Security Deposit Receipt", slug: "security-deposit-receipt", category: "invoices" },
      { title: "Rent Receipt Template", slug: "rent-receipt", category: "invoices" },
      { title: "Lease Renewal Letter Template", slug: "lease-renewal-letter", category: "letters" },
      { title: "Late Rent Notice Letter", slug: "late-rent-notice-letter", category: "letters" },
      { title: "Cash & Payment Receipt Template", slug: "cash-payment-receipt", category: "invoices" },
      { title: "Bill of Sale Template", slug: "bill-of-sale-template", category: "contracts" },
    ],
    faqs: [
      {
        question: "What documents do real estate landlords need?",
        answer: "Landlords require residential lease agreements, rental receipt templates, property inspection checklists, and security deposit return notices.",
      },
      {
        question: "How do I create a rental invoice?",
        answer: "Use our preformatted rental invoice template to input property address, tenant name, monthly rent amount, utility fees, and due date.",
      },
    ],
  },
  {
    slug: "freelancers",
    name: "Freelancers & Solopreneurs",
    headline: "Freelance Invoices, Service Agreements, and Client Proposals",
    description: "Designed for web designers, software developers, copywriters, and creative consultants. Protect your work and get paid faster.",
    iconName: "Laptop",
    metaTitle: "Freelance Invoices, Contracts & Quotes",
    metaDescription: "All-in-one free templates for freelancers: hourly invoices, freelance service contracts, and winning project proposals.",
    featuredCategories: ["invoices", "contracts", "proposals", "resumes"],
    recommendedTemplates: [
      { title: "Freelancer Invoice Template", slug: "invoice-freelancer", category: "invoices" },
      { title: "Timesheet Invoice Template", slug: "invoice-timesheet", category: "invoices" },
      { title: "Statement of Account Template", slug: "statement-of-account", category: "invoices" },
      { title: "Freelance Agreement Contract", slug: "freelance-agreement", category: "contracts" },
      { title: "Cash & Payment Receipt Template", slug: "cash-payment-receipt", category: "invoices" },
      { title: "Web Design Proposal", slug: "web-design-proposal", category: "proposals" },
      { title: "Warranty Certificate Template", slug: "warranty-certificate-template", category: "contracts" },
    ],
    faqs: [
      {
        question: "How should a freelancer bill their clients?",
        answer: "Freelancers should use a structured invoice with clear payment milestones, hourly rates or fixed fees, late fee terms, and instant payment links.",
      },
      {
        question: "Why do freelancers need written contracts?",
        answer: "A written freelance agreement establishes copyright transfer conditions, project scope boundaries, revision limits, and payment protection.",
      },
    ],
  },
  {
    slug: "technology-it",
    name: "Technology & Software",
    headline: "Software Development Agreements, SLA Contracts, and Tech Resumes",
    description: "Comprehensive documentation for software engineers, SaaS companies, IT consultancies, and cybersecurity specialists.",
    iconName: "Code",
    metaTitle: "Software SOWs, SLAs & Tech Resumes",
    metaDescription: "Free technical proposal templates, software engineering resumes, SLA contracts, and NDAs in PDF & DOCX.",
    featuredCategories: ["proposals", "contracts", "resumes", "invoices"],
    recommendedTemplates: [
      { title: "Software Development Proposal", slug: "software-development-proposal", category: "proposals" },
      { title: "Service Level Agreement (SLA)", slug: "service-level-agreement", category: "contracts" },
      { title: "Statement of Work (SOW) Template", slug: "statement-of-work-template", category: "contracts" },
      { title: "NDA Non-Disclosure Agreement", slug: "nda-template", category: "contracts" },
      { title: "Software Engineer Resume", slug: "resume-software-engineer", category: "resumes" },
      { title: "Web Developer Invoice", slug: "invoice-web-developer", category: "invoices" },
    ],
    faqs: [
      {
        question: "What is an NDA template used for in software development?",
        answer: "A Non-Disclosure Agreement (NDA) protects proprietary code, system architecture, client trade secrets, and pending patent materials during development discussions.",
      },
      {
        question: "What is the best resume format for software engineers?",
        answer: "An ATS-compliant single-page format emphasizing technical stack, measurable system impact, and Git project links.",
      },
    ],
  },
  {
    slug: "consulting",
    name: "Consulting & Professional Services",
    headline: "Consulting Invoices, Retainer Agreements, and Executive Proposals",
    description: "High-caliber documentation for management consultants, financial advisors, legal professionals, and business strategists.",
    iconName: "Briefcase",
    metaTitle: "Consulting Retainers, Bills & Proposals",
    metaDescription: "Professional consulting agreement templates, SOWs, hourly retainer invoices, and strategy proposals in PDF and Word.",
    featuredCategories: ["invoices", "contracts", "proposals", "reports"],
    recommendedTemplates: [
      { title: "Consulting Invoice Template", slug: "invoice-consulting", category: "invoices" },
      { title: "Consulting Agreement Contract", slug: "consulting-agreement", category: "contracts" },
      { title: "Statement of Work (SOW) Template", slug: "statement-of-work-template", category: "contracts" },
      { title: "Consulting Proposal", slug: "consulting-proposal", category: "proposals" },
      { title: "Board Resolution Template", slug: "board-resolution-template", category: "contracts" },
      { title: "Certificate of Completion", slug: "certificate-of-completion", category: "reports" },
      { title: "Performance Improvement Plan (PIP)", slug: "performance-improvement-plan", category: "reports" },
    ],
    faqs: [
      {
        question: "How do consulting retainer agreements work?",
        answer: "A retainer agreement secures a predetermined number of advisory hours per month for a fixed fee, ensuring dedicated priority support.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Healthcare & Medical Services",
    headline: "Medical Service Invoices, Staffing Resumes, and Care Agreements",
    description: "Accurate, structured document templates for healthcare providers, nursing staff, private clinics, and medical consultants.",
    iconName: "HeartPulse",
    metaTitle: "Healthcare & Medical Document Templates | Templix AI",
    metaDescription: "Free healthcare templates: medical service billing invoices, registered nurse CVs, and care agreement templates in PDF & Word.",
    featuredCategories: ["invoices", "resumes", "contracts"],
    recommendedTemplates: [
      { title: "Registered Nurse Resume", slug: "resume-registered-nurse", category: "resumes" },
      { title: "Service Agreement", slug: "service-agreement", category: "contracts" },
      { title: "Business Proposal", slug: "business-proposal", category: "proposals" },
    ],
    faqs: [
      {
        question: "What should medical resumes emphasize?",
        answer: "Healthcare CVs should clearly list active state licenses, clinical certifications (BLS/ACLS), unit specialties, and patient care achievements.",
      },
    ],
  },
  {
    slug: "home-services-trades",
    name: "Home Services & Field Trades",
    headline: "Plumbing, HVAC, Electrical, Roofing & Landscaping Templates",
    description: "Ready-to-use field work orders, contractor estimates, time-and-materials invoices, and recurring service contracts built for plumbers, electricians, HVAC techs, painters, and mechanics.",
    iconName: "Wrench",
    metaTitle: "Home Services Work Orders, Estimates & Bills",
    metaDescription: "Download plumbing invoices, HVAC & electrical work orders, T&M bills, and contractor estimates formatted for PDF & Word export.",
    featuredCategories: ["invoices", "quotations", "contracts"],
    recommendedTemplates: [
      { title: "Plumbing Service Invoice", slug: "invoice-plumbing", category: "invoices" },
      { title: "Time and Materials Invoice", slug: "time-and-materials-invoice", category: "invoices" },
      { title: "Contractor Estimate Template", slug: "contractor-estimate-template", category: "quotations" },
      { title: "Plumbing Work Order Template", slug: "plumbing-work-order", category: "invoices" },
      { title: "Electrical Work Order Template", slug: "electrical-work-order", category: "invoices" },
      { title: "HVAC Service Work Order", slug: "hvac-work-order", category: "invoices" },
      { title: "Roofing Work Order Template", slug: "roofing-work-order", category: "invoices" },
      { title: "Painting Work Order Template", slug: "painting-work-order", category: "invoices" },
      { title: "Landscaping Work Order Template", slug: "landscaping-work-order", category: "invoices" },
      { title: "Auto Repair Work Order Template", slug: "auto-repair-work-order", category: "invoices" },
    ],
    faqs: [
      {
        question: "What is the difference between a field work order and an invoice?",
        answer: "A work order records customer dispatch details, diagnostic findings, and written repair authorization before work is performed, while an invoice bills the completed labor, parts, and sales tax afterward.",
      },
      {
        question: "Should trades split labor hours from materials on bills?",
        answer: "Yes. Showing technician labor hours separately from installed parts reduces customer disputes and complies with state retail sales tax rules on physical components.",
      },
    ],
  },
  {
    slug: "hospitality-events",
    name: "Events, Catering & Hospitality",
    headline: "Event Proposals, Catering Invoices, Quotes & Vendor Contracts",
    description: "End-to-end event planner and catering templates covering event proposals, itemized menu catering invoices with deposit tracking, banquet quotes, and photography contracts.",
    iconName: "Utensils",
    metaTitle: "Event & Catering Proposals, Quotes & Invoices",
    metaDescription: "Create event proposals, catering invoices with deposits, menu quotations, and wedding vendor contracts cleanly in PDF or Word.",
    featuredCategories: ["proposals", "invoices", "quotations", "contracts"],
    recommendedTemplates: [
      { title: "Event Proposal Template", slug: "event-proposal", category: "proposals" },
      { title: "Catering Invoice Template", slug: "invoice-catering", category: "invoices" },
      { title: "Catering Services Contract", slug: "catering-contract", category: "contracts" },
      { title: "Catering Quotation Template", slug: "catering-quotation", category: "quotations" },
      { title: "Wedding Photography Contract", slug: "wedding-photography-contract", category: "contracts" },
      { title: "Event Planning Agreement", slug: "event-planning-contract", category: "contracts" },
      { title: "Event Planning Business Plan", slug: "event-planning-business-plan", category: "business-plans" },
    ],
    faqs: [
      {
        question: "How should catering invoices track event deposits and gratuity?",
        answer: "Itemize guest food, beverage, and staffing charges first, add applicable service gratuities and taxes cleanly to calculate the full event total, then deduct any retainer deposit received to show the exact balance due.",
      },
      {
        question: "When should event vendors lock guest headcounts?",
        answer: "Include a final guaranteed headcount cut-off (typically 7 to 14 business days before event load-in) in both the catering quotation and signed event contract.",
      },
    ],
  },
  {
    slug: "ecommerce-retail",
    name: "E-Commerce, Retail & Logistics",
    headline: "Shipping Invoices, Bills of Lading, Packing Slips & Export Docs",
    description: "Streamline online store order fulfillment, wholesale proforma quotes, customs export invoices, freight bills of lading, and delivery challans.",
    iconName: "ShoppingBag",
    metaTitle: "E-Commerce & Shipping Invoices, BOL & Slips",
    metaDescription: "Free e-commerce invoices, straight bills of lading, commercial export invoices, packing slips, and proforma quotes in PDF & Word.",
    featuredCategories: ["invoices", "contracts", "business-plans"],
    recommendedTemplates: [
      { title: "E-Commerce Store Invoice", slug: "invoice-ecommerce", category: "invoices" },
      { title: "Commercial Export Invoice", slug: "invoice-commercial-export", category: "invoices" },
      { title: "Commercial Shipping Invoice", slug: "invoice-commercial-shipping", category: "invoices" },
      { title: "Straight Bill of Lading (BOL)", slug: "bill-of-lading-template", category: "contracts" },
      { title: "Warehouse Packing Slip Template", slug: "packing-slip-template", category: "invoices" },
      { title: "Proforma Invoice Template", slug: "invoice-proforma", category: "invoices" },
      { title: "Delivery Challan Format", slug: "delivery-challan", category: "invoices" },
      { title: "E-Commerce Business Plan", slug: "ecommerce-business-plan", category: "business-plans" },
    ],
    faqs: [
      {
        question: "What is the difference between a proforma invoice and a commercial export invoice?",
        answer: "A proforma invoice is a preliminary quotation sent before shipment for buyer PO or letter-of-credit approval, whereas a commercial invoice accompanies shipped freight with HS codes, Incoterms, and declared customs value.",
      },
      {
        question: "Does a packing slip include item pricing?",
        answer: "Typically packing slips list SKU numbers, carton quantities, weights, and order IDs without displaying unit prices, making them ideal for warehouse fulfillment and third-party dropshipping.",
      },
    ],
  },
  {
    slug: "legal-accounting",
    name: "Legal, Tax & Accounting Firms",
    headline: "LLC Agreements, Legal Retainer Invoices, GST Tax Bills & Letters",
    description: "Structured commercial governance contracts, LLC operating agreements, bookkeeper and CPA invoices, GST tax bills, and formal payment demand letters.",
    iconName: "Scale",
    metaTitle: "Legal & Accounting Contracts, Invoices & GST",
    metaDescription: "Access LLC operating agreements, accounting & legal services invoices, GST billing formats, NDAs, and board resolutions free.",
    featuredCategories: ["contracts", "invoices", "letters"],
    recommendedTemplates: [
      { title: "LLC Operating Agreement", slug: "llc-operating-agreement", category: "contracts" },
      { title: "Accounting Services Invoice", slug: "invoice-accounting-services", category: "invoices" },
      { title: "Bookkeeper Monthly Invoice", slug: "invoice-bookkeeper", category: "invoices" },
      { title: "Legal Services Invoice", slug: "invoice-legal-services", category: "invoices" },
      { title: "GST Tax Invoice Format", slug: "invoice-gst", category: "invoices" },
      { title: "Board Resolution Template", slug: "board-resolution-template", category: "contracts" },
      { title: "Final Payment Demand Letter", slug: "demand-letter-payment", category: "letters" },
      { title: "Mutual NDA Agreement", slug: "nda-template", category: "contracts" },
    ],
    faqs: [
      {
        question: "How do legal and accounting retainers appear on invoices?",
        answer: "Itemize total billable hours and advisory tasks first, then deduct previously held trust or retainer credits to display the net remaining client balance due.",
      },
      {
        question: "Do newly formed multi-member LLCs need an operating agreement?",
        answer: "Yes. Banks require a signed LLC Operating Agreement before opening business checking accounts, and it prevents state default statutes from overriding your profit split or voting rules.",
      },
    ],
  },
  {
    slug: "marketing-creative-agencies",
    name: "Marketing, Design & Creative Agencies",
    headline: "SEO Proposals, Agency Retainer Invoices, Brand SOWs & Reports",
    description: "Close retainers and run smooth campaigns using SEO proposals, social media pitches, agency invoices, SLA contracts, and monthly client performance reports.",
    iconName: "Megaphone",
    metaTitle: "Agency Proposals, SEO Reports & Billing Docs",
    metaDescription: "Free agency proposals, social media pitches, SEO reports, branding SOWs, and marketing retainer invoices in PDF & Word.",
    featuredCategories: ["proposals", "invoices", "reports", "contracts"],
    recommendedTemplates: [
      { title: "SEO Services Proposal", slug: "seo-proposal", category: "proposals" },
      { title: "Monthly SEO Performance Report", slug: "seo-report", category: "reports" },
      { title: "Digital Marketing Proposal", slug: "digital-marketing-proposal", category: "proposals" },
      { title: "Social Media Management Proposal", slug: "social-media-proposal", category: "proposals" },
      { title: "Brand Identity Proposal", slug: "branding-proposal", category: "proposals" },
      { title: "Web Design Project Proposal", slug: "web-design-proposal", category: "proposals" },
      { title: "Marketing Agency Invoice", slug: "invoice-marketing-agency", category: "invoices" },
      { title: "Agency Service Level Agreement", slug: "service-level-agreement", category: "contracts" },
    ],
    faqs: [
      {
        question: "What metrics belong inside monthly agency SEO or marketing reports?",
        answer: "Lead with equal-period comparisons (organic clicks, impressions, qualified conversions, and campaign spend ROI), summarize technical work shipped, and close with prioritized next-month deliverables.",
      },
      {
        question: "How do creative agencies protect against unlimited revisions?",
        answer: "Attach a written Statement of Work specifying two rounds of consolidated client feedback per milestone plus an hourly rate for out-of-scope additions.",
      },
    ],
  },
  {
    slug: "education-coaching",
    name: "Education, Tutoring & Training",
    headline: "Academic Letters, Tutoring Agreements, Grant Proposals & CVs",
    description: "Clean templates for schools, private tutors, students, and EdTech programs including teacher resumes, internship certificates, bonafide letters, and grant proposals.",
    iconName: "GraduationCap",
    metaTitle: "Education & Tutoring Forms, Letters & CVs",
    metaDescription: "Browse teacher resumes, tutoring agreements, internship certificates, bonafide certificates, recommendation letters & grant proposals.",
    featuredCategories: ["letters", "resumes", "contracts", "proposals"],
    recommendedTemplates: [
      { title: "Teacher & Educator Resume", slug: "resume-teacher", category: "resumes" },
      { title: "Private Tutoring Agreement", slug: "tutoring-agreement", category: "contracts" },
      { title: "Internship Cover Letter", slug: "internship-cover-letter", category: "letters" },
      { title: "Internship Completion Certificate", slug: "internship-completion-certificate", category: "letters" },
      { title: "Bonafide Student Certificate", slug: "bonafide-certificate", category: "letters" },
      { title: "Recommendation Letter Template", slug: "recommendation-letter", category: "letters" },
      { title: "Academic Grant Proposal", slug: "grant-proposal", category: "proposals" },
    ],
    faqs: [
      {
        question: "What details are required on a student bonafide or internship certificate?",
        answer: "Include full legal student name, enrollment or intern ID, department, exact program start and end dates, project summary or academic year, and authorized registrar or supervisor signature.",
      },
      {
        question: "Should independent tutors collect deposits or cancellation windows?",
        answer: "Yes. Include a 24-hour rescheduling policy and prepaid package expiration date cleanly inside your Tutoring Agreement.",
      },
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryData | undefined {
  const norm = slug.toLowerCase().trim();
  return INDUSTRIES_DATA.find((ind) => ind.slug === norm);
}
