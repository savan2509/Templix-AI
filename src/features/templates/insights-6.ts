import type { TemplateInsight } from "./template-insights-types";

// Batch 6: expert H2 information-gain sections covering Word/Excel/Google Docs/Sheets
// invoice formats, high-demand trade/B2B invoices, and high-intent commercial contracts.
export const insights6: Record<string, TemplateInsight> = {
  "invoice-template-word": {
    heading: "When an editable Word (.docx) invoice outperforms static files",
    paragraphs: [
      "Small service businesses and consultants often prefer Word (.docx) invoices when a client asks for custom cover paragraphs, compliance notes, or project narrative directly above the line-item table. Unlike locked layouts, a Word export preserves editable typography and company letterhead formatting so finance staff can tweak PO references without rebuilding the page.",
      "Before sending an editable Word invoice externally, always save and attach a final PDF copy alongside your internal .docx archive so figures cannot shift across different desktop fonts or printer margins.",
    ],
  },
  "invoice-template-excel": {
    heading: "Preventing spreadsheet formula breaks in Excel invoice billing",
    paragraphs: [
      "Microsoft Excel remains a staple for multi-line quantities, fractional hourly billing, and bulk wholesale SKU lists. However, manual spreadsheet copying commonly breaks SUM ranges or tax multipliers when inserting new rows. Verifying subtotal formulas and rounding rules before issuing avoids embarrassing underbilling or client rejections.",
      "Use this live preview to confirm exact row-by-row math, then download clean DOCX or print-ready PDF copies alongside your bookkeeping workbook.",
    ],
  },
  "invoice-template-google-sheets": {
    heading: "Collaborative cloud billing workflows with Google Sheets",
    paragraphs: [
      "Distributed operations and bookkeeping teams frequently coordinate billable entries in Google Sheets before generating final customer PDFs. Keeping standardized column headers—description, quantity or hours, unit rate, and taxable flag—lets teams reconcile weekly project trackers into client invoices with zero retyping.",
      "Lock header rows and currency formulas in shared sheets and distribute final invoices as immutable PDFs with sequential invoice numbers for clean audit trails.",
    ],
  },
  "invoice-template-google-docs": {
    heading: "Clean letterhead layout and fast PDF distribution from Google Docs",
    paragraphs: [
      "Google Docs invoice layouts excel for solo creators, tutors, and boutique consultants who manage correspondence and contracts inside Google Drive. Clear visual hierarchy—placing invoice ID, due date, and Total Due in the top third—helps busy clients approve payments quickly on mobile or desktop.",
      "Always include explicit ACH routing or payment link instructions in the bottom footer so clients never have to reply asking how to remit payment.",
    ],
  },
  "invoice-free-template": {
    heading: "The five mandatory blocks every free commercial invoice needs",
    paragraphs: [
      "Even simple zero-fee invoices must satisfy tax auditors and corporate accounts payable teams: a unique sequential invoice ID, seller and buyer legal names, itemized work descriptions with quantities and rates, clear tax breakdown where applicable, and an unambiguous due date.",
      "Replacing vague descriptions like 'Consulting Services' with dated deliverables and PO references drastically reduces AP hold times.",
    ],
  },
  "invoice-simple": {
    heading: "Keeping a one-page flat-fee invoice crisp and dispute-free",
    paragraphs: [
      "A simple invoice removes visual clutter for straightforward fixed-price projects, coaching sessions, or one-time maintenance jobs. Limiting the table to three to five concise deliverables makes total cost instantly scannable on mobile screens.",
      "Pair Net 7 or Due Upon Receipt payment wording with your preferred bank transfer or card details to encourage same-day settlement.",
    ],
  },
  "invoice-gst-standard": {
    heading: "CGST + SGST versus IGST rules on Indian GST tax invoices",
    paragraphs: [
      "Under India's GST framework, intra-state B2B or B2C supplies split tax equally into CGST and SGST, whereas inter-state supplies and exports charge combined IGST based on Place of Supply state codes. Listing both supplier and customer 15-digit GSTINs alongside HSN/SAC classification codes protects your buyer's Input Tax Credit (ITC) claims in GSTR-2B reconciliation.",
      "Ensure the taxable value, tax rate slab, and total in figures match strictly before filing monthly GSTR-1 returns.",
    ],
  },
  "invoice-tax-standard": {
    heading: "Separating taxable products from exempt labor on sales tax invoices",
    paragraphs: [
      "Across many US states and international VAT regimes, physical parts and software licenses are taxed differently from exempt consulting or installation labor. Itemizing taxable versus non-taxable subtotals keeps sales tax reporting accurate and prevents overcharging customers on exempt services.",
      "Include your sales tax permit or VAT registration number near the seller block for corporate procurement compliance.",
    ],
  },
  "invoice-subscription-saas": {
    heading: "Seat proration, billing cycles, and API overage clarity for SaaS billing",
    paragraphs: [
      "Recurring SaaS invoices are frequently audited by IT finance departments tracking unused licenses and mid-month seat upgrades. Showing exact subscription tier, service dates (e.g., July 1–July 31), prorated mid-cycle additions, and metered API usage separately prevents support tickets.",
      "Attach annual renewal notice dates and master agreement IDs so enterprise renewals flow smoothly through procurement.",
    ],
  },
  "invoice-virtual-assistant": {
    heading: "Retainer hour blocks, rollover caps, and timezone transparency",
    paragraphs: [
      "Virtual assistants often operate across international timezones on weekly or monthly hour blocks. Documenting the contracted retainer hours, actual logged tasks, and any pre-approved rollover or overage hours gives remote founders instant confidence.",
      "Note currency denomination (USD, GBP, EUR, INR) and Wise/ACH remittance details clearly to minimize cross-border conversion surprises.",
    ],
  },
  "invoice-bookkeeper": {
    heading: "Monthly book-close retainers versus historical cleanup fees",
    paragraphs: [
      "Bookkeeping engagements commonly split predictable monthly bank reconciliations from one-off catch-up cleanup or year-end 1099 preparation. Separating base monthly close packages from payroll run tiers or CPA tax-prep coordination avoids client pushback.",
      "List the exact accounting period closed (for example, 'June 2026 Ledger Close & P&L Review') right inside each line description.",
    ],
  },
  "invoice-commercial-shipping": {
    heading: "HS tariff codes, Incoterms, and customs valuation compliance",
    paragraphs: [
      "International commercial shipping invoices serve as primary legal documentation for customs brokers clearing cross-border freight. Including accurate 6-to-10-digit HS tariff codes, country of origin, unit weights, currency, and explicit Incoterms (EXW, FOB, CIF, DDP) prevents costly port holds.",
      "Verify exporter EIN/EORI/IEC numbers, consignee phone contacts, and package counts match the accompanying packing slip.",
    ],
  },
  "invoice-subcontractor-construction": {
    heading: "Progress billing schedules, 10% retainage, and lien waiver packets",
    paragraphs: [
      "Trade subcontractors rarely receive full contract payment in a single check. Structuring invoices with total completed contract value to date, less held retainage (typically 5%–10%) and prior billed draws, matches standard general contractor pay-application review.",
      "Always attach an executed Conditional Lien Waiver covering the exact billing cutoff date when submitting your progress draw.",
    ],
  },
  "invoice-construction": {
    heading: "Managing stage draws, material allowances, and approved change orders",
    paragraphs: [
      "Construction invoicing bridges lender draws, owner allowances, and site milestone sign-offs. Clearly separating foundation/framing stages, material pass-through allowances, and numbered signed Change Orders keeps residential and commercial build budgets transparent.",
      "Record contractor license numbers, property permit numbers, and retention release terms explicitly near the bottom summary.",
    ],
  },
  "invoice-it-services": {
    heading: "Separating managed MSP endpoint fees from hardware pass-throughs",
    paragraphs: [
      "Managed IT service providers frequently combine per-seat monthly cybersecurity/RMM monitoring with project labor and firewall or workstation hardware sales. Separating recurring endpoint counts from taxable hardware SKUs and emergency after-hours tickets clarifies CFO IT spend.",
      "Reference ticket IDs or remote support dates alongside SLA response windows for fast enterprise approval.",
    ],
  },
  "invoice-interior-design": {
    heading: "Purchasing trade commissions versus flat design milestone fees",
    paragraphs: [
      "Interior design studios juggle concept design retainers, hourly site supervision, and bespoke furniture/trade purchasing (FF&E). Separating design hours from procured furnishings with trade freight and installation crating keeps sales-tax obligations clean.",
      "Include vendor lead-time notes and warehouse receiving fees directly inside item descriptions.",
    ],
  },
  "invoice-solar-installation": {
    heading: "Itemizing kW array hardware, inverters, permits, and interconnection",
    paragraphs: [
      "Solar EPC contractors work with customers claiming clean-energy tax credits or bank financing that scrutinize eligible equipment vs structural work. Itemizing panel wattage, hybrid inverter models, racking hardware, permitting, and licensed electrical labor supports lender and tax documentation.",
      "State milestone draws cleanly between contract signing, equipment delivery, municipal inspection, and PTO grid connection.",
    ],
  },
  "invoice-pest-control": {
    heading: "Quarterly barrier treatments, termite bonds, and service logs",
    paragraphs: [
      "Residential and commercial pest control invoices satisfy health inspectors and property owners when they list exact serviced zones, treatment frequencies, and renewal dates on annual termite protection warranties.",
      "Separate initial heavy cleanout fees from lower ongoing quarterly preventive visits so recurring autopay clients see transparent value.",
    ],
  },
  "invoice-security-services": {
    heading: "Guarding shift hours, holiday overtime multipliers, and patrol fees",
    paragraphs: [
      "Physical security and event patrol invoices depend on verifiable guard log sheets and post coverage hours. Listing shift dates, armed vs unarmed hourly rates, holiday premiums, and patrol vehicle surcharges prevents client billing disputes.",
      "Include state private security agency license identifiers and site supervisor points of contact in the header.",
    ],
  },
  "invoice-payment-reminder": {
    heading: "Writing firm past-due invoice reminders that preserve client goodwill",
    paragraphs: [
      "Chasing overdue receivables starts with making it effortless for the client's accounts payable team to pay today. Reference the original invoice number, issue date, days past due, and remaining open balance while offering one-click bank or card details.",
      "At 7 days past due use a courteous nudge; at 30+ days note applicable contractual late-fee schedules and pause non-critical work politely.",
    ],
  },
  "invoice-architect": {
    heading: "Billing across schematic design, permitting, and construction admin",
    paragraphs: [
      "Architectural firms traditionally bill in standardized phases—Schematic Design (15%), Design Development (20%), Construction Documents (40%), Permitting/Bidding (5%), and Construction Administration (20%). Showing phase completion percentages alongside reimbursable print/courier expenses speeds client draw approvals.",
      "Include state architect registration credentials and project permit references on every phase invoice.",
    ],
  },
  "invoice-real-estate-commission": {
    heading: "Escrow closing instructions, MLS listing IDs, and split clarity",
    paragraphs: [
      "Real estate brokerage commission invoices are routed directly to title and escrow closing officers days before settlement. Listing the exact property address, MLS reference, gross commission percentage, brokerage split, and wire instructions prevents closing-table delays.",
      "Verify closing agent contact details and seller/buyer credit adjustments match the ALTA settlement statement.",
    ],
  },
  "invoice-digital-agency": {
    heading: "Keep paid media ad spend distinct from agency management retainers",
    paragraphs: [
      "Performance marketing agencies run into margin confusion whenever pass-through Google or Meta ad budgets blend into creative and strategy retainers. Splitting ad media pass-through lines from monthly management retainers keeps client P&Ls clear and avoids tax confusion.",
      "Reference active campaign months, landing-page sprints, and analytics deliverable links cleanly inside item rows.",
    ],
  },
  "invoice-retail-store": {
    heading: "SKU itemization, sales tax precision, and 30-day return disclosures",
    paragraphs: [
      "Retail sales invoices act as both proof of purchase for warranty support and accounting documentation for business buyers. Printing clear SKU codes, unit quantities, applied promotional discounts, sales tax, and exchange policy terms prevents counter friction.",
      "Match invoice dates and serial numbers closely when selling high-ticket electronics or appliances.",
    ],
  },
  "sales-contract": {
    heading: "Title transfer timing, delivery risk, and inspection cure windows",
    paragraphs: [
      "A solid commercial sales contract defines exactly when ownership title and transit risk pass from seller to buyer—whether at factory dock (EXW/FOB Origin) or upon signed warehouse delivery (FOB Destination). Explicitly stating a 5-to-10-day inspection window for damaged units eliminates ambiguous warranty claims.",
      "Pair deposit schedules and late-payment interest terms with clear governing state law for enforcement.",
    ],
  },
  "non-compete-agreement": {
    heading: "Enforceability guardrails: narrow geography, role scope, and duration",
    paragraphs: [
      "Courts routinely strike down overly broad non-compete covenants that ban former staff or sellers from earning a livelihood altogether. Limiting restricted activities specifically to competing product niches, reasonable mileage/regional markets, and short durations (6–24 months) increases enforceability where state law permits.",
      "Notice that several states restrict employee non-competes entirely; always verify local employment statutes and pair with strong confidentiality/non-solicitation clauses.",
    ],
  },
  "severance-agreement": {
    heading: "Wait periods, lump-sum payouts, and property return checklists",
    paragraphs: [
      "A clear separation or severance agreement outlines the final salary check separately from discretionary severance pay, unused PTO treatment, and COBRA health benefit elections. Giving departing employees statutory review windows (such as OWBPA 21-day consideration and 7-day revocation periods where applicable) protects release validity.",
      "List exact company laptops, security badges, and repository access revocations before releasing lump-sum funds.",
    ],
  },
  "memorandum-of-understanding": {
    heading: "Distinguishing non-binding strategic intent from binding confidentiality",
    paragraphs: [
      "Organizations sign an MOU to record shared pilot goals, co-marketing responsibilities, or joint grant roles before drafting heavy definitive contracts. Explicitly naming which clauses are non-binding statements of intent versus binding confidentiality, IP ownership, and expense clauses prevents accidental contractual lock-in.",
      "Include a target sunset date (e.g., 90 days) to convert successful pilots into full master agreements.",
    ],
  },
  "property-management-agreement": {
    heading: "Management commission splits, maintenance thresholds, and owner reserves",
    paragraphs: [
      "Clear residential or commercial property management agreements spell out ongoing monthly rent commission percentages separately from tenant-placement fees and lease-renewal bonuses. Setting a pre-approved maintenance cap (often $300–$500 per repair) empowers managers to handle urgent plumbing or HVAC fixes without calling owners at midnight.",
      "Document separate trust escrow handling for security deposits and monthly owner disbursement cutoff dates.",
    ],
  },
  "retainer-agreement": {
    heading: "Standby capacity pricing, hour rollovers, and out-of-scope rates",
    paragraphs: [
      "Consulting, legal, and agency retainers work smoothly only when both sides agree whether unused monthly hours expire ('use-it-or-lose-it') or partially roll over for one cycle. Defining reserved priority response SLAs justifies ongoing retainer payments even during lighter months.",
      "Specify discounted or standard hourly rates for urgent projects that exceed the monthly hour cap.",
    ],
  },
  "cofounder-agreement": {
    heading: "4-year equity vesting, 1-year cliffs, and prior IP assignment protection",
    paragraphs: [
      "Early startup teams avoid catastrophic deadlocks by putting a standard 4-year vesting schedule with a 1-year cliff into writing before launch—ensuring no departed co-founder keeps huge unworked equity. Full assignment of pre-incorporation code, domains, and trademarks protects future seed investors during diligence.",
      "Document decision tie-breakers, founder salary triggers post-funding, and buyback pricing clearly upfront.",
    ],
  },
  "saas-subscription-agreement": {
    heading: "Uptime SLA credits, data ownership, and auto-renewal notice windows",
    paragraphs: [
      "B2B software procurement reviews focus heavily on customer data ownership, SOC2/GDPR security duties, limitation-of-liability caps (commonly 12 months of fees paid), and 30-to-60-day renewal opt-out notice periods.",
      "Attaching explicit support response tiers and service-credit remedies builds enterprise buyer confidence.",
    ],
  },
  "equipment-rental-agreement": {
    heading: "Pre-pickup condition logs, damage waivers, and late-return daily rates",
    paragraphs: [
      "Construction, AV, and medical equipment rentals require crystal-clear condition checklists signed at dispatch and return so wear-and-tear stays separate from impact damage. Specifying operator responsibility, refueling charges, and daily overtime holdover penalties protects fleet availability.",
      "Require general liability certificates of insurance (COI) naming the equipment owner as loss payee for high-value machinery.",
    ],
  },
  "software-license-agreement": {
    heading: "Named-seat versus enterprise licensing, updates, and IP warranties",
    paragraphs: [
      "Licensing proprietary software requires clarifying whether rights are perpetual or term-limited, node-locked or concurrent seat-based, and whether source code modifications or reverse engineering are strictly prohibited.",
      "Include third-party open-source attribution disclosures and clear maintenance patch windows.",
    ],
  },
};
