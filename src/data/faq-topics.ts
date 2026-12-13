/**
 * Dedicated FAQ Topic Pages — data source
 *
 * Each FAQTopic powers a standalone SEO page at /en/faq/[topic].
 * Pages are indexed, have FAQPage + BreadcrumbList JSON-LD, and
 * internally link to the primary template and related blog posts.
 *
 * Data is authored here (static), not fetched from DB, so the page
 * renders at edge with zero latency and works when DB is offline.
 */

export interface FAQTopicLink {
  text: string;
  href: string;
}

export interface FAQTopicItem {
  question: string;
  answer: string;
}

export interface FAQTopic {
  slug: string;
  metaTitle: string;           // ≤60 chars total with " | Templix AI"
  metaDescription: string;     // 140–155 chars
  h1: string;
  intro: string;               // 1–2 sentence intro above the Q&A list
  questions: FAQTopicItem[];
  internalLinks: FAQTopicLink[];
  relatedFaqs?: string[];      // slugs of related FAQ topics for cross-linking
}

// ── Individual topic definitions ─────────────────────────────────────────────

const faqTopics: FAQTopic[] = [
  // ── 1 ────────────────────────────────────────────────────────────────────────
  {
    slug: "invoice-faqs",
    metaTitle: "Invoice FAQ: 15 Most Common Questions Answered",
    metaDescription:
      "Answers to the 15 most asked invoice questions — what to include, how to number invoices, payment terms, and when to send one. Free invoice templates included.",
    h1: "Invoice FAQ: 15 Most Common Questions Answered",
    intro:
      "Whether you're sending your first invoice or troubleshooting a late payment, these answers cover the most common invoice questions — plain and practical.",
    questions: [
      {
        question: "What is an invoice?",
        answer:
          "An invoice is a commercial document sent by a seller to a buyer that requests payment for goods or services. It itemizes what was delivered, the agreed price, applicable taxes, and the payment due date.",
      },
      {
        question: "What must an invoice include to be legally valid?",
        answer:
          "In most countries a valid invoice must include: seller's name and address, buyer's name, a unique invoice number, the invoice date, an itemized list of goods or services with prices, any applicable taxes (VAT/GST), the total amount due, and payment terms or due date.",
      },
      {
        question: "What is an invoice number and how should I format it?",
        answer:
          "An invoice number is a unique identifier that lets you and your client track a specific invoice. Common formats include INV-001, 2026-001, or CLIENT-001. Never reuse a number — sequential numbering is the simplest and most reliable approach.",
      },
      {
        question: "What is the difference between an invoice and a receipt?",
        answer:
          "An invoice is a payment request issued before payment is received. A receipt is proof of payment issued after the payment is made. You issue an invoice; you give a receipt.",
      },
      {
        question: "What payment terms should I use on an invoice?",
        answer:
          "Net 7, Net 14, and Net 30 are the most common — they mean payment is due 7, 14, or 30 days after the invoice date. Freelancers typically use Net 7 or Net 14. Larger businesses often use Net 30 or Net 60. State your terms clearly on every invoice.",
      },
      {
        question: "Can I send an invoice by email?",
        answer:
          "Yes. Email is the standard delivery method for invoices. Attach the invoice as a PDF, briefly summarize it in the email body (invoice number, amount, due date), and keep a sent copy for your records.",
      },
      {
        question: "How do I follow up on an unpaid invoice?",
        answer:
          "Send a polite reminder at 7 days past due, a firmer reminder at 14 days, and a final notice at 30 days. If you included a late payment fee clause in your agreement, reference it. Always keep a record of all communications.",
      },
      {
        question: "Do I need to include my tax number on an invoice?",
        answer:
          "Yes, if you are VAT or GST registered. Include your registration number on all taxable invoices. If you are below the registration threshold, you do not need to charge or show a tax number, but you also cannot charge VAT/GST.",
      },
      {
        question: "What is a proforma invoice?",
        answer:
          "A proforma invoice is a preliminary invoice sent before goods are delivered or services performed. It is used to get buyer approval, arrange import/export documentation, or request a deposit. It is not a payment demand.",
      },
      {
        question: "What is a credit note (credit memo)?",
        answer:
          "A credit note is a document issued to correct or cancel a previous invoice, or to issue a partial or full refund. It reduces the amount the buyer owes and should reference the original invoice number.",
      },
      {
        question: "How do I make an invoice for free?",
        answer:
          "Use Templix AI: select an invoice template, fill in your company details and line items in the live preview, and sign in to edit the full document and download clean PDF or Word files with no watermark.",
      },
      {
        question: "Can I invoice a client without registering a company?",
        answer:
          "Yes. Sole traders and freelancers can invoice under their own name. Include your full name, address, and bank details. Check local regulations for any income reporting thresholds.",
      },
      {
        question: "Is a digital or electronic invoice legally valid?",
        answer:
          "Yes, in most countries. Digital invoices carry the same legal weight as paper invoices. Many countries (including the EU) are moving toward mandatory e-invoicing for B2B transactions.",
      },
      {
        question: "How long should I keep copies of invoices?",
        answer:
          "Most tax authorities require businesses to keep invoices for 5–7 years. In India it is 6 years, in the UK it is 6 years, in the US it is 3–7 years depending on the type of tax. Always check your local requirements.",
      },
      {
        question: "What is the difference between an invoice and a purchase order?",
        answer:
          "A purchase order (PO) is issued by the buyer before a purchase to authorize the transaction. An invoice is issued by the seller after delivery to request payment. The PO precedes the invoice; the invoice references the PO number.",
      },
    ],
    internalLinks: [
      { text: "Free Invoice Template", href: "/en/templates/invoices/invoice-freelancer" },
      { text: "GST Invoice FAQ", href: "/en/faq/gst-invoice-faqs" },
      { text: "Invoice vs Receipt", href: "/en/blog/invoice-vs-receipt" },
      { text: "Net 30 Payment Terms Explained", href: "/en/blog/net-30-payment-terms-explained" },
      { text: "Invoice Number Generator", href: "/en/tools/invoice-number-generator" },
    ],
    relatedFaqs: ["freelance-invoice-faqs", "gst-invoice-faqs", "invoice-payment-terms-faqs", "invoice-vs-receipt-faqs"],
  },

  // ── 2 ────────────────────────────────────────────────────────────────────────
  {
    slug: "resume-faqs",
    metaTitle: "Resume FAQ: 15 Questions Every Job Seeker Asks",
    metaDescription:
      "Answers to the 15 most common resume questions — format, length, ATS, skills section, gaps, and more. Free ATS-ready resume templates included.",
    h1: "Resume FAQ: 15 Questions Every Job Seeker Asks",
    intro:
      "From resume length to ATS keywords, here are direct answers to the questions candidates ask most — so you can submit with confidence.",
    questions: [
      {
        question: "How long should a resume be?",
        answer:
          "One page for 0–5 years of experience. Two pages for 6–10 years. Senior executives may use three pages, but only if every line adds value. Recruiters spend an average of 7 seconds on an initial scan — trim ruthlessly.",
      },
      {
        question: "What is an ATS and does my resume need to pass it?",
        answer:
          "An Applicant Tracking System (ATS) is software that filters resumes before a human reads them. Most medium and large companies use one. To pass: use standard headings (Work Experience, Education, Skills), include keywords from the job description, and avoid tables, columns, or text boxes that ATS parsers cannot read.",
      },
      {
        question: "Should I include a photo on my resume?",
        answer:
          "In the US, Canada, UK, and Australia: no — photos can introduce unconscious bias and are not expected. In Germany, Austria, Switzerland, France, and many Asian countries: yes, a professional headshot is standard.",
      },
      {
        question: "What is the best resume format?",
        answer:
          "Chronological (reverse-chronological) is best for most candidates — it lists experience newest-first and is preferred by recruiters and ATS. Functional format (skills-based) suits career changers. Combination suits senior professionals with both strong skills and history.",
      },
      {
        question: "What should I put in a resume summary?",
        answer:
          "A 2–3 sentence statement at the top that highlights: your title/role, years of experience, 2–3 top skills, and a key achievement or value you bring. Tailor it to each job. Never use 'I' or generic phrases like 'hard-working team player'.",
      },
      {
        question: "Should I include references on my resume?",
        answer:
          "No. 'References available upon request' wastes space. Employers know you have references. Prepare a separate reference sheet and provide it only when asked.",
      },
      {
        question: "How do I explain employment gaps on a resume?",
        answer:
          "Include a brief note if the gap is longer than 6 months: 'Career Break — freelance consulting (2024)' or 'Career Break — family care (2023–2024)'. Use a functional or combination format to lead with skills. Never lie or leave unexplained gaps.",
      },
      {
        question: "What skills should I put on my resume?",
        answer:
          "List skills that match the job description. Split into hard skills (specific tools, programming languages, certifications) and soft skills (leadership, communication). Only include skills you can demonstrate in an interview. Aim for 8–12 skills maximum.",
      },
      {
        question: "Should I use a template for my resume?",
        answer:
          "Yes — a well-structured template ensures consistent formatting and correct section hierarchy. Choose an ATS-friendly template (single-column, standard fonts, no images) from Templix AI.",
      },
      {
        question: "What font should I use on a resume?",
        answer:
          "Calibri, Arial, Helvetica, or Georgia at 10–12pt body size. Avoid decorative or serif-heavy fonts. Use bold for section headings and your name. Ensure at least 0.5 inch margins.",
      },
      {
        question: "Should I include a cover letter?",
        answer:
          "Yes, whenever possible. A cover letter lets you address the job's specific requirements and explain why you're a fit — information that doesn't belong on a resume. Always customize it.",
      },
      {
        question: "How do I list achievements instead of duties on a resume?",
        answer:
          "Use the CAR formula: Context → Action → Result. Instead of 'Managed social media', write 'Grew Instagram following by 40% in 6 months by launching a weekly video series'. Quantify wherever possible.",
      },
      {
        question: "What's the difference between a CV and a resume?",
        answer:
          "A CV (Curriculum Vitae) is a comprehensive document listing all academic work, publications, presentations, and career history — typically 2–10 pages. Used in academia and Europe. A resume is a concise 1–2 page document tailored to a specific job. Used primarily in the US, Canada, and Australia.",
      },
      {
        question: "Can I use the same resume for every job application?",
        answer:
          "No. Tailor your resume for each role by adjusting your summary and skills section to match the job description. You don't need to rewrite everything — 10–15 minutes of tailoring per application significantly improves your response rate.",
      },
      {
        question: "How do I list education on my resume?",
        answer:
          "Recent graduates: put Education before Work Experience. Professionals with 2+ years: put it after. Include: degree, institution, graduation year (or expected). GPA is optional — only include it if above 3.5. List relevant coursework only if you have limited work experience.",
      },
    ],
    internalLinks: [
      { text: "ATS Resume Checker Tool", href: "/en/tools/resume-ats-checker" },
      { text: "Free Resume Templates", href: "/en/templates/resumes" },
      { text: "ATS Resume Format Guide", href: "/en/blog/ats-resume-format-guide" },
      { text: "Resume Summary Examples", href: "/en/blog/resume-summary-examples" },
    ],
    relatedFaqs: ["ats-resume-faqs", "resume-format-faqs", "cover-letter-faqs"],
  },

  // ── 3 ────────────────────────────────────────────────────────────────────────
  {
    slug: "contract-faqs",
    metaTitle: "Contract FAQ: Essential Questions for Business",
    metaDescription:
      "Contracts explained — verbal vs written agreements, essential clauses, e-signatures, breach remedies, and free customizable templates.",
    h1: "Contract FAQ: 15 Key Questions for Freelancers & Businesses",
    intro:
      "A well-drafted contract prevents disputes, sets expectations, and protects both parties. Here are answers to the questions freelancers and small business owners ask most.",
    questions: [
      {
        question: "Do I need a written contract for freelance work?",
        answer:
          "Yes. Verbal agreements are difficult to enforce and lead to disputes about scope, payment, and deadlines. A written contract — even a simple one-page agreement — protects both you and your client by documenting exactly what was agreed.",
      },
      {
        question: "What is the difference between a contract and an agreement?",
        answer:
          "Legally, both terms refer to a binding commitment between parties. 'Agreement' is broader and informal; 'contract' implies a written, legally enforceable document. In practice, use a formal written contract for any business engagement.",
      },
      {
        question: "Is an email exchange a legally binding contract?",
        answer:
          "In many jurisdictions, yes — an email exchange that demonstrates offer, acceptance, and consideration (payment) can be legally binding. However, a formal contract is far clearer, more defensible, and should always be preferred for business work.",
      },
      {
        question: "What are the essential clauses in a freelance contract?",
        answer:
          "Scope of work, payment terms and late fees, kill fee, revision policy, IP ownership, confidentiality, warranties and indemnification, governing law, dispute resolution, and a termination clause.",
      },
      {
        question: "What is an NDA and when do I need one?",
        answer:
          "A Non-Disclosure Agreement (NDA) is a contract that prohibits one or both parties from sharing confidential information. You need one whenever you are sharing business secrets, unreleased product information, client data, or proprietary methods.",
      },
      {
        question: "What is a kill fee?",
        answer:
          "A kill fee is a payment the client makes if they cancel a project after work has begun. Typically 25–50% of the project fee. Including it protects you from losing income when clients change their minds.",
      },
      {
        question: "Who owns the work I create for a client?",
        answer:
          "By default, in most countries, the creator (you) owns the intellectual property. Ownership only transfers to the client if your contract explicitly states it — via a 'work-for-hire' clause or an IP assignment clause. Always clarify this in writing.",
      },
      {
        question: "Can I use a free contract template for real work?",
        answer:
          "Yes — a professionally drafted template is a solid starting point. Customize the scope, payment, and governing law sections for your specific situation. For high-value projects, have a lawyer review it.",
      },
      {
        question: "What is the difference between an independent contractor and an employee contract?",
        answer:
          "An employee contract creates an employer-employee relationship: the employer controls how, when, and where work is done and pays payroll taxes. An independent contractor agreement establishes a business-to-business relationship: the contractor controls their methods and is responsible for their own taxes.",
      },
      {
        question: "What does 'governing law' mean in a contract?",
        answer:
          "The governing law clause specifies which country or state's law applies if a dispute arises. Use your own state/country as a freelancer — it's far more practical for you to resolve disputes in your own jurisdiction.",
      },
      {
        question: "Can I cancel a contract once it's signed?",
        answer:
          "Yes, if your contract includes a termination clause. Most contracts allow either party to terminate with written notice (typically 14–30 days). Check your contract for specific terms and any penalties for early termination.",
      },
      {
        question: "What is an indemnification clause?",
        answer:
          "An indemnification clause protects one party from liability for losses caused by the other party. Example: 'The client will indemnify the contractor against any claims arising from the client's use of the deliverables.'",
      },
      {
        question: "Do I need a contract if I'm working with a friend?",
        answer:
          "Yes — especially with friends. Money and unclear expectations are a common source of damaged relationships. A short, friendly written agreement clarifies expectations and gives you both something to refer back to.",
      },
      {
        question: "What happens if a client breaches the contract?",
        answer:
          "Document the breach in writing immediately. Give the client a reasonable opportunity to remedy it. If they do not, you may be entitled to terminate the contract, keep any work completed, and pursue unpaid amounts through small claims court or arbitration.",
      },
      {
        question: "Is an e-signature legally valid?",
        answer:
          "Yes. In the US (ESIGN Act), UK, EU (eIDAS), Australia, India, and most other countries, electronic signatures are legally equivalent to handwritten signatures. Tools like DocuSign, HelloSign, or even a PDF signature are sufficient.",
      },
    ],
    internalLinks: [
      { text: "Freelance Service Agreement", href: "/en/templates/contracts/freelance-agreement" },
      { text: "NDA Template", href: "/en/templates/contracts/nda-template" },
      { text: "Service Agreement Template", href: "/en/templates/contracts/service-agreement" },
      { text: "Freelance Contract Checklist", href: "/en/blog/freelance-contract-checklist" },
      { text: "NDA Guide", href: "/en/blog/nda-guide-protect-your-business" },
    ],
    relatedFaqs: ["nda-faqs", "freelance-contract-faqs", "employment-contract-faqs", "independent-contractor-faqs"],
  },

  // ── 4 ────────────────────────────────────────────────────────────────────────
  {
    slug: "freelance-invoice-faqs",
    metaTitle: "Freelance Invoice FAQ: 12 Questions Answered",
    metaDescription:
      "How to invoice clients as a freelancer — what to include, when to send, how to handle late payments, and whether you need a tax number. Free invoice templates.",
    h1: "Freelance Invoice FAQ: 12 Questions Answered",
    intro:
      "Invoicing is one of the most important skills for freelancers. Here are straight answers to the most common questions about freelance billing.",
    questions: [
      {
        question: "When should I send an invoice to a client?",
        answer:
          "Send the invoice immediately on completing the work or on the agreed billing date. For milestone projects, send a milestone invoice at each agreed checkpoint. For retainers, invoice on a fixed day each month.",
      },
      {
        question: "How do I invoice a client for the first time?",
        answer:
          "Create an invoice with your name/company, client details, a unique invoice number, the date, an itemized list of services, your rate, tax (if applicable), the total, and payment instructions. Use a template to ensure you don't miss anything.",
      },
      {
        question: "Do I need a company to issue an invoice?",
        answer:
          "No. You can invoice as a sole trader under your personal name. Include your full name, address, and bank details. Some countries require freelancers to register after exceeding an income threshold.",
      },
      {
        question: "How do I invoice international clients?",
        answer:
          "Use the client's currency or agree on USD/EUR. Include your SWIFT/BIC code and IBAN for bank transfers. Use a service like Wise or PayPal for smaller amounts. Note: if you are VAT-registered and your client is in the EU, a reverse-charge mechanism may apply.",
      },
      {
        question: "Should I charge hourly or by project?",
        answer:
          "Project-based pricing is generally better: it rewards efficiency and is easier for clients to budget. Hourly is appropriate for ongoing work with undefined scope. Consider value-based pricing (based on results, not time) for high-impact projects.",
      },
      {
        question: "How do I add late payment fees to my invoices?",
        answer:
          "State your late payment policy in your contract and repeat it on the invoice: 'Invoices unpaid after [X] days accrue a [1.5%] monthly fee'. Check legal limits in your jurisdiction — some countries cap late fees.",
      },
      {
        question: "What is a freelance invoice template?",
        answer:
          "A pre-formatted document with all the required invoice fields ready to fill in — your name, client name, services, rate, and total. A good template ensures professional presentation and includes all legally required information.",
      },
      {
        question: "How should I number my invoices?",
        answer:
          "Use a simple sequential system: INV-001, INV-002, or 2026-001. Alternatively use client initials: ABC-001. Never reuse numbers. Never skip numbers. Sequential invoicing prevents confusion and satisfies most tax authority requirements.",
      },
      {
        question: "What is a deposit invoice?",
        answer:
          "A deposit invoice requests an upfront payment (typically 25–50%) before work begins. It is not a final invoice — a final invoice is issued on project completion for the remaining balance.",
      },
      {
        question: "Do freelancers need to charge VAT or GST?",
        answer:
          "Only if you are registered for VAT/GST. Registration is required once your annual turnover exceeds the threshold in your country (£90,000 in the UK, ₹20 lakh in India, AU$75,000 in Australia). Below the threshold, you cannot charge VAT/GST.",
      },
      {
        question: "What format should I send the invoice in?",
        answer:
          "PDF is the universal standard — it cannot be accidentally edited and looks professional on any device. Some clients require specific formats (CSV, XML for e-invoicing) — confirm before sending.",
      },
      {
        question: "What should I do if a client refuses to pay?",
        answer:
          "Send a final written demand letter. If that fails: report to your country's small claims court (suitable for amounts under £10,000/US$10,000), or hire a debt collection agency. If you had a contract, you have legal standing — always document your communications.",
      },
    ],
    internalLinks: [
      { text: "Freelancer Invoice Template", href: "/en/templates/invoices/invoice-freelancer" },
      { text: "Invoice FAQ", href: "/en/faq/invoice-faqs" },
      { text: "Late Payment Reminder Emails", href: "/en/blog/late-payment-reminder-emails" },
      { text: "Free Invoice Generator", href: "/en/tools/invoice-number-generator" },
      { text: "Hourly Rate Calculator", href: "/en/tools/hourly-rate-calculator" },
    ],
    relatedFaqs: ["invoice-faqs", "gst-invoice-faqs", "invoice-payment-terms-faqs"],
  },

  // ── 5 ────────────────────────────────────────────────────────────────────────
  {
    slug: "nda-faqs",
    metaTitle: "NDA FAQ: 12 Questions About Confidentiality",
    metaDescription:
      "What is an NDA, when do you need one, is it enforceable, and what happens if it's breached? Plain-English answers plus a free NDA template.",
    h1: "NDA FAQ: 12 Non-Disclosure Agreement Questions Answered",
    intro:
      "NDAs protect confidential business information, but they're often misunderstood. Here are answers to the most common NDA questions — no legal jargon.",
    questions: [
      {
        question: "What is an NDA?",
        answer:
          "A Non-Disclosure Agreement (NDA) — also called a confidentiality agreement — is a legal contract in which one or both parties promise not to share specified confidential information with outside parties.",
      },
      {
        question: "When do I need an NDA?",
        answer:
          "Use an NDA whenever you are sharing sensitive information that could harm your business if disclosed — including: business plans, pricing, client lists, unreleased product details, proprietary methods, trade secrets, or financial data.",
      },
      {
        question: "What is the difference between a one-way and mutual NDA?",
        answer:
          "A one-way (unilateral) NDA protects information shared by one party only. A mutual (bilateral) NDA protects information shared by both parties. Use mutual NDAs for partnership discussions; use one-way NDAs when sharing information with a contractor or employee.",
      },
      {
        question: "Is an NDA legally binding?",
        answer:
          "Yes, when it meets the basic requirements of a contract: offer, acceptance, and consideration (something of value, even a promise to keep information confidential). However, NDAs can be challenged if the obligations are too broad, too long, or if the 'confidential information' is not clearly defined.",
      },
      {
        question: "How long does an NDA last?",
        answer:
          "Typically 1–5 years. Some NDAs, particularly for trade secrets, run indefinitely. Make sure the duration is reasonable — courts may reject NDAs with excessively long terms as unenforceable.",
      },
      {
        question: "Can a freelancer or contractor ask me to sign an NDA?",
        answer:
          "Yes. NDAs protect both parties. A contractor may ask you to sign an NDA to protect their methods or client relationships. Review it carefully — ensure it's mutual and that the definition of 'confidential information' is specific.",
      },
      {
        question: "What information can an NDA cover?",
        answer:
          "Business plans, financial records, customer data, software code, designs, manufacturing processes, marketing strategies, trade secrets, and any proprietary information you specifically designate as confidential.",
      },
      {
        question: "What information cannot be covered by an NDA?",
        answer:
          "Information that is already public knowledge, information the receiving party already knew before signing, information learned independently, and information required to be disclosed by law or court order.",
      },
      {
        question: "What happens if someone violates an NDA?",
        answer:
          "The party in breach can be sued for damages (financial losses caused by the breach) and potentially injunctive relief (a court order to stop the disclosure). The damages must be provable — unclear NDAs are difficult to enforce.",
      },
      {
        question: "Does an NDA need to be notarized?",
        answer:
          "No, in most countries. A signed written agreement (including electronic signatures) is sufficient. Notarization is not required for NDAs to be legally binding.",
      },
      {
        question: "Can an NDA stop me from working for a competitor?",
        answer:
          "An NDA alone cannot prevent you from working for a competitor — that's the purpose of a non-compete clause. NDAs only restrict you from sharing confidential information, not from using general knowledge and skills.",
      },
      {
        question: "Where can I get a free NDA template?",
        answer:
          "Templix AI provides a professionally drafted NDA template you can preview online and customize in the editor after signing in to export clean PDF or Word files.",
      },
    ],
    internalLinks: [
      { text: "Free NDA Template", href: "/en/templates/contracts/nda-template" },
      { text: "Mutual vs One-Way NDA", href: "/en/blog/mutual-vs-one-way-nda" },
      { text: "NDA Guide — Protect Your Business", href: "/en/blog/nda-guide-protect-your-business" },
      { text: "Contract FAQ", href: "/en/faq/contract-faqs" },
    ],
    relatedFaqs: ["contract-faqs", "freelance-contract-faqs", "independent-contractor-faqs"],
  },

  // ── 6 ────────────────────────────────────────────────────────────────────────
  {
    slug: "ats-resume-faqs",
    metaTitle: "ATS Resume FAQ: Will Your Resume Pass the Bot?",
    metaDescription:
      "Everything job seekers need to know about ATS — how it works, how to format your resume to pass it, which keywords to include, and what ATS cannot read.",
    h1: "ATS Resume FAQ: Will Your Resume Pass the Bot?",
    intro:
      "Most mid-to-large companies use Applicant Tracking Systems to filter resumes before a human sees them. Here's exactly how to make yours pass.",
    questions: [
      {
        question: "What is an ATS (Applicant Tracking System)?",
        answer:
          "An ATS is software that automatically collects, sorts, and ranks job applications based on how well they match the job description. Resumes that don't match are filtered out before a recruiter ever reads them. Estimated 75% of large companies use one.",
      },
      {
        question: "How does ATS rank resumes?",
        answer:
          "Most ATS systems score resumes by matching keywords from the job description to your resume. They also parse your resume into structured data (name, contact, experience, education, skills). Formatting errors can cause parsing failures that make you invisible.",
      },
      {
        question: "What resume format is best for ATS?",
        answer:
          "Single-column, plain formatting. Use standard section headings: Work Experience (not 'Career History'), Education, Skills. Use standard bullet points. Avoid tables, columns, text boxes, headers/footers, and images — ATS often cannot parse these.",
      },
      {
        question: "What fonts are ATS-safe?",
        answer:
          "Calibri, Arial, Helvetica, Times New Roman, or Georgia. Standard fonts parse cleanly. Avoid custom or decorative fonts.",
      },
      {
        question: "Should I submit a PDF or Word document for ATS?",
        answer:
          "When given a choice, Word (.docx) parses more consistently across ATS systems. However, most modern ATS can read PDF. Check the job posting — if it requests one format, follow that.",
      },
      {
        question: "How do I find the right keywords for my resume?",
        answer:
          "Read the job description carefully. Note repeated words and required skills. Mirror the exact language the employer uses (e.g. if they say 'project management', use 'project management', not 'managing projects'). Paste the job description into a keyword tool or use Templix AI's ATS Checker.",
      },
      {
        question: "Can ATS read my resume if I use a table or columns?",
        answer:
          "Often not. Tables and multi-column layouts confuse most ATS parsers, causing your skills and experience to be read in the wrong order or skipped entirely. Always test with a single-column format.",
      },
      {
        question: "How do I check if my resume is ATS-friendly?",
        answer:
          "Use Templix AI's free ATS Resume Checker — paste your resume and the job description, and get a compatibility score with specific suggestions for improvement.",
      },
      {
        question: "Do ATS systems read cover letters?",
        answer:
          "Some do, some don't. Most ATS focus on the resume. However, include a cover letter if the posting requests one — a human will read it after you pass the ATS filter.",
      },
      {
        question: "How long does ATS store my resume?",
        answer:
          "Most ATS retain applications for 1–2 years. Some companies re-surface candidates from their ATS database when new roles open — another reason to optimize your resume.",
      },
    ],
    internalLinks: [
      { text: "ATS Resume Checker", href: "/en/tools/resume-ats-checker" },
      { text: "ATS Resume Format Guide", href: "/en/blog/ats-resume-format-guide" },
      { text: "Free Resume Templates", href: "/en/templates/resumes" },
      { text: "Resume FAQ", href: "/en/faq/resume-faqs" },
    ],
    relatedFaqs: ["resume-faqs", "resume-format-faqs", "cover-letter-faqs"],
  },

  // ── 7 ────────────────────────────────────────────────────────────────────────
  {
    slug: "cover-letter-faqs",
    metaTitle: "Cover Letter FAQ: 12 Common Questions Answered",
    metaDescription:
      "Does a cover letter matter in 2026? How long should it be? What to include? Answers to the 12 most common cover letter questions, plus free templates.",
    h1: "Cover Letter FAQ: 12 Common Questions Answered",
    intro:
      "Cover letters are still read — and still make a difference. Here are honest answers to every question candidates ask about writing one.",
    questions: [
      {
        question: "Do I still need a cover letter in 2026?",
        answer:
          "Yes, when it's requested or when you have relevant things to say that don't fit your resume (career change, relocation, passion for the company). If the posting says 'optional', include one — it's a low-effort way to stand out when others skip it.",
      },
      {
        question: "How long should a cover letter be?",
        answer:
          "3–4 short paragraphs, under 400 words, fitting one page. Recruiters are busy — a long cover letter signals poor communication skills.",
      },
      {
        question: "How should I start a cover letter?",
        answer:
          "With a strong opening line that references the specific role and company, and immediately states why you are a strong fit. Avoid: 'I am writing to express my interest in the [role] position at [company].' Everyone writes that.",
      },
      {
        question: "Should I address my cover letter to a specific person?",
        answer:
          "Yes. Research the hiring manager's name on LinkedIn or the company website. 'Dear [Name]' is more professional than 'Dear Hiring Manager'. If you genuinely cannot find a name, 'Dear Hiring Team' is acceptable.",
      },
      {
        question: "What should a cover letter include?",
        answer:
          "Opening: your name, role you're applying for, 1–2 sentence hook. Body paragraph 1: your most relevant experience and what you bring. Body paragraph 2: why this company specifically. Closing: call to action — request an interview, thank them.",
      },
      {
        question: "Should I repeat what's on my resume?",
        answer:
          "No. Your cover letter should complement your resume, not copy it. Use it to give context, tell a short story about a key achievement, or explain something that your resume can't (a gap, a career change, a passion for the company).",
      },
      {
        question: "Can I use AI to write my cover letter?",
        answer:
          "Yes, as a first draft. Then customize it to sound like you, add specific details about the company, and remove any generic phrases. Recruiters can recognize purely AI-generated letters — your voice and specifics are what make it work.",
      },
      {
        question: "What if the job posting doesn't ask for a cover letter?",
        answer:
          "Include one anyway if you have something genuinely useful to add. Submit it as a combined document with your resume, or paste it into the application form's text field if provided.",
      },
      {
        question: "Should I explain employment gaps in a cover letter?",
        answer:
          "Only if the gap is recent and longer than 6 months. Be brief and positive: 'I took a planned career break in 2024 to [reason] and am now ready to bring fresh perspective to a new role.' Never apologize.",
      },
      {
        question: "What mistakes should I avoid in a cover letter?",
        answer:
          "1) Spelling the company name wrong. 2) Not customizing (obvious generic template). 3) Repeating your resume word for word. 4) Starting every sentence with 'I'. 5) Writing more than one page. 6) Forgetting to attach your resume.",
      },
      {
        question: "Should I include my salary expectations in a cover letter?",
        answer:
          "Only if the job posting specifically requests it. If you must include it, give a range based on market research and note it's negotiable.",
      },
      {
        question: "Where can I get a free cover letter template?",
        answer:
          "Templix AI offers ATS-friendly cover letter templates you can preview free online and sign in to customize and export as PDF or Word.",
      },
    ],
    internalLinks: [
      { text: "Free Cover Letter Template", href: "/en/templates/letters/cover-letter" },
      { text: "AI Cover Letter Generator", href: "/en/blog/ai-cover-letter-generator-guide" },
      { text: "Best Cover Letter Examples", href: "/en/blog/best-cover-letter-examples" },
      { text: "Cover Letter for Freshers", href: "/en/blog/cover-letter-for-freshers" },
      { text: "Resume FAQ", href: "/en/faq/resume-faqs" },
    ],
    relatedFaqs: ["resume-faqs", "ats-resume-faqs", "recommendation-letter-faqs"],
  },

  // ── 8 ────────────────────────────────────────────────────────────────────────
  {
    slug: "invoice-payment-terms-faqs",
    metaTitle: "Invoice Payment Terms FAQ: Net 30, Net 15 & More",
    metaDescription:
      "What do Net 30, 2/10 Net 30, COD, and PIA mean? How do you choose the right payment terms? Plain-English answers to the most common payment terms questions.",
    h1: "Invoice Payment Terms FAQ: What They Mean & Which to Use",
    intro:
      "Payment terms define when and how clients pay you. Choosing the right terms can dramatically reduce late payments. Here's everything you need to know.",
    questions: [
      {
        question: "What does Net 30 mean on an invoice?",
        answer:
          "Net 30 means the invoice is due 30 days from the invoice date. If you invoice on July 1, payment is due by July 31. It is the most common payment term for B2B transactions.",
      },
      {
        question: "What does Net 15 and Net 60 mean?",
        answer:
          "Net 15: payment due 15 days from invoice date (faster — preferred by freelancers). Net 60: payment due 60 days from invoice date (common with large corporations and government).",
      },
      {
        question: "What does '2/10 Net 30' mean?",
        answer:
          "2/10 Net 30 means: the buyer gets a 2% discount if they pay within 10 days; otherwise the full amount is due in 30 days. It incentivizes early payment.",
      },
      {
        question: "What is the best payment term for freelancers?",
        answer:
          "Net 7 or Net 14. The shorter your terms, the faster you get paid. Most clients will accept short terms if stated clearly upfront. Pair shorter terms with a deposit requirement for new clients.",
      },
      {
        question: "What does 'Due on Receipt' mean?",
        answer:
          "Due on Receipt (also DOR or 'Payable Immediately') means payment is expected as soon as the invoice is received — within 24–48 hours. Used for smaller transactions or clients with a history of slow payment.",
      },
      {
        question: "What is a COD payment term?",
        answer:
          "COD (Cash on Delivery / Cash on Demand) means payment is made at the point of delivery. Common in product-based businesses and logistics. Rare in service-based freelance work.",
      },
      {
        question: "What is PIA (Payment in Advance)?",
        answer:
          "PIA means the client pays before work begins. Used for new clients, high-risk projects, or rush orders. Reduces risk of non-payment but may lose clients who aren't comfortable paying upfront.",
      },
      {
        question: "Can I charge interest on late invoices?",
        answer:
          "Yes, if your contract or invoice states it. Common rates are 1.5–2% per month on the overdue balance. In the UK, the Late Payment of Commercial Debts Act allows 8% above the Bank of England base rate. Always state the terms before work begins.",
      },
      {
        question: "What is a retainer payment?",
        answer:
          "A retainer is a recurring advance payment made by a client to secure your availability and services each month. Typically invoiced at the start of each month for a fixed fee.",
      },
      {
        question: "How do I enforce my payment terms?",
        answer:
          "State them clearly on your invoice and in your contract. Send payment reminders at 7, 14, and 30 days past due. Charge late fees as stated. For persistent non-payers, send a formal demand letter, then consider small claims court.",
      },
    ],
    internalLinks: [
      { text: "Net 30 Payment Terms Explained", href: "/en/blog/net-30-payment-terms-explained" },
      { text: "Late Payment Reminder Emails", href: "/en/blog/late-payment-reminder-emails" },
      { text: "Invoice FAQ", href: "/en/faq/invoice-faqs" },
      { text: "Freelance Invoice Template", href: "/en/templates/invoices/invoice-freelancer" },
    ],
    relatedFaqs: ["invoice-faqs", "freelance-invoice-faqs"],
  },

  // ── 9 ────────────────────────────────────────────────────────────────────────
  {
    slug: "business-proposal-faqs",
    metaTitle: "Business Proposal FAQ: 12 Key Questions Answered",
    metaDescription:
      "What is a business proposal, how long should it be, what's the difference from a business plan? 12 straight answers plus free proposal templates.",
    h1: "Business Proposal FAQ: 12 Questions About Writing Proposals",
    intro:
      "A well-written proposal is one of the most powerful tools for winning clients and funding. Here are the most common questions — answered directly.",
    questions: [
      {
        question: "What is a business proposal?",
        answer:
          "A business proposal is a document sent to a potential client or partner that outlines how your product or service solves their problem, what it costs, and why you are the right choice. Unlike a business plan, it is client-facing and persuasive.",
      },
      {
        question: "What is the difference between a business proposal and a business plan?",
        answer:
          "A business plan is an internal document outlining your company's strategy, operations, and financial projections — used for investors or internal planning. A business proposal is external, addressed to a specific client, and focused on winning a specific contract.",
      },
      {
        question: "What is the difference between a solicited and unsolicited proposal?",
        answer:
          "A solicited proposal responds to an RFP (Request for Proposal) — the client has asked for proposals. An unsolicited proposal is sent proactively to a prospect who has not formally requested one.",
      },
      {
        question: "How long should a business proposal be?",
        answer:
          "Typically 4–12 pages, depending on project complexity. Simple service proposals: 4–6 pages. Complex projects (construction, IT, consulting): 10–20 pages. Grant proposals can be 20–50 pages with appendices.",
      },
      {
        question: "What must a business proposal include?",
        answer:
          "Executive summary, statement of the client's problem, your proposed solution, deliverables and timeline, pricing, proof (case studies, credentials), terms and conditions, and a clear call to action.",
      },
      {
        question: "What is an executive summary in a proposal?",
        answer:
          "A 1-page summary at the beginning of the proposal that states: the client's problem, your solution, the key benefits, and the investment required. It is the most-read section — many decision-makers read only this.",
      },
      {
        question: "How do I price my services in a proposal?",
        answer:
          "Option 1: Fixed price (clear scope). Option 2: Hourly rate with estimated hours. Option 3: Tiered pricing (basic/standard/premium packages). Always include what is and is not included in the price. Never quote without understanding the full scope.",
      },
      {
        question: "How do I write a proposal for someone who hasn't asked for one?",
        answer:
          "Research their business, identify a clear problem you can solve, and open with a statement of that problem — not a pitch about yourself. Show you understand their situation before presenting your solution.",
      },
      {
        question: "What is a statement of work and is it the same as a proposal?",
        answer:
          "A proposal is persuasive — it sells your solution. A statement of work (SOW) is operational — it defines exactly what will be delivered, when, and how. A proposal often leads to a SOW; they serve different purposes.",
      },
      {
        question: "How do I follow up after sending a proposal?",
        answer:
          "Wait 3–5 business days, then send a brief, polite follow-up email confirming receipt and asking if they have questions. Don't be pushy — one follow-up is professional; multiple unsolicited follow-ups are not.",
      },
      {
        question: "Can I use a template for a business proposal?",
        answer:
          "Yes — templates give you a proven structure so you don't miss critical sections. Always customize the content completely for each client. A template is a scaffold, not the proposal itself.",
      },
      {
        question: "What is the best proposal format — PDF or Word?",
        answer:
          "PDF for sending — it looks polished on any device and cannot be accidentally edited. Word/DOCX for editing and version control internally. Templix AI lets you export your proposal as both.",
      },
    ],
    internalLinks: [
      { text: "Business Proposal Template", href: "/en/templates/proposals/business-proposal" },
      { text: "How to Write a Business Proposal", href: "/en/blog/how-to-write-a-business-proposal" },
      { text: "Consulting Proposal Template", href: "/en/templates/proposals/consulting-proposal" },
      { text: "Proposal FAQ", href: "/en/faq/proposal-faqs" },
    ],
    relatedFaqs: ["proposal-faqs", "statement-of-work-faqs", "scope-creep-faqs"],
  },

  // ── 10 ───────────────────────────────────────────────────────────────────────
  {
    slug: "pdf-tools-faqs",
    metaTitle: "PDF Tools FAQ: Merge, Split, Convert — Free & Online",
    metaDescription:
      "How to merge, split, convert, and compress PDFs for free — plus answers to the most common PDF tool questions. All tools run in your browser, no upload needed.",
    h1: "PDF Tools FAQ: Merge, Split, Convert — Free & Online",
    intro:
      "Templix AI's PDF tools run entirely in your browser — nothing is uploaded to a server. Here are answers to the most common questions.",
    questions: [
      {
        question: "How do I merge PDF files for free?",
        answer:
          "Use the free Merge PDF tool on Templix AI. Select your PDF files, arrange them in order, and click Merge. The combined PDF downloads instantly. No account needed, no file size limit (processed locally).",
      },
      {
        question: "How do I split a PDF into separate pages?",
        answer:
          "Use the Split PDF tool. Upload your PDF, select the page ranges you want to split, and download individual files. Works entirely in your browser.",
      },
      {
        question: "How do I convert a JPG image to PDF?",
        answer:
          "Use the JPG to PDF tool. Upload your image (JPG, PNG, WebP), and it converts instantly to a PDF. You can select page size and orientation.",
      },
      {
        question: "How do I convert a PDF to Word?",
        answer:
          "Use the PDF to Word converter. Upload your PDF and download an editable Word (.docx) file. Best results with text-based PDFs — scanned documents may need OCR.",
      },
      {
        question: "Is it safe to convert my PDF online?",
        answer:
          "Yes — Templix AI's PDF tools run entirely in your browser using JavaScript. Your files are never uploaded to a server and are not stored anywhere. Your documents stay on your device.",
      },
      {
        question: "Can I compress a PDF to reduce the file size?",
        answer:
          "Yes. The PDF Compress tool reduces file size by compressing embedded images while maintaining document quality. Ideal for emailing large files.",
      },
      {
        question: "Can I convert a PDF to JPG?",
        answer:
          "Yes. The PDF to JPG tool converts each page of your PDF into a high-resolution JPG image. Download individual pages or all pages as a ZIP.",
      },
      {
        question: "Do I need to create an account to use the PDF tools?",
        answer:
          "No. All PDF tools are completely free with no sign-up required.",
      },
      {
        question: "What is the maximum file size I can process?",
        answer:
          "Because everything runs in your browser, the limit depends on your device's RAM. Most modern devices handle PDFs up to 100–200MB without issues.",
      },
      {
        question: "Can I use these tools on my phone?",
        answer:
          "Yes. All PDF tools work on mobile browsers (Chrome, Safari, Firefox). The interface is fully responsive.",
      },
    ],
    internalLinks: [
      { text: "Merge PDF Tool", href: "/en/tools/merge-pdf" },
      { text: "Split PDF Tool", href: "/en/tools/split-pdf" },
      { text: "JPG to PDF Converter", href: "/en/tools/jpg-to-pdf" },
      { text: "PDF to Word Converter", href: "/en/blog/how-to-convert-pdf-to-word" },
      { text: "Word vs PDF Guide", href: "/en/faq/word-vs-pdf-faqs" },
      { text: "Standard Operating Procedure Template", href: "/en/templates/reports/standard-operating-procedure-template" },
      { text: "Simple Invoice Template", href: "/en/templates/invoices/invoice-simple" },
    ],
    relatedFaqs: ["word-vs-pdf-faqs", "invoice-vs-receipt-faqs"],
  },

  // ── 11 ───────────────────────────────────────────────────────────────────────
  {
    slug: "word-vs-pdf-faqs",
    metaTitle: "Word vs PDF: Which Format Should You Use?",
    metaDescription:
      "Should you send a Word document or a PDF? When to use each format for invoices, resumes, contracts, and proposals — answered clearly.",
    h1: "Word vs PDF: Which Format Should You Use?",
    intro:
      "The format you send your document in matters more than most people think. Here's a clear guide for every common document type.",
    questions: [
      {
        question: "What is the main difference between Word and PDF?",
        answer:
          "Word (.docx) is an editable format — anyone can open and modify the content. PDF (Portable Document Format) is a fixed layout — the formatting stays identical on any device and cannot be easily edited.",
      },
      {
        question: "Which format should I use for an invoice?",
        answer:
          "PDF. It looks professional, cannot be accidentally edited by the recipient, and is universally readable. Most accounting software also accepts PDF invoices for record-keeping.",
      },
      {
        question: "Should I send my resume as PDF or Word?",
        answer:
          "When given a choice: Word (.docx) for online applications (better ATS compatibility). PDF for emailed applications and networking (preserves your formatting perfectly). If the job posting specifies a format, use that.",
      },
      {
        question: "Which format is best for contracts?",
        answer:
          "PDF after final agreement. Send a Word version for negotiation/review, then convert to PDF before signing. Once signed, store as PDF — it's tamper-evident and universally accepted.",
      },
      {
        question: "Can I convert between Word and PDF?",
        answer:
          "Yes. Use Templix AI's free converter tools — PDF to Word and Word to PDF — all running in your browser.",
      },
      {
        question: "Is PDF or Word better for ATS?",
        answer:
          "Word (.docx) parses more consistently in most ATS systems. Some older ATS software struggles with PDF formatting. Unless the employer specifies PDF, Word is safer for online job applications.",
      },
      {
        question: "Why does my PDF look different on different devices?",
        answer:
          "If you converted from Word with embedded fonts missing on the recipient's device, the layout may shift. Export with embedded fonts (the default in most PDF converters) to prevent this.",
      },
      {
        question: "Which format is better for proposals?",
        answer:
          "PDF for sending to clients — it looks polished and preserves your design. Internally, use Word for collaborative editing until the proposal is finalized.",
      },
    ],
    internalLinks: [
      { text: "PDF vs Word Guide", href: "/en/blog/pdf-vs-word-which-format" },
      { text: "PDF to Word Converter", href: "/en/blog/how-to-convert-pdf-to-word" },
      { text: "PDF Tools FAQ", href: "/en/faq/pdf-tools-faqs" },
      { text: "Free Invoice Template (PDF + Word)", href: "/en/templates/invoices/invoice-freelancer" },
    ],
    relatedFaqs: ["pdf-tools-faqs", "invoice-faqs", "resume-faqs"],
  },

  // ── 12 ───────────────────────────────────────────────────────────────────────
  {
    slug: "freelance-contract-faqs",
    metaTitle: "Freelance Contract FAQ: 12 Key Questions",
    metaDescription:
      "Everything freelancers need to know about contracts — what to include, when to use one, how to handle changes, and where to get a free template.",
    h1: "Freelance Contract FAQ: 12 Things Every Freelancer Asks",
    intro:
      "A freelance contract protects your income and sets clear expectations. Here are the 12 questions freelancers ask most — with direct answers.",
    questions: [
      {
        question: "Do I need a contract for every freelance project?",
        answer:
          "Yes — even for small projects. A brief one-page agreement is better than no agreement. For ongoing clients you trust, a master service agreement covering all future work is efficient.",
      },
      {
        question: "What's the minimum a freelance contract must include?",
        answer:
          "At minimum: scope of work, total fee, payment schedule, deadline, and what happens if either party wants to cancel. Even these basics prevent most disputes.",
      },
      {
        question: "Who should write the contract — me or the client?",
        answer:
          "Whenever possible, you should write the contract. The party who drafts the contract controls the language. If a client sends their contract, read it carefully — especially clauses on IP ownership, payment, and termination.",
      },
      {
        question: "How do I handle changes to the scope after signing?",
        answer:
          "Use a change order or amendment — a brief written document that both parties sign, describing the new work and the additional fee. Never do out-of-scope work without written agreement.",
      },
      {
        question: "What is a kill fee and should I include one?",
        answer:
          "A kill fee is a payment the client owes if they cancel a project after work has begun. Yes — always include it. A common formula: 25% of remaining project fee for projects less than 50% complete; 50% for projects more than 50% complete.",
      },
      {
        question: "Who owns the work I create?",
        answer:
          "You do, by default — in most countries, the creator retains intellectual property rights. Rights only transfer to the client if your contract explicitly states it. If you want to keep a portfolio right, specify that in the contract.",
      },
      {
        question: "Can I use a template contract without a lawyer?",
        answer:
          "Yes for most standard freelance work. Customize the scope, payment terms, and governing law. For contracts above $10,000–$20,000 or for highly specialized work (pharmaceutical, legal, government), legal review is advisable.",
      },
      {
        question: "What is a limitation of liability clause?",
        answer:
          "A clause that caps your financial exposure if something goes wrong. Example: 'The contractor's liability shall not exceed the total fees paid for the project.' Without it, you could theoretically be sued for far more than you were paid.",
      },
      {
        question: "What happens if a client won't sign my contract?",
        answer:
          "Do not start work without a signed agreement. Offer a simplified version if they object to complexity. If a client refuses any contract, consider it a warning sign.",
      },
      {
        question: "Can I use an e-signature on a freelance contract?",
        answer:
          "Yes. Electronic signatures (DocuSign, HelloSign, PDF signature, or even a typed name in an email) are legally valid in the US, UK, EU, Australia, India, and most other countries.",
      },
      {
        question: "What is a non-solicitation clause?",
        answer:
          "A clause that prevents the client from hiring your employees or subcontractors directly, bypassing you, for a specified period (typically 12–24 months). Include it if you use subcontractors.",
      },
      {
        question: "Where can I get a free freelance contract?",
        answer:
          "Templix AI offers a customizable freelance service agreement template — preview your fields online and sign in to edit and download as PDF or Word.",
      },
    ],
    internalLinks: [
      { text: "Freelance Service Agreement", href: "/en/templates/contracts/freelance-agreement" },
      { text: "Freelance Contract Checklist", href: "/en/blog/freelance-contract-checklist" },
      { text: "Service Agreement Template", href: "/en/templates/contracts/service-agreement" },
      { text: "Contract FAQ", href: "/en/faq/contract-faqs" },
    ],
    relatedFaqs: ["contract-faqs", "independent-contractor-faqs", "statement-of-work-faqs"],
  },

  // ── 13–35: Stub entries (short Q&A sets, full expansion in Sprint 2) ─────────
  {
    slug: "gst-invoice-faqs",
    metaTitle: "GST Invoice FAQ: 12 Common Questions (India)",
    metaDescription:
      "What to include on a GST invoice, when to charge IGST vs CGST/SGST, who needs to issue a GST invoice, and how to download a free GST invoice template.",
    h1: "GST Invoice FAQ: 12 Common Questions Answered",
    intro: "GST invoicing rules in India can be confusing. Here are clear answers to the questions businesses and freelancers ask most.",
    questions: [
      { question: "Who is required to issue a GST invoice?", answer: "Any GST-registered business supplying taxable goods or services must issue a GST-compliant tax invoice. Unregistered suppliers (below ₹20 lakh threshold) issue regular invoices without GST." },
      { question: "What must a GST invoice include?", answer: "Supplier GSTIN, invoice number (unique per financial year), invoice date, recipient's name and GSTIN (for B2B), description of goods/services, HSN/SAC code, taxable value, GST rate, CGST/SGST or IGST amount, and total invoice value." },
      { question: "What is the difference between CGST, SGST, and IGST?", answer: "Intra-state supply (same state): CGST + SGST split equally (e.g., 18% GST = 9% CGST + 9% SGST). Inter-state supply (different states or export): IGST at the full rate (e.g., 18% IGST)." },
      { question: "What is an HSN code on a GST invoice?", answer: "HSN (Harmonized System of Nomenclature) is a 6–8 digit code that classifies goods for GST. SAC codes classify services. Businesses with turnover above ₹5 crore must include 6-digit HSN codes." },
      { question: "When must a GST invoice be issued?", answer: "For goods: within 30 days of supply. For continuous supply of goods: within 30 days of agreed billing date. For services: within 30 days of supply (45 days for banking and insurance)." },
      { question: "What is a bill of supply?", answer: "A bill of supply is issued instead of a tax invoice when GST is not applicable — e.g., for exempt goods/services or by a composition scheme dealer." },
      { question: "What is a delivery challan?", answer: "A document accompanying goods in transit that do not yet have an invoice — e.g., goods sent for job work, consignment, or exhibition." },
      { question: "Can I issue a GST invoice without a computer?", answer: "Yes. You can issue a handwritten GST invoice as long as it includes all required fields. However, digital/typed invoices are standard and required for e-invoicing above ₹5 crore threshold." },
      { question: "What is e-invoicing under GST?", answer: "E-invoicing is mandatory for businesses with AATO above ₹5 crore. Invoices must be reported to the Invoice Registration Portal (IRP) before sharing with the buyer. The IRP generates an IRN (Invoice Reference Number) and QR code." },
      { question: "How do I create a GST invoice for free?", answer: "Use Templix AI's free GST Invoice Template — includes GSTIN, HSN/SAC, CGST/SGST/IGST fields in the live preview, and sign in to export clean PDF or Word." },
      { question: "What is the GST invoice number format?", answer: "Must be unique for each financial year, alphanumeric, up to 16 characters, and sequential. Example: INV/2026-27/001. You cannot use the same number in two consecutive years." },
      { question: "What happens if I issue an incorrect GST invoice?", answer: "Issue a credit note (to reduce the amount) or debit note (to increase the amount), referencing the original invoice. Do not cancel and reissue with the same number." },
    ],
    internalLinks: [
      { text: "Free GST Invoice Template", href: "/en/templates/invoices/invoice-gst" },
      { text: "GST Invoice Guide for Freelancers", href: "/en/blog/gst-invoice-format-for-freelancers" },
      { text: "GST Calculator", href: "/en/tools/gst-calculator" },
      { text: "GST Rates in India Explained", href: "/en/blog/gst-rates-in-india-explained" },
    ],
    relatedFaqs: ["invoice-faqs", "freelance-invoice-faqs", "invoice-payment-terms-faqs"],
  },

  {
    slug: "employment-contract-faqs",
    metaTitle: "Employment Contract FAQ: 12 Key Questions",
    metaDescription: "What is an employment contract, what must it include, can it be verbal, and when can it be changed? 12 clear answers plus a free template.",
    h1: "Employment Contract FAQ: What Employers and Employees Need to Know",
    intro: "Employment contracts define the terms of a working relationship. These are the 12 most common questions from both sides of the table.",
    questions: [
      { question: "What is an employment contract?", answer: "A legally binding agreement between an employer and employee that sets out the terms of the employment — including job title, salary, hours, benefits, notice period, and any restrictive covenants." },
      { question: "Is a verbal employment contract valid?", answer: "Verbal contracts are technically binding in many countries, but almost impossible to enforce because there is no written record. Always use a written contract." },
      { question: "What must an employment contract include?", answer: "Minimum requirements vary by country. In most: employer and employee names, job title and description, start date, salary and payment schedule, working hours, holiday entitlement, notice period, and place of work." },
      { question: "Can an employer change an employment contract?", answer: "Only with the employee's consent. Unilateral changes are usually unlawful. Major changes (salary, role, location) require a new agreement or formal consultation." },
      { question: "What is a probation period?", answer: "A trial period (typically 1–6 months) during which either party can terminate the contract with shorter notice. Performance is reviewed at the end of the probation period." },
      { question: "What is a fixed-term contract?", answer: "A contract with a defined end date. On expiry, it ends automatically without notice (unless renewed). Employees on fixed-term contracts often have the same rights as permanent employees." },
      { question: "What is a zero-hours contract?", answer: "A contract with no guaranteed hours. The employer can offer work when needed; the employee can accept or decline. Common in hospitality, retail, and gig economy. Legal in most countries but controversial." },
      { question: "What is a non-compete clause in an employment contract?", answer: "A clause that restricts the employee from working for a competitor for a defined period after leaving. Enforceability varies by country and must be reasonable in scope, geography, and duration." },
      { question: "What is the difference between an employee and a contractor?", answer: "An employee works under the employer's direction and receives benefits (sick pay, holiday, pension contributions). A contractor is self-employed, controls their own methods, and is responsible for their own taxes." },
      { question: "What happens when an employment contract expires?", answer: "If not renewed, the employment ends on the contract end date. If both parties continue working, a new or rolling contract is typically implied. Address renewals in writing before expiry." },
      { question: "Can I negotiate an employment contract?", answer: "Yes. Salary, start date, notice period, and remote work provisions are commonly negotiated. Review carefully before signing — especially IP assignment and restrictive covenants." },
      { question: "Where can I download a free employment contract template?", answer: "Templix AI offers a free, professionally drafted employment contract template customizable for your jurisdiction — download as PDF or Word." },
    ],
    internalLinks: [
      { text: "Employment Contract Template", href: "/en/templates/contracts/employment-contract" },
      { text: "Employment Contract Guide", href: "/en/blog/employment-contract-guide" },
      { text: "Offer Letter Template", href: "/en/templates/letters/offer-letter" },
      { text: "Independent Contractor FAQ", href: "/en/faq/independent-contractor-faqs" },
    ],
    relatedFaqs: ["contract-faqs", "independent-contractor-faqs", "offer-letter-faqs"],
  },

  {
    slug: "independent-contractor-faqs",
    metaTitle: "Independent Contractor FAQ: 10 Answers",
    metaDescription: "What makes someone an independent contractor, how do taxes work, and what's the difference from an employee? 10 clear answers for contractors and clients.",
    h1: "Independent Contractor FAQ: 10 Key Questions",
    intro: "Understanding contractor vs employee status is critical for both parties. Misclassification can result in significant legal and tax penalties.",
    questions: [
      { question: "What is an independent contractor?", answer: "An independent contractor is a self-employed person who provides services to clients under a contract, without being on their payroll. They control how and when they work, use their own tools, and pay their own taxes." },
      { question: "What is the difference between an employee and an independent contractor?", answer: "Key differences: employees work under employer direction and receive benefits; contractors control their methods and are responsible for their own taxes, insurance, and equipment." },
      { question: "What taxes does an independent contractor pay?", answer: "Self-employment tax (Social Security + Medicare in the US), income tax on net profit, and any applicable state taxes. Contractors typically pay quarterly estimated taxes." },
      { question: "What is a W-9 form?", answer: "A US tax form that independent contractors complete to provide their taxpayer information to clients. Clients use this to issue a 1099-NEC at year end if they paid the contractor $600 or more." },
      { question: "What is a 1099 form?", answer: "A US information return (1099-NEC) that clients issue to contractors who were paid $600 or more in a year. Contractors use this to report income on their tax return." },
      { question: "Can an independent contractor work for multiple clients?", answer: "Yes — this is one of the defining characteristics of contractor status. If a client restricts you from working for others, this may indicate an employment relationship." },
      { question: "What is contractor misclassification?", answer: "When a company treats an employee as an independent contractor to avoid paying benefits, payroll taxes, and other employer obligations. This is illegal in most countries and subject to significant penalties." },
      { question: "Do independent contractors get benefits?", answer: "No — not from clients. Contractors are responsible for their own health insurance, retirement savings, paid leave, and other benefits typically provided by employers." },
      { question: "Do I need a contract as an independent contractor?", answer: "Yes — always. An independent contractor agreement protects your IP rights, payment terms, and scope of work. It also helps establish your contractor status in case of an audit." },
      { question: "Where can I get a free independent contractor agreement?", answer: "Templix AI offers an independent contractor agreement template you can preview online and sign in to customize and export as PDF or Word." },
    ],
    internalLinks: [
      { text: "Independent Contractor Agreement Template", href: "/en/templates/contracts/independent-contractor-agreement" },
      { text: "Employee vs Independent Contractor", href: "/en/blog/employee-vs-independent-contractor" },
      { text: "Freelancer Tax Forms W-9 & W-8BEN", href: "/en/blog/freelancer-tax-forms-w9-w8ben" },
      { text: "Contract FAQ", href: "/en/faq/contract-faqs" },
    ],
    relatedFaqs: ["contract-faqs", "freelance-contract-faqs", "employment-contract-faqs"],
  },

  {
    slug: "offer-letter-faqs",
    metaTitle: "Offer Letter FAQ: Writing, Accepting & Negotiating",
    metaDescription: "What is a job offer letter, what should it include, is it legally binding, and how do you negotiate one? 10 clear answers plus a free template.",
    h1: "Offer Letter FAQ: 10 Questions About Job Offer Letters",
    intro: "An offer letter is the first formal document in an employment relationship. Here are the questions candidates and employers ask most.",
    questions: [
      { question: "What is a job offer letter?", answer: "A formal written offer from an employer to a candidate, confirming the position, salary, start date, and key terms of employment. It is typically sent after verbal acceptance and before the formal employment contract." },
      { question: "Is an offer letter legally binding?", answer: "In most countries, a signed offer letter can be legally binding if it contains the essential terms of employment. However, it is usually less detailed than a full employment contract, which is issued separately." },
      { question: "What should an offer letter include?", answer: "Job title, department, start date, full-time/part-time status, salary and pay schedule, probation period, benefits summary, at-will employment statement (if applicable), and offer expiry date." },
      { question: "What is the difference between an offer letter and an appointment letter?", answer: "An offer letter is conditional — the candidate must accept it. An appointment letter confirms the appointment after the candidate has accepted and may include additional details about the role." },
      { question: "How long do I have to respond to a job offer?", answer: "Typically 24–72 hours, unless the employer states otherwise. If you need more time, ask politely — most employers will give you a few extra days." },
      { question: "Can I negotiate a job offer after receiving the offer letter?", answer: "Yes. Salary, start date, remote work, and signing bonus are common negotiation points. Negotiate before signing — once signed, it is harder to revisit." },
      { question: "What happens if I accept and then change my mind?", answer: "You may withdraw acceptance before starting, but this could damage your professional reputation and, in some jurisdictions, expose you to liability if the employer has rescinded other offers based on your acceptance." },
      { question: "What is a conditional job offer?", answer: "An offer that is contingent on passing certain conditions — a background check, drug test, reference checks, or proof of eligibility to work. The offer becomes unconditional once these are cleared." },
      { question: "Can an employer rescind a job offer?", answer: "Yes, typically — before a formal contract is signed. An employer may rescind if the candidate fails background checks, if the role is eliminated, or if the candidate behaved unprofessionally. In some jurisdictions, rescinding a confirmed offer may entitle the candidate to damages." },
      { question: "Where can I get a free offer letter template?", answer: "Templix AI provides an offer letter template you can preview free online and sign in to customize and download as PDF or Word." },
    ],
    internalLinks: [
      { text: "Offer Letter Template", href: "/en/templates/letters/offer-letter" },
      { text: "Offer Letter vs Appointment Letter", href: "/en/blog/offer-letter-vs-appointment-letter" },
      { text: "How to Write a Job Offer Letter", href: "/en/blog/how-to-write-a-job-offer-letter" },
      { text: "Employment Contract FAQ", href: "/en/faq/employment-contract-faqs" },
    ],
    relatedFaqs: ["employment-contract-faqs", "experience-letter-faqs", "resignation-letter-faqs"],
  },

  {
    slug: "experience-letter-faqs",
    metaTitle: "Experience Letter FAQ: 10 Common Questions Answered",
    metaDescription: "What is an experience letter, who issues it, what must it include, and can you ask for one after leaving? 10 straight answers plus a free template.",
    h1: "Experience Letter FAQ: 10 Questions About Experience Certificates",
    intro: "An experience letter confirms your employment history and is often required for background checks, visa applications, and new employers. Here are the key questions answered.",
    questions: [
      { question: "What is an experience letter?", answer: "An experience letter (or experience certificate) is an official document issued by an employer that confirms an employee's period of employment, designation, and performance. It serves as formal proof of work history." },
      { question: "What is the difference between an experience letter and a relieving letter?", answer: "An experience letter confirms the duration and nature of employment. A relieving letter confirms that the employee has been formally relieved of duties and has completed handover obligations. They are often issued together." },
      { question: "What must an experience letter include?", answer: "Employee name, designation, department, date of joining, date of leaving, key responsibilities (brief), performance statement (optional), company letterhead, authorized signatory name and designation, and company seal." },
      { question: "Is an employer obligated to provide an experience letter?", answer: "In India and many other countries, employers are legally or customarily obligated to provide an experience letter upon request. Refusing without cause is considered a breach of professional ethics." },
      { question: "Can I ask for an experience letter after leaving a company?", answer: "Yes. Contact HR in writing, state your employment dates and designation, and request the letter. Most companies will process it within 7–14 business days." },
      { question: "What if my employer refuses to give me an experience letter?", answer: "Escalate to senior HR or legal. In India, you can file a complaint with the Labour Commissioner if the employer unjustifiably refuses." },
      { question: "Can I use an experience letter for a visa application?", answer: "Yes. Many countries require proof of employment for work visas, skilled migration, and educational applications. An experience letter on company letterhead is commonly accepted." },
      { question: "What is the difference between an experience letter and a reference letter?", answer: "An experience letter confirms factual employment details. A reference letter is a personal endorsement by a manager or colleague speaking to your skills, character, and achievements — it goes further than confirming facts." },
      { question: "How long does it take to get an experience letter?", answer: "Typically 5–14 business days. If you need it urgently, request it in writing immediately on your last day and confirm with HR that the timeline is noted." },
      { question: "Where can I download a free experience letter template?", answer: "Templix AI provides a professionally structured experience letter template — preview online and sign in to export PDF or Word." },
    ],
    internalLinks: [
      { text: "Experience Letter Template", href: "/en/templates/letters/experience-letter" },
      { text: "Experience Letter Format Guide", href: "/en/blog/experience-letter-format" },
      { text: "Experience Letter vs Relieving Letter", href: "/en/blog/experience-letter-vs-relieving-letter" },
      { text: "Offer Letter FAQ", href: "/en/faq/offer-letter-faqs" },
    ],
    relatedFaqs: ["offer-letter-faqs", "resignation-letter-faqs", "employment-contract-faqs"],
  },

  {
    slug: "resignation-letter-faqs",
    metaTitle: "Resignation Letter FAQ: Notice Period, Format & More",
    metaDescription: "How to resign professionally — notice period rules, what to include in a resignation letter, whether you must give notice, and how to handle common situations.",
    h1: "Resignation Letter FAQ: 12 Questions About Resigning Professionally",
    intro: "Resigning gracefully protects your professional reputation and future references. Here are direct answers to the most common resignation questions.",
    questions: [
      { question: "Do I need to submit a resignation letter?", answer: "Yes — always. A written resignation creates a clear, dated record of your intent to leave. Even if you resign verbally, follow up with a written letter or email the same day." },
      { question: "How much notice do I need to give?", answer: "Check your employment contract first — it will specify your notice period (typically 2 weeks, 1 month, or 3 months). If your contract is silent, the legal or customary minimum in your country applies." },
      { question: "What should a resignation letter include?", answer: "The date, your manager's name, a clear statement of resignation, your last working day, a brief thank you, and an offer to assist with the transition. Keep it professional — not the place for complaints." },
      { question: "Should I explain why I'm resigning in my resignation letter?", answer: "You are not obligated to. 'I have decided to pursue a new opportunity' is sufficient. Save detailed feedback for the exit interview if you choose to participate." },
      { question: "Can I resign without notice?", answer: "Only if your contract allows it or you have a legally recognized reason (such as a hostile work environment or employer breach of contract). Resigning without notice typically forfeits any unpaid salary and may expose you to legal action." },
      { question: "What is 'gardening leave'?", answer: "When an employer accepts your resignation but pays you to stay home (rather than work your notice period) to prevent you from taking clients or knowledge to a competitor. You remain employed and must honor any non-compete or NDA." },
      { question: "Can I resign by email?", answer: "Yes — email is legally valid for resignation in most countries. However, follow up with a printed letter to HR for formal documentation. In person is preferred; email is acceptable." },
      { question: "What if my employer asks me to leave immediately?", answer: "If they ask you to leave before your notice period is up, they must pay you for the full notice period (pay in lieu of notice) unless you have committed gross misconduct." },
      { question: "Can I retract a resignation?", answer: "You can request to retract your resignation, but the employer is not obligated to accept it. Do so in writing as quickly as possible." },
      { question: "Should I resign before or after securing a new job?", answer: "Generally, resign only after receiving and accepting a written offer from your new employer. Do not resign on a verbal offer." },
      { question: "What is a two-weeks notice letter?", answer: "A resignation letter with a 2-week notice period — the most common notice period in the US. It gives your employer time to begin the replacement process and allows you to wrap up your work." },
      { question: "Where can I get a free resignation letter template?", answer: "Templix AI offers a professionally written resignation letter template — customizable for your notice period and situation, downloadable as PDF or Word." },
    ],
    internalLinks: [
      { text: "Resignation Letter Template", href: "/en/templates/letters/resignation-letter" },
      { text: "Two Weeks Notice Letter Guide", href: "/en/blog/two-weeks-notice-letter" },
      { text: "Experience Letter FAQ", href: "/en/faq/experience-letter-faqs" },
      { text: "Offer Letter FAQ", href: "/en/faq/offer-letter-faqs" },
    ],
    relatedFaqs: ["offer-letter-faqs", "experience-letter-faqs", "employment-contract-faqs"],
  },

  {
    slug: "proposal-faqs",
    metaTitle: "Proposal Writing FAQ: 8 Key Questions",
    metaDescription: "How to write a business proposal, structure deliverables, price options, set validity dates, and follow up. 8 direct answers plus free proposal templates.",
    h1: "Proposal Writing FAQ: 8 Key Questions Answered",
    intro: "Strong proposals clarify scope, outcomes, and pricing so buyers can approve quickly. Here are direct answers to common proposal writing questions.",
    questions: [
      { question: "What is a business proposal?", answer: "A structured document sent to a prospective client explaining how you will solve their problem, what deliverables are included, your project timeline, assumptions, and total investment." },
      { question: "How long should a proposal be?", answer: "Most freelance and agency proposals are 3 to 8 pages—enough to cover executive summary, deliverables, schedule, pricing options, and next steps without burying decision-makers in filler." },
      { question: "What is the difference between a proposal and a quote?", answer: "A quote lists line-item prices for predefined goods or tasks. A proposal persuades a buyer by explaining your strategy, outcomes, schedule, and why your approach delivers value alongside pricing." },
      { question: "Should I offer pricing tiers in a proposal?", answer: "Yes, when scope is flexible. Presenting two or three clear tiers (Starter, Recommended, Comprehensive) helps clients pick the right fit instead of only choosing yes or no." },
      { question: "What assumptions or exclusions should I include?", answer: "State client responsibilities such as feedback turnaround times, content/asset delivery dates, third-party license fees, and out-of-scope hourly rates so expectations stay aligned." },
      { question: "How long should a proposal stay valid?", answer: "Typically 14 to 30 days. A clear expiration date protects your team availability and protects against vendor or material cost increases." },
      { question: "When and how should I follow up after sending a proposal?", answer: "Follow up 2 to 3 business days after sending with a brief message confirming receipt and offering a 10-minute walkthrough to clarify scope or budget questions." },
      { question: "What happens once the client approves the proposal?", answer: "Convert approval into a signed service agreement or statement of work and issue your deposit invoice so both parties share formal terms before kickoff." },
    ],
    internalLinks: [
      { text: "Business Proposal Template", href: "/en/templates/proposals/business-proposal" },
      { text: "Event Proposal Template", href: "/en/templates/proposals/event-proposal" },
      { text: "Proposal Templates Catalog", href: "/en/templates/proposals" },
    ],
    relatedFaqs: ["statement-of-work-faqs", "quotation-faqs", "retainer-agreement-faqs"],
  },
  {
    slug: "resume-format-faqs",
    metaTitle: "Resume Format FAQ: Chronological vs Functional",
    metaDescription: "Choose between chronological, functional, and hybrid resume formats with 8 practical answers on ATS readability, career gaps, and recruiter layout rules.",
    h1: "Resume Format FAQ: 8 Format Questions Answered",
    intro: "Picking the right resume structure improves both ATS parsing and 6-second recruiter scannability. Use these answers to choose the strongest layout.",
    questions: [
      { question: "What is a chronological resume?", answer: "A reverse-chronological resume lists your most recent job first and works backward. Recruiters and Applicant Tracking Systems (ATS) prefer it because career progression is clear." },
      { question: "When should I use a combination (hybrid) resume?", answer: "Use a hybrid resume when pivoting careers or highlighting specialized technical skills. It opens with a focused skills summary followed by reverse-chronological work history." },
      { question: "Do recruiters like functional resumes?", answer: "Pure functional resumes often raise questions with recruiters and can confuse ATS parsers when job dates are buried. If you have gaps, a hybrid format is usually stronger." },
      { question: "Are single-column or two-column resumes better for ATS?", answer: "Single-column resumes remain the safest choice for older ATS systems because reading order stays linear top-to-bottom. Modern two-column PDFs work when exported with selectable text." },
      { question: "Which resume file format should I submit—PDF or DOCX?", answer: "Submit PDF unless an application portal specifically requests Word (.docx). PDF locks margins, spacing, and typography cleanly across devices." },
      { question: "What fonts work best in every resume format?", answer: "Standard sans-serif fonts such as Inter, Arial, Calibri, or Helvetica at 10–11pt body size ensure crisp readability in both print and automated parsing." },
      { question: "Should I include an objective or a professional summary?", answer: "Include a 2–3 line professional summary highlighting experience, specialty, and measurable impact. Fresh graduates can briefly connect projects or internships to the target role." },
      { question: "How should recent graduates format their resume?", answer: "Place Education and key technical or academic projects above part-time work, and keep the entire document focused on one clean page." },
    ],
    internalLinks: [
      { text: "Free Resume Templates", href: "/en/templates/resumes" },
      { text: "ATS Resume Checker", href: "/en/tools/ats-resume-checker" },
      { text: "ATS Resume FAQ", href: "/en/faq/ats-resume-faqs" },
    ],
    relatedFaqs: ["resume-faqs", "ats-resume-faqs", "cover-letter-faqs"],
  },
  {
    slug: "salary-slip-faqs",
    metaTitle: "Salary Slip FAQ: Pay Stub Rules & Breakdown",
    metaDescription: "Learn what a salary slip includes, CTC vs net take-home pay, PF/TDS deductions, and how to use payslips for loans and visas. 8 clear answers.",
    h1: "Salary Slip FAQ: 8 Essential Pay Stub Questions",
    intro: "A salary slip documents monthly earnings and statutory deductions and is frequently required for loans, visas, and tax reconciliation.",
    questions: [
      { question: "What is a salary slip?", answer: "A salary slip (payslip) is an official monthly breakdown issued by an employer showing gross earnings, allowances, tax and provident fund deductions, and net take-home pay." },
      { question: "What mandatory details belong on a salary slip?", answer: "Include employer name and address, employee ID, name, designation, pay period, paid days/LOP, earnings breakdown (Basic, HRA, allowances), deductions (EPF, PT, TDS), and net pay." },
      { question: "What is the difference between CTC, Gross Salary, and Net Salary?", answer: "CTC is total employer cost including employer PF/gratuity. Gross Salary is total monthly earnings before employee deductions. Net Salary is actual bank-credited take-home pay." },
      { question: "Why are payslips requested for home loans and visas?", answer: "Lenders and consulates inspect 3 to 6 months of salary slips alongside bank statements to verify income stability, regular employment, and tax compliance." },
      { question: "Is an employer required to provide a salary slip?", answer: "Yes, formal employers are expected to issue monthly salary statements (digital or printed) so employees can verify tax deductions and claim reimbursements." },
      { question: "What is UAN and why does it appear on Indian payslips?", answer: "UAN (Universal Account Number) links your EPF provident fund account across employers, letting you verify monthly PF contributions directly on the EPFO portal." },
      { question: "How does Loss of Pay (LOP) appear on a salary slip?", answer: "LOP reflects unpaid leave days during the pay cycle and reduces Basic and prorated allowances proportionally for those days." },
      { question: "Where can HR teams format a clean salary slip?", answer: "Preview Templix AI's structured Salary Slip Format template online and sign in to customize company headers, allowances, and deductions for PDF or Word export." },
    ],
    internalLinks: [
      { text: "Salary Slip Format Template", href: "/en/templates/letters/salary-slip-format" },
      { text: "Salary Breakup Calculator", href: "/en/tools/salary-breakup-calculator" },
      { text: "Salary Slip Components Explained", href: "/en/blog/salary-slip-components-explained" },
    ],
    relatedFaqs: ["employment-contract-faqs", "experience-letter-faqs", "offer-letter-faqs"],
  },
  {
    slug: "quotation-faqs",
    metaTitle: "Quotation FAQ: Quotes vs Estimates Explained",
    metaDescription: "What makes a quotation binding, how a quote differs from an estimate or invoice, validity periods, and GST fields. 8 clear answers + templates.",
    h1: "Quotation FAQ: 8 Questions About Quotes & Estimates",
    intro: "A well-structured quotation sets exact scope, unit rates, taxes, and validity dates before work begins so billing stays dispute-free.",
    questions: [
      { question: "What is a formal business quotation?", answer: "A quotation is a fixed-price offer from a supplier or contractor detailing exact quantities, unit prices, taxes, terms, and validity window for defined goods or services." },
      { question: "What is the difference between a quotation and an estimate?", answer: "A quotation is a firm commitment on price once accepted within its validity period, while an estimate is an approximate projection that may adjust as scope or material quantities change." },
      { question: "What is the difference between a quotation and an invoice?", answer: "A quotation is sent before work starts to agree on price; an invoice is issued after delivery or milestone completion to request payment." },
      { question: "How long should a quotation remain valid?", answer: "Standard quotations stay valid for 15 to 30 days (shorter if raw materials or currency rates fluctuate rapidly). Always display the Valid Until date prominently." },
      { question: "Should a quotation include taxes like GST or sales tax?", answer: "Yes. Separate the pre-tax subtotal, applicable tax rate/amount (such as CGST/SGST or sales tax), and final grand total so buyers can budget the true payable amount." },
      { question: "Does a signed quotation become legally binding?", answer: "Once a buyer accepts an unambiguous quotation in writing (email approval, signature, or matching PO) before its expiry date, it generally forms a binding price agreement." },
      { question: "What terms protect sellers on a quotation?", answer: "Specify deposit percentage due on acceptance, delivery lead times, warranty boundaries, and exclusions for additional client-requested revisions or materials." },
      { question: "Where can I create and send a quotation?", answer: "Start with a Templix AI quotation template (price, construction, plumbing, IT, or GST quotation), preview your numbers online, and sign in to customize and export PDF/Word." },
    ],
    internalLinks: [
      { text: "Price Quotation Template", href: "/en/templates/quotations/price-quotation" },
      { text: "GST Quotation Template", href: "/en/templates/quotations/gst-quotation" },
      { text: "Quotation vs Estimate Guide", href: "/en/blog/quotation-vs-estimate" },
    ],
    relatedFaqs: ["invoice-faqs", "invoice-vs-receipt-faqs", "proposal-faqs"],
  },
  {
    slug: "purchase-order-faqs",
    metaTitle: "Purchase Order FAQ: PO Basics & Workflows",
    metaDescription: "What a purchase order includes, who issues a PO, PO vs invoice differences, and three-way matching explained in 8 plain-English answers.",
    h1: "Purchase Order FAQ: 8 Questions About POs",
    intro: "Purchase orders protect both buyers and suppliers by documenting approved quantities, prices, and delivery terms before fulfillment begins.",
    questions: [
      { question: "What is a purchase order (PO)?", answer: "A purchase order is an official commercial authorization issued by a buyer to a vendor specifying item SKUs, quantities, unit prices, shipping address, and payment terms." },
      { question: "Who sends a purchase order—the buyer or the seller?", answer: "The buyer issues the PO after reviewing the supplier's quotation. The supplier confirms the PO and later references the PO number on their invoice." },
      { question: "How is a purchase order different from an invoice?", answer: "A PO authorizes a future purchase and budgets spend before delivery. An invoice is sent by the vendor after delivery or completion to request payment." },
      { question: "Why should vendors ask for a PO number before starting work?", answer: "Many mid-size and enterprise finance teams reject invoices without an approved PO number because internal budget approvals rely on PO tracking." },
      { question: "What is a blanket purchase order?", answer: "A blanket PO authorizes multiple recurring deliveries or ongoing services under a single pre-approved spending cap over a quarter or fiscal year." },
      { question: "What does three-way matching mean in accounting?", answer: "Accounts payable compares the Purchase Order, Receiving Report/Delivery Note, and Vendor Invoice to confirm ordered, delivered, and billed quantities match before paying." },
      { question: "What fields must every purchase order display?", answer: "Unique PO number, issue date, buyer billing/shipping info, vendor details, itemized SKU descriptions, quantities, unit cost, taxes, delivery deadline, and authorized approver." },
      { question: "Can an approved PO be modified or canceled?", answer: "Yes, via a formal PO Change Order issued in writing before the vendor ships goods or incurs non-refundable production costs." },
    ],
    internalLinks: [
      { text: "Purchase Order vs Invoice Guide", href: "/en/blog/purchase-order-vs-invoice" },
      { text: "Price Quotation Template", href: "/en/templates/quotations/price-quotation" },
      { text: "Invoice FAQ", href: "/en/faq/invoice-faqs" },
    ],
    relatedFaqs: ["invoice-faqs", "quotation-faqs", "freelance-invoice-faqs"],
  },
  {
    slug: "retainer-agreement-faqs",
    metaTitle: "Retainer Agreement FAQ: Monthly Fee Rules",
    metaDescription: "How monthly retainers work, unused hour rollover policies, notice periods, and scope limits explained in 8 practical Q&As for agencies & consultants.",
    h1: "Retainer Agreement FAQ: 8 Key Questions Answered",
    intro: "A well-structured retainer agreement turns irregular project billing into predictable recurring revenue while defining clear monthly capacity limits.",
    questions: [
      { question: "What is a retainer agreement?", answer: "An ongoing service contract where a client pays a recurring fee—usually monthly—to reserve your dedicated capacity, hours, or ongoing deliverables." },
      { question: "Should retainers be billed in advance or in arrears?", answer: "Bill retainers in advance on the 1st of each month (or service anniversary) so capacity is reserved only after the client confirms budget." },
      { question: "What is the difference between a 'use-it-or-lose-it' and rollover retainer?", answer: "Use-it-or-lose-it reserves fixed monthly availability without carrying unused hours forward; rollover caps unused hour carryovers (for example, up to 20% for 30 days) to prevent huge backlogs." },
      { question: "What happens if a client exceeds monthly retainer hours?", answer: "State a clear overage rate in the agreement and require written client approval via email before billing hours beyond the monthly cap." },
      { question: "How long of a notice period should a retainer require?", answer: "A 30-day written cancellation notice is standard for monthly retainers, preventing sudden revenue drops while giving both sides fair transition time." },
      { question: "What belongs in a retainer scope vs separate project invoices?", answer: "Ongoing maintenance, advising, or fixed monthly deliverables stay inside the retainer; major redesigns, launches, or third-party ad spend should quote separately." },
      { question: "Should retainer contracts address intellectual property rights?", answer: "Yes—confirm that deliverables created under the retainer transfer to the client upon cleared payment for that billing period, while contractor tools stay vendor-owned." },
      { question: "Where can freelancers find a ready retainer agreement?", answer: "Templix AI includes both Retainer Agreement and Consulting Agreement templates you can preview online and sign in to customize and export PDF or Word." },
    ],
    internalLinks: [
      { text: "Retainer Agreement Template", href: "/en/templates/contracts/retainer-agreement" },
      { text: "Consulting Agreement Template", href: "/en/templates/contracts/consulting-agreement" },
      { text: "How Much to Charge as a Freelancer", href: "/en/blog/how-much-to-charge-as-a-freelancer" },
    ],
    relatedFaqs: ["contract-faqs", "freelance-contract-faqs", "scope-creep-faqs"],
  },
  {
    slug: "statement-of-work-faqs",
    metaTitle: "Statement of Work FAQ: SOW vs Contract",
    metaDescription: "What a Statement of Work (SOW) must cover—deliverables, acceptance criteria, milestones, and change orders—answered in 8 practical Q&As.",
    h1: "Statement of Work (SOW) FAQ: 8 Key Questions",
    intro: "A clear Statement of Work connects legal contract terms to day-to-day project execution so teams avoid ambiguity and unpaid scope creep.",
    questions: [
      { question: "What is a Statement of Work (SOW)?", answer: "A project-specific operational document defining deliverables, tasks, timelines, acceptance criteria, roles, and payment milestones—usually attached to a Master Service Agreement (MSA)." },
      { question: "How does an SOW differ from an MSA or service contract?", answer: "An MSA covers overarching legal protections (liability, IP, confidentiality, dispute resolution), while each SOW defines the concrete work and price for one specific project." },
      { question: "What are the core sections of an effective SOW?", answer: "Project objectives, in-scope deliverables, explicit exclusions, milestone schedule, client dependencies, acceptance testing rules, fee structure, and change-request workflow." },
      { question: "Why should an SOW include acceptance criteria?", answer: "Defined acceptance criteria—such as a 5-business-day client review window—prevent infinite revision loops and trigger milestone invoices objectively." },
      { question: "How do you handle work requested outside the SOW?", answer: "Reference a written Change Order clause that estimates timeline and cost impacts for new requests before adding them to the delivery sprint." },
      { question: "Fixed-fee vs Time-and-Materials inside an SOW?", answer: "Use fixed-fee milestones when specifications are locked upfront; use time-and-materials with a capped weekly hour budget for exploratory engineering or R&D work." },
      { question: "What happens if client delays stall the SOW schedule?", answer: "Include a schedule extension clause specifying that late client feedback or missing assets push delivery milestones forward day-for-day." },
      { question: "Can freelancers use an SOW for smaller projects?", answer: "Yes—combining a 1-page Service Agreement with a concise SOW table keeps scope, due dates, and revision caps crystal clear for any freelance engagement." },
    ],
    internalLinks: [
      { text: "How to Write a Statement of Work", href: "/en/blog/how-to-write-statement-of-work" },
      { text: "Service Agreement Template", href: "/en/templates/contracts/service-agreement" },
      { text: "Scope Creep FAQ", href: "/en/faq/scope-creep-faqs" },
    ],
    relatedFaqs: ["contract-faqs", "scope-creep-faqs", "proposal-faqs"],
  },
  {
    slug: "letter-of-intent-faqs",
    metaTitle: "Letter of Intent (LOI) FAQ: 8 Key Questions",
    metaDescription: "When to send a Letter of Intent (LOI), which clauses are binding vs non-binding, and how an LOI differs from an MOU or contract. 8 clear answers.",
    h1: "Letter of Intent (LOI) FAQ: 8 Key Questions",
    intro: "A Letter of Intent captures deal headlines—price, exclusivity, and due diligence—while parties draft final formal agreements.",
    questions: [
      { question: "What is a Letter of Intent (LOI)?", answer: "A preliminary written summary stating two parties intend to move forward on a transaction, partnership, or lease while negotiating definitive contract terms." },
      { question: "Is a Letter of Intent legally binding?", answer: "Typically the commercial deal terms are non-binding, except specific protective clauses such as confidentiality, exclusivity (no-shop), governing law, and expense allocation." },
      { question: "How should an LOI mark binding vs non-binding sections?", answer: "Label sections explicitly—using a clear 'Binding Provisions' vs 'Non-Binding Understanding' heading—so neither party creates accidental contractual obligations." },
      { question: "When is an LOI used instead of a final contract?", answer: "Use an LOI in business acquisitions, commercial leases, B2B joint ventures, or multi-stage procurement before legal counsel finishes due diligence and final drafting." },
      { question: "What is an exclusivity ('no-shop') clause in an LOI?", answer: "It temporarily stops the seller or vendor from negotiating the same asset or contract with competing buyers for a fixed 30 to 60 day window while due diligence runs." },
      { question: "How does a Letter of Intent differ from an MOU?", answer: "An LOI usually expresses one party's proposal or buyer intent toward a transaction, whereas a Memorandum of Understanding (MOU) outlines mutual shared goals symmetrically." },
      { question: "How long is a typical Letter of Intent?", answer: "Most business and commercial LOIs run 1 to 3 pages—concise enough to review quickly yet clear on valuation, milestones, and target closing date." },
      { question: "Where can I draft a clean Letter of Intent?", answer: "Preview Templix AI's Letter of Intent template online, customize party details and deal milestones, and sign in to export clean PDF or Word copies." },
    ],
    internalLinks: [
      { text: "Letter of Intent Template", href: "/en/templates/letters/letter-of-intent" },
      { text: "Commercial Lease LOI Template", href: "/en/templates/contracts/commercial-lease-loi" },
      { text: "How to Write a Letter of Intent", href: "/en/blog/how-to-write-a-letter-of-intent" },
      { text: "Memorandum of Understanding", href: "/en/templates/contracts/memorandum-of-understanding" },
    ],
    relatedFaqs: ["mou-faqs", "contract-faqs", "partnership-agreement-faqs"],
  },
  {
    slug: "credit-note-faqs",
    metaTitle: "Credit Note FAQ: Refunds & GST Adjustments",
    metaDescription: "What a credit note is, when to issue one instead of editing an invoice, GST/VAT reversal rules, and required fields explained in 8 Q&As.",
    h1: "Credit Note FAQ: 8 Key Questions Answered",
    intro: "A credit note creates an audit-safe paper trail when reducing, crediting, or canceling an issued invoice without altering historical numbering.",
    questions: [
      { question: "What is a credit note (credit memo)?", answer: "An accounting document issued by a seller to a buyer reducing or canceling the amount owed on a previously issued invoice due to returns, discounts, or billing errors." },
      { question: "Why shouldn't I simply delete or edit the original invoice?", answer: "Once an invoice has been shared or filed for tax/GST reporting, deleting it breaks sequential audit trails. Issuing a linked credit note cleanly offsets the balance." },
      { question: "When is a seller required to issue a credit note?", answer: "Issue a credit note when goods are returned damaged, services are partially canceled, a duplicate charge occurred, or tax/unit pricing was overstated on the original bill." },
      { question: "What details must appear on every credit note?", answer: "Display a unique credit note number, issue date, seller and buyer details, exact reference to the original invoice number/date, adjusted items, tax reversal, and credit total." },
      { question: "Does issuing a credit note always mean a cash refund?", answer: "No—depending on client agreement, the credit balance can reduce an unpaid invoice directly, sit as store/account credit for future work, or be refunded via bank transfer." },
      { question: "How do credit notes affect GST or VAT tax filings?", answer: "Reducing taxable value via a credit note referencing the original tax invoice lets the supplier adjust output tax liability in that filing period per local tax deadlines." },
      { question: "What is the difference between a credit note and a debit note?", answer: "A seller issues a credit note to lower the buyer's amount owed; a debit note increases the billed amount (or notifies a seller of a purchase return)." },
      { question: "Where can I create a formatted credit note quickly?", answer: "Preview Templix AI's Credit Note / Refund Invoice template online and sign in to customize invoice references, tax reductions, and export PDF or Word." },
    ],
    internalLinks: [
      { text: "Credit Note Invoice Template", href: "/en/templates/invoices/invoice-credit-note" },
      { text: "Invoice FAQ", href: "/en/faq/invoice-faqs" },
      { text: "Invoice vs Receipt", href: "/en/blog/invoice-vs-receipt" },
    ],
    relatedFaqs: ["invoice-faqs", "gst-invoice-faqs", "invoice-vs-receipt-faqs"],
  },
  {
    slug: "mou-faqs",
    metaTitle: "MOU FAQ: Memorandum of Understanding Guide",
    metaDescription: "What a Memorandum of Understanding (MOU) covers, enforceability vs contracts, core clauses, and partnership uses explained in 8 plain-English answers.",
    h1: "Memorandum of Understanding (MOU) FAQ: 8 Questions",
    intro: "An MOU documents shared objectives, roles, and timelines before partners invest in full definitive contracts.",
    questions: [
      { question: "What is a Memorandum of Understanding (MOU)?", answer: "An MOU is a formal document capturing mutual goals, responsibilities, governance, and tentative milestones agreed between two or more organizations or partners." },
      { question: "Is an MOU legally enforceable?", answer: "Often MOUs express non-binding intent, unless drafted with enforceable language covering confidentiality, intellectual property, or payment obligations—or specific local contract criteria apply." },
      { question: "When should organizations use an MOU instead of a contract?", answer: "Use an MOU for strategic partnerships, co-marketing alliances, university collaborations, or pilot programs before detailed commercial liabilities are finalized." },
      { question: "What clauses belong in every clear MOU?", answer: "Purpose and shared objectives, each party's operational responsibilities, point-of-contact leads, confidentiality/IP basics, effective dates, and clean termination/exit steps." },
      { question: "How is an MOU different from a Letter of Intent?", answer: "An MOU reflects symmetrical mutual collaboration between multiple parties, whereas an LOI usually reads as one buyer's or party's proposed transaction framework." },
      { question: "Does an MOU need signatures from both parties?", answer: "Yes—signatures from authorized officers on both sides confirm shared understanding of project boundaries and commitment to the pilot or next-step timeline." },
      { question: "Can an MOU transition into a binding contract later?", answer: "Yes. Many organizations include an expiry date (such as 90 days) in the MOU targeting signature of a definitive Partnership or Master Service Agreement." },
      { question: "Where can I prepare an MOU template?", answer: "Open Templix AI's Memorandum of Understanding template to preview standard sections online, then sign in to edit terms and export clean PDF or Word files." },
    ],
    internalLinks: [
      { text: "MOU Template", href: "/en/templates/contracts/memorandum-of-understanding" },
      { text: "Joint Venture MOU Template", href: "/en/templates/contracts/joint-venture-mou" },
      { text: "Partnership Agreement Template", href: "/en/templates/contracts/partnership-agreement" },
      { text: "Letter of Intent FAQ", href: "/en/faq/letter-of-intent-faqs" },
    ],
    relatedFaqs: ["letter-of-intent-faqs", "contract-faqs", "partnership-agreement-faqs"],
  },
  {
    slug: "partnership-agreement-faqs",
    metaTitle: "Partnership Agreement FAQ: 8 Key Questions",
    metaDescription: "Equity splits, profit distribution, partner buyouts, voting thresholds, and dispute resolution explained in 8 questions for co-founders and partners.",
    h1: "Partnership Agreement FAQ: 8 Business Partner Q&As",
    intro: "A Partnership Agreement defines capital contributions, profits, voting power, and exit terms before misunderstandings threaten your business.",
    questions: [
      { question: "What is a business partnership agreement?", answer: "A formal agreement between two or more co-owners setting ownership percentages, capital contributions, management duties, profit/loss splits, and exit or buyout procedures." },
      { question: "What happens if partners start operating without a written agreement?", answer: "Default statutory partnership rules in your state or country apply automatically—frequently forcing equal 50/50 profit splits or dissolving the business if one partner departs." },
      { question: "How should profits and losses be divided among partners?", answer: "Specify clearly whether distributions follow ownership equity percentages or reward active operational hours/salaries first before splitting net profit." },
      { question: "Should a partnership agreement cover decision voting?", answer: "Yes—list which routine expenses a managing partner can approve alone versus major moves (loans, equity dilution, hiring executives, selling assets) requiring majority or unanimous consent." },
      { question: "What is a buy-sell or partner exit clause?", answer: "A mechanism defining how remaining partners value and buy out a departing, disabled, or retiring partner's stake—preventing forced third-party co-ownership or deadlocks." },
      { question: "How are IP and client lists owned in a partnership?", answer: "Explicitly assign brand trademarks, software, client databases, and domain assets to the partnership entity rather than individual founders." },
      { question: "Can partners draw salaries in addition to profit shares?", answer: "Yes—if agreed in writing as 'guaranteed payments' or managing-partner salaries before profit distributions." },
      { question: "Where can I draft a Partnership Agreement?", answer: "Preview Templix AI's Partnership Agreement template online and sign in to customize partner names, equity splits, and clauses for PDF or Word export (review with local counsel)." },
    ],
    internalLinks: [
      { text: "Partnership Agreement Template", href: "/en/templates/contracts/partnership-agreement" },
      { text: "Partnership Agreement Guide", href: "/en/blog/partnership-agreement-guide" },
      { text: "MOU FAQ", href: "/en/faq/mou-faqs" },
    ],
    relatedFaqs: ["contract-faqs", "mou-faqs", "retainer-agreement-faqs"],
  },
  {
    slug: "rent-agreement-faqs",
    metaTitle: "Rent Agreement FAQ: Lease & HRA Rules (India)",
    metaDescription: "11-month rent agreements in India, stamp duty vs registration, HRA rent receipts, security deposit refunds, and notice periods answered in 8 clear Q&As.",
    h1: "Rent Agreement FAQ: 8 Landlord & Tenant Q&As",
    intro: "Clear rental agreements protect landlords and tenants on security deposits, notice periods, maintenance, and HRA tax documentation.",
    questions: [
      { question: "Why are residential rent agreements in India often drafted for 11 months?", answer: "Under Section 17 of the Registration Act, leases of 12 months or longer require mandatory sub-registrar registration and higher stamp duty; 11-month terms rely on leave-and-license or simple notarized agreements." },
      { question: "What must every residential rental agreement include?", answer: "Landlord and tenant full ID details, property address, monthly rent, due date, security deposit amount, lock-in period, notice period (typically 1–2 months), and maintenance split." },
      { question: "Who pays stamp duty on a rent agreement?", answer: "Depending on mutual negotiation and state norms, the tenant often bears stamp paper costs or both parties split registration fees equally—specify this cleanly in the agreement." },
      { question: "Can a tenant claim HRA using a rent agreement and rent receipts?", answer: "Yes—salaried employees claiming House Rent Allowance (HRA) typically submit signed rent receipts along with the rental agreement (plus landlord PAN if annual rent exceeds ₹1,00,000)." },
      { question: "How should security deposit deductions work on move-out?", answer: "List pre-existing property condition via a move-in checklist and specify that the landlord refunds the deposit within 15–30 days after deducting verified unpaid bills or repair costs beyond normal wear." },
      { question: "What is a lock-in period in a lease?", answer: "An agreed initial period (such as 6 months) during which neither party may terminate casually without forfeiting deposit or compensating rent for remaining lock-in months." },
      { question: "How much can a landlord increase rent on renewal?", answer: "Most Indian residential leases specify an annual 5% to 10% escalation cap upon mutual renewal, giving tenants predictable housing costs." },
      { question: "Where can I create rent receipts or rental agreements?", answer: "Preview Templix AI's Rental Agreement and Rent Receipt for HRA templates online, then sign in to customize and export clean PDF or Word copies." },
    ],
    internalLinks: [
      { text: "Rental Agreement Template", href: "/en/templates/contracts/rental-agreement" },
      { text: "Rent Receipt for HRA Template", href: "/en/templates/invoices/rent-receipt" },
      { text: "11-Month Rent Agreement Guide", href: "/en/blog/11-month-rent-agreement" },
    ],
    relatedFaqs: ["contract-faqs", "invoice-vs-receipt-faqs", "mou-faqs"],
  },
  {
    slug: "scope-creep-faqs",
    metaTitle: "Scope Creep FAQ: How to Prevent Overruns",
    metaDescription: "Identify scope creep early, write tighter project exclusions, price change orders fairly, and keep clients happy without unpaid extra work. 8 answers.",
    h1: "Scope Creep FAQ: 8 Ways to Prevent Scope Creep",
    intro: "Scope creep silently destroys project margins when unapproved tasks slip in without budget or timeline updates. Here is how teams stop it early.",
    questions: [
      { question: "What is scope creep?", answer: "Scope creep happens when additional features, revisions, or deliverables get added after project kickoff without corresponding adjustments to fee, schedule, or written approval." },
      { question: "What causes scope creep in client projects?", answer: "Vague deliverables, missing revision caps, informal chat requests bypassing project trackers, and skipping a written 'Out of Scope' section at kickoff." },
      { question: "How should contracts or proposals prevent scope creep upfront?", answer: "Include concrete deliverable quantities (for example, 'up to 5 pages' and '2 revision rounds') plus an explicit 'Exclusions' list in your Statement of Work." },
      { question: "How do I respond politely when a client asks for extra work?", answer: "Validate the idea first, confirm it falls outside current SOW phase 1, and send a quick Change Order showing options: add to Phase 2 or approve an extra fixed fee/hours." },
      { question: "Should I track minor requests too?", answer: "Yes—even 20-minute tweaks compound across weeks. Log every request transparently so clients see accumulated value rather than surprising them mid-project." },
      { question: "What is a Change Order (or Change Request)?", answer: "A short signed addendum describing added tasks, updated delivery dates, and incremental cost before work starts on out-of-scope requests." },
      { question: "Do milestone payments reduce scope creep risk?", answer: "Yes—tying payments to milestone approvals forces clear sign-offs before moving into the next stage instead of drifting indefinitely toward launch." },
      { question: "What templates help freelancers lock project scope?", answer: "Pair Templix AI's Freelance Service Agreement with a structured Business Proposal or Project Proposal to document deliverables, revision limits, and milestones." },
    ],
    internalLinks: [
      { text: "Statement of Work FAQ", href: "/en/faq/statement-of-work-faqs" },
      { text: "Freelance Service Agreement", href: "/en/templates/contracts/freelance-agreement" },
      { text: "Freelance Contract FAQ", href: "/en/faq/freelance-contract-faqs" },
    ],
    relatedFaqs: ["statement-of-work-faqs", "freelance-contract-faqs", "retainer-agreement-faqs"],
  },
  {
    slug: "invoice-vs-receipt-faqs",
    metaTitle: "Invoice vs Receipt FAQ: Differences & Uses",
    metaDescription: "Learn when to issue an invoice vs a receipt, whether a paid invoice counts as proof of payment, accounting records, and tax rules in 8 Q&As.",
    h1: "Invoice vs Receipt FAQ: 8 Clear Answers",
    intro: "Invoices and receipts look similar, yet they sit on opposite sides of a transaction—one requests payment while the other confirms money arrived.",
    questions: [
      { question: "What is the main difference between an invoice and a receipt?", answer: "An invoice is issued before payment to request money owed and itemize net terms; a receipt is issued after payment as formal proof that funds were settled." },
      { question: "Can an invoice also act as a receipt?", answer: "Only if updated and stamped 'PAID' showing exact payment date, method (card, wire, UPI), and remaining balance $0.00—though dedicated receipts are cleaner for accounting." },
      { question: "Who creates an invoice vs a receipt?", answer: "In both cases the seller/service provider issues the document: the invoice creates the receivable before payment, and the receipt closes it once paid." },
      { question: "Does a receipt have to show tax details like an invoice?", answer: "Commercial B2B tax compliance typically relies on the Tax Invoice (showing GSTIN/VAT ID); a receipt primarily records transaction amount, date, payer, and settlement method." },
      { question: "When should landlords issue a rent receipt instead of an invoice?", answer: "Landlords issue monthly rent receipts immediately after receiving rent so salaried tenants can file HRA exemptions and keep proof of payment." },
      { question: "What if a client makes a partial deposit payment?", answer: "Issue a Deposit Receipt for the partial payment received and display 'Deposit Paid' minus total on the subsequent progress or final balance invoice." },
      { question: "How long should businesses retain invoices and receipts?", answer: "Most tax agencies expect 5 to 7 years of clean digital backups linking customer invoices with bank deposits and payment receipts." },
      { question: "Which Templix AI templates help with invoices and receipts?", answer: "Explore Templix AI's Blank Invoice, Simple Invoice, and Rent Receipt templates to preview clean layouts online and sign in to export PDF or Word." },
    ],
    internalLinks: [
      { text: "Invoice vs Receipt Guide", href: "/en/blog/invoice-vs-receipt" },
      { text: "Rent Receipt Template", href: "/en/templates/invoices/rent-receipt" },
      { text: "Invoice FAQ", href: "/en/faq/invoice-faqs" },
    ],
    relatedFaqs: ["invoice-faqs", "freelance-invoice-faqs", "credit-note-faqs"],
  },
  {
    slug: "recommendation-letter-faqs",
    metaTitle: "Recommendation Letter FAQ: Format & Tips",
    metaDescription: "Who to ask for a recommendation letter, what specific stories to include, structure, length, and email follow-up etiquette answered in 8 clear Q&As.",
    h1: "Letter of Recommendation FAQ: 8 Key Questions",
    intro: "A specific, evidence-backed recommendation letter strengthens job, scholarship, and graduate applications far beyond generic praise.",
    questions: [
      { question: "What is a letter of recommendation?", answer: "A formal endorsement written by a manager, professor, or client attesting to your performance, character, project results, and suitability for a role or academic program." },
      { question: "Who makes the strongest recommender?", answer: "Choose someone who supervised your work directly—a team lead, manager, research advisor, or recurring client—who can cite concrete projects rather than titles alone." },
      { question: "How long should a letter of recommendation be?", answer: "Standard recommendation letters fit cleanly on one page (around 300 to 450 words), balancing an opening relationship intro with two concrete achievement stories." },
      { question: "What sections belong in every recommendation letter?", answer: "Date and recipient greeting, how you know the candidate and how long, 2–3 specific quantified accomplishments, work ethic traits, clear endorsement, and contact details." },
      { question: "What is the difference between a recommendation letter and a reference letter?", answer: "A recommendation letter is usually tailored and sent directly toward a specific job or university application; a general reference letter can address broader 'To Whom It May Concern' skills." },
      { question: "How far in advance should I request a recommendation letter?", answer: "Ask at least 2 to 3 weeks ahead of your deadline, sharing your updated resume, target role summary, and 2–3 reminders of key projects you collaborated on." },
      { question: "Is it acceptable to provide a draft or bullet points to the writer?", answer: "Providing concise bullet reminders of shared achievements is helpful and common—just let the recommender customize voice and final endorsement sincerely." },
      { question: "Where can I find a clean Recommendation Letter format?", answer: "Preview Templix AI's Recommendation Letter and Internship Recommendation Letter templates online, then sign in to customize letterhead and export PDF or Word." },
    ],
    internalLinks: [
      { text: "Recommendation Letter Template", href: "/en/templates/letters/recommendation-letter" },
      { text: "How to Write a Recommendation Letter", href: "/en/blog/how-to-write-a-letter-of-recommendation" },
      { text: "Experience Letter FAQ", href: "/en/faq/experience-letter-faqs" },
    ],
    relatedFaqs: ["cover-letter-faqs", "resume-faqs", "experience-letter-faqs"],
  },
];

import { INDIVIDUAL_FAQS, IndividualFAQ, getIndividualFaq } from "./faq-individual";

export interface ExtendedFAQTopic extends FAQTopic {
  category?: string;
  contentHtml?: string;
}

function adaptIndividualToTopic(ind: IndividualFAQ): ExtendedFAQTopic {
  return {
    slug: ind.slug,
    category: ind.category,
    metaTitle: ind.metaTitle,
    metaDescription: ind.metaDescription,
    h1: ind.h1,
    intro: ind.summary,
    questions: [
      {
        question: ind.question,
        answer: ind.summary,
      },
    ],
    internalLinks: ind.internalLinks,
    relatedFaqs: ind.relatedFaqSlugs,
    contentHtml: ind.contentHtml,
  };
}

// ── Combined Slugs & Lookup ───────────────────────────────────────────────────

/** All FAQ topic slugs — includes topic clusters and 150 individual FAQ pages */
export const FAQ_TOPIC_SLUGS: string[] = [
  ...faqTopics.map((t) => t.slug),
  ...INDIVIDUAL_FAQS.map((f) => f.slug),
];

/** Get a single FAQ topic by slug (checks topic clusters + individual FAQs) */
export function getFaqTopic(slug: string): ExtendedFAQTopic | undefined {
  const cluster = faqTopics.find((t) => t.slug === slug);
  if (cluster) return cluster;

  const ind = getIndividualFaq(slug);
  if (ind) return adaptIndividualToTopic(ind);

  return undefined;
}

/** Get all FAQ topics (for listing page) */
export function getAllFaqTopics(): FAQTopic[] {
  return faqTopics;
}

/** Generate a FAQPage JSON-LD schema for a given topic */
export function getFaqTopicSchema(topic: FAQTopic): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: topic.questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

