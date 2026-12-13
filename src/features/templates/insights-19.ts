import type { TemplateInsight } from "./template-insights-types";

// Batch 19: bespoke expert insights covering all 8 Wave 7 high-demand templates
// (preserving 100% active canonical template insight coverage).
export const insights19: Record<string, TemplateInsight> = {
  "llc-operating-agreement": {
    heading: "Preventing member deadlocks with explicit voting thresholds and buyout rules",
    paragraphs: [
      "Even single-member and friendly two-founder LLCs benefit from adopting a signed Operating Agreement immediately after Articles of Organization clear state filing. Banks routinely demand a signed operating agreement to open business checking accounts, and separating ordinary majority decisions (>50%) from major unanimous votes (selling company assets, admitting new members, or taking loans above $25,000) prevents operational gridlock.",
      "Specify clearly how quarterly tax distributions are allocated alongside profit percentages so inactive members never face surprise phantom-income tax liabilities, and lock down a 60-day Right of First Refusal valuation method before any founder exits.",
    ],
  },
  "service-level-agreement": {
    heading: "Tying uptime targets, P1–P4 response times, and service credits cleanly",
    paragraphs: [
      "An enforceable Service Level Agreement defines measurable uptime math (for example, 99.90% equals 43.2 minutes maximum unscheduled downtime per 30-day calendar month) alongside scheduled Sunday maintenance exclusions so routine database patches never trigger SLA penalties.",
      "Separate Critical (P1: production offline, 15-minute response) from Normal (P3: 4 business hours) tickets, state explicit SLA credit caps (typically 10%–25% of that month's recurring fee applied as an invoice credit rather than cash refund), and require written credit claims within 15 days of billing close.",
    ],
  },
  "home-remodeling-contract": {
    heading: "Protecting contractors and homeowners with draw milestones and written change orders",
    paragraphs: [
      "Residential kitchen, bath, and addition disputes stem overwhelmingly from verbal mid-project upgrades or front-loaded deposit demands. Anchoring progress draws to verifiable inspection passes (rough-in municipal inspection, cabinet installation, final punch-list completion) keeps cash flow fair for licensed contractors while giving homeowners transparent leverage.",
      "Always include contractor license registration details, clarify which party pays building permit fees, mandate signed priced change orders before modifying electrical or plumbing runs, and include applicable residential cooling-off cancellation notices.",
    ],
  },
  "statement-of-work-template": {
    heading: "Eliminating scope creep with UAT acceptance windows and explicit exclusions",
    paragraphs: [
      "Unlike a reusable Master Service Agreement that covers legal liability and confidentiality broadly, each Statement of Work (SOW) pins exact deliverables, week-by-week delivery milestones, and fixed billing triggers for an individual project engagement.",
      "Always pair tangible deliverable lists with a five-business-day User Acceptance Testing (UAT) sign-off clause stating that uncontested deliveries auto-approve at window close, plus a clear Out-of-Scope Exclusions paragraph covering third-party data cleanup, ongoing hosting retainers, or additional design revisions.",
    ],
  },
  "contractor-estimate-template": {
    heading: "Separating rough allowances, valid-until expiry windows, and concealed conditions",
    paragraphs: [
      "Material lumber, copper, and electrical prices fluctuate quickly, so every contractor estimate should prominently carry a 15-to-30-day 'Valid Until' expiration date alongside an explicit concealed-damage disclaimer covering subfloor rot, hidden knob-and-tube wiring, or structural surprises uncovered after demolition.",
      "Break labor hours, framing materials, debris haul-off, and municipal permit allowances into crisp rows so homeowners compare apples-to-apples honestly rather than wondering how a lump-sum estimate was priced.",
    ],
  },
  "progress-billing-invoice": {
    heading: "Tracking schedule-of-values completion percentages across multi-month builds",
    paragraphs: [
      "Multi-month residential builds and commercial tenant fit-outs rely on standardized Schedule of Values progress applications (Pay App #1, #2, #3) showing each trade's scheduled value, % completed to date, prior draws already certified, and this period's exact net draw amount.",
      "Cross-reference each progress billing statement to the original contract sum so owner finance teams see remaining contract balance immediately, and pair disbursement with a matching Conditional Lien Waiver.",
    ],
  },
  "time-and-materials-invoice": {
    heading: "Auditing technician hours, cost-plus material tickets, and equipment rates cleanly",
    paragraphs: [
      "Emergency repairs, custom retrofits, and investigative troubleshooting cannot be safely flat-bid upfront, making transparent Time & Materials (T&M) invoices essential for commercial clients and property managers. Group lead technician hours separately from apprentice rates, show parts at wholesale cost plus markup clearly, and cite the authorized Work Order reference number.",
      "Archiving copies of wholesale parts receipts alongside field time logs removes accounts-payable disputes and speeds up Net 14 settlement.",
    ],
  },
  "salary-increment-letter": {
    heading: "Documenting effective payroll dates, revised compensation tables, and confidentiality",
    paragraphs: [
      "Clear compensation revision letters motivate top performers and establish clean payroll audit trails by stating the exact effective date, prior gross annual package, percentage increment, and updated compensation figure side by side.",
      "Pair quantitative appraisal recognition (projects delivered, SLA improvements, or leadership scope) with explicit confirmation that existing benefits, notice terms, and workplace policies remain in force—and mark the notice Private & Confidential between the employee and HR.",
    ],
  },
};
