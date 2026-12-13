import type { TemplateInsight } from "./template-insights-types";

// Batch 8: expert H2 information-gain sections across field-service work orders,
// commercial receipts/statements, specialized industry invoices, and quotations.
export const insights8: Record<string, TemplateInsight> = {
  "plumbing-work-order": {
    heading: "Using pre-work plumbing authorization to prevent invoice pushback",
    paragraphs: [
      "Emergency leak detection and shut-off valve replacements move quickly on-site, which often leads to sticker shock if homeowners only see totals after repairs finish. A signed plumbing work order documents reported symptoms, diagnostic camera checks, copper or PEX part swaps, and estimated labor hours upfront.",
      "List master plumber licensing numbers, crawlspace access assumptions, and distinct parts vs workmanship warranty windows clearly before turning the work order into a final paid invoice.",
    ],
  },
  "hvac-work-order": {
    heading: "Recording refrigerant readings, tonnage, and seasonal inspection checks",
    paragraphs: [
      "HVAC technicians protect customer relationships and equipment warranties when every field work order records condenser/air-handler serial numbers, refrigerant subcooling pressures, capacitor readings, and coil inspections alongside diagnostic and replacement fees.",
      "Separating manufacturer-covered parts from trip diagnostics and installation labor helps property managers approve commercial multi-unit tickets fast.",
    ],
  },
  "maintenance-work-order": {
    heading: "Preventive building inspections versus corrective repair callouts",
    paragraphs: [
      "Facility teams and HOA supervisors rely on standardized maintenance work orders to separate scheduled quarterly preventive tasks from urgent tenant work requests. Including Priority level, asset location, technician sign-off, and completion photos streamlines annual capital budgeting.",
      "Attach exact part SKU receipts and time-in/time-out logs directly to the job ticket for property owner billing reconciliation.",
    ],
  },
  "packing-slip-template": {
    heading: "Preventing receiving dock disputes with clear ordered vs shipped counts",
    paragraphs: [
      "Shipping pricing does not belong on blind dropship packing slips, whereas exact SKU numbers, carton weights, quantities ordered vs shipped, and explicit backorder ETAs are essential at warehouse receiving docks. Clear variance flagging avoids blanket invoice holds.",
      "Reference purchase order numbers prominently so dock staff match incoming cartons straight to open POs without unboxing delays.",
    ],
  },
  "cash-payment-receipt": {
    heading: "Instant audit trail for cash, Zelle, UPI, and field check collections",
    paragraphs: [
      "Whenever customers settle balances using physical cash, certified check, UPI, or instant bank transfer on completion, both buyer and seller need contemporaneous proof. Recording invoice cross-reference, payment method, received sum, remaining balance ($0.00 Paid in Full), and receiver name prevents double-billing.",
      "Issue copies electronically the same afternoon alongside sequential receipt numbers for clean cash-basis reconciliation.",
    ],
  },
  "statement-of-account": {
    heading: "How monthly A/R statements cut past-due aging past 30 days",
    paragraphs: [
      "Corporate accounts payable clerks process weekly payment runs by open statement rather than hunting across scattered emailed PDFs. Sending a unified Statement of Account listing invoice dates, individual invoice IDs, aging buckets (Current, 15 Days, 30+ Days Past Due), credits applied, and one summary balance prompts complete multi-invoice settlement.",
      "Pair monthly statements on the 1st and 15th with unambiguous ACH/wire instructions and a direct A/R email line.",
    ],
  },
  "donation-receipt-template": {
    heading: "Meeting IRS Section 170(f)(8) contemporaneous charitable receipt rules",
    paragraphs: [
      "In the United States, single charitable donations of $250 or more require written donor substantiation before tax filing, explicitly naming the 501(c)(3) charity, EIN, donation date, monetary sum, and whether any goods or event benefits were provided in return.",
      "Using consistent campaign fund designations inside receipts also simplifies restricted-grant reporting at fiscal year-end.",
    ],
  },
  "security-deposit-receipt": {
    heading: "Separating escrow deposit proofs from ongoing monthly rent ledgers",
    paragraphs: [
      "Many state and municipal landlord-tenant laws require landlords to disclose exact bank escrow locations and treat refundable security deposits separately from monthly rent income. Issuing a signed move-in deposit receipt anchored to lease dates and joint condition checklists removes end-of-lease ambiguity.",
      "Clarify statutory move-out inspection timelines (14 to 45 days depending on jurisdiction) clearly inside the receipt terms.",
    ],
  },
  "delivery-challan": {
    heading: "Tax-free stock transfers, job-work movement, and consignee sign-off",
    paragraphs: [
      "In Indian GST and global manufacturing workflows, goods often move between warehouses, job-work subcontractors, or customer approval sites before final tax invoicing. A Delivery Challan records HSN classifications, vehicle/driver IDs, approximate value, and 'Returnable / Non-Sale Movement' status cleanly.",
      "Collect stamped recipient signatures at delivery so short-shipped carton claims can never arise weeks later.",
    ],
  },
  "invoice-tutoring": {
    heading: "Structuring pre-paid lesson packages vs weekly session logs for parents",
    paragraphs: [
      "Academic tutors and test-prep instructors run smoother billing when invoices show exact dates tutored, student subject focus, hourly session durations, and cancellation policy reminders (such as 24-hour reschedule notice).",
      "For monthly families buying 8-hour prep blocks upfront, note remaining session credits clearly near the summary notes.",
    ],
  },
  "invoice-daycare": {
    heading: "Dependent care FSA tax IDs, sibling discounts, and attendance periods",
    paragraphs: [
      "Working parents rely on childcare invoices for Dependent Care FSA reimbursements and annual child-care tax credits. Displaying the facility's Federal EIN/Tax ID, licensed care dates, child name, weekly tuition rate, and extended-hours charges saves administrative follow-ups.",
      "State late pickup per-minute fees transparently so policies remain consistent across enrolled families.",
    ],
  },
  "invoice-restaurant": {
    heading: "Itemizing corporate buyouts, service gratuities, and beverage sales tax",
    paragraphs: [
      "Corporate dining buyouts, private event catering tabs, and hospitality vendor billing must separate food totals, bar packages, room minimums, mandatory hospitality service charges, and distinct food/liquor sales tax rates cleanly.",
      "Include gratuity calculation rules and final guaranteed headcount cutoffs directly beside line totals.",
    ],
  },
  "invoice-transport-logistics": {
    heading: "Separating base linehaul mileage, fuel surcharges, and detention wait fees",
    paragraphs: [
      "Freight carriers and fleet brokers rarely match flat shipping quotes when loads incur lumper fees, detention hours at congested receiving docks, or diesel fuel index adjustments. Breaking down linehaul mileage, FSC %, detention hours, and BOL reference numbers gets broker settlements approved rapidly.",
      "Attach signed Proof of Delivery (POD) scan references next to the invoice reference block.",
    ],
  },
  "invoice-event-planning": {
    heading: "Coordination retainers versus third-party florist, AV, and rental pass-throughs",
    paragraphs: [
      "Event planners frequently coordinate vendor deposits alongside agency coordination retainers. Explicitly labeling planning/production fees separately from vendor pass-through budgets (venue rentals, floral installs, staging) helps corporate finance approve reimbursements smoothly.",
      "Tie installment checkpoints cleanly to venue booking, 30-day production lock, and post-event wrap.",
    ],
  },
  "invoice-fitness-trainer": {
    heading: "10-session training bundles, nutrition add-ons, and expiry transparency",
    paragraphs: [
      "Personal trainers maximize client retention when package invoices clarify total sessions purchased, session duration (45 vs 60 minutes), studio facility fees if applicable, and valid bundle expiration dates upfront.",
      "Sending automated receipt summaries right after package renewal encourages consistent workout attendance.",
    ],
  },
  "invoice-social-media-manager": {
    heading: "Monthly content retainers, Reels production days, and ad budget splits",
    paragraphs: [
      "Social media retainers blur easily without deliverable boundaries. Listing monthly channel coverage, scheduled post counts, shoot/editing days, community moderation hours, and separate paid-boost budgets ensures clients recognize full agency output.",
      "Note approval SLA windows and analytics report delivery dates clearly in the summary.",
    ],
  },
  "invoice-veterinary": {
    heading: "Itemizing exam fees, lab panels, medications, and pet-insurance codes",
    paragraphs: [
      "Pet owners submitting claims to pet insurance carriers require crystal-clear veterinary invoices separating wellness exam visits, blood chemistry panels, imaging diagnostics, surgical anesthesia, and dispensed prescription medications.",
      "Include patient pet name, species, weight, and attending DVM signature cleanly for effortless reimbursement.",
    ],
  },
  "invoice-accounting-services": {
    heading: "Tax filing tiers, monthly advisory retainers, and software pass-throughs",
    paragraphs: [
      "CPA firms and tax preparers keep engagement margins intact when invoices separate federal/state tax return filings, quarterly estimated calculations, bookkeeping cleanup hours, and QBO/Xero software subscriptions billed at cost.",
      "Reference exact engagement letter dates and out-of-scope audit defense hourly rates clearly.",
    ],
  },
  "invoice-copywriter": {
    heading: "Billing landing pages, conversion email sequences, and included revision rounds",
    paragraphs: [
      "Professional copywriters protect creative time by stating word counts, deliverable page sets (Home, Pricing, 5-email onboarding drip), stakeholder interview hours, and exactly two included revision rounds per line item.",
      "Clarify IP usage rights assignment effective upon final full payment clearance.",
    ],
  },
  "invoice-medical-services": {
    heading: "Outpatient consultation codes, diagnostic fees, and insurance self-pay notes",
    paragraphs: [
      "Private medical clinics, physiotherapy practices, and out-of-network specialists produce superbill-friendly invoices by pairing clear date of service, provider NPI/registration numbers, CPT/procedure descriptions, diagnostic testing, and patient copay vs balance breakdowns.",
      "Keep sensitive clinical chart notes external while keeping itemized billing descriptors crisp.",
    ],
  },
  "invoice-cleaning-services": {
    heading: "Distinguishing deep post-construction cleans from recurring office visits",
    paragraphs: [
      "Commercial and residential cleaning crews justify rate differences immediately when invoices break out square footage, move-out oven/fridge interior cleanouts, window track detailing, and eco-supply fees separately from recurring biweekly maintenance rates.",
      "Record technician arrival verification notes and multi-site service dates clearly for property management approvals.",
    ],
  },
  "invoice-software-saas": {
    heading: "Seat counts, enterprise support tiers, and annual billing proration",
    paragraphs: [
      "B2B SaaS buyers scrutinize software invoices for mid-term seat expansion pro-rata math, single sign-on (SSO) security add-ons, onboarding implementation milestones, and renewal dates.",
      "Including Purchase Order (PO) numbers and W-9/tax exemption flags prevents payment delays inside enterprise procurement queues.",
    ],
  },
  "invoice-legal-v2": {
    heading: "Six-minute increment timekeeping, trust retainer draws, and court disbursements",
    paragraphs: [
      "Law firms and legal consultants build high client trust through clear 0.1-hour (6-minute) time descriptions showing task date, attorney initials, matter summary, court filing fee disbursements, and exact opening vs closing IOLTA trust retainer balances.",
      "Summarize prior balance, trust transfers applied, and net new client payment due cleanly on Page 1.",
    ],
  },
  "invoice-freelance-translator": {
    heading: "Per-source-word rates, DTP localization fees, and rush multipliers",
    paragraphs: [
      "Certified translators and localization agencies bill transparently by multiplying source word count by per-word language pair rates (for example EN->ES or DE->EN), while separating notary certification stamps, desktop publishing (DTP) layout formatting, and 24-hour rush turnarounds.",
      "Reference language pair codes and project file IDs explicitly per line item.",
    ],
  },
  "invoice-event-planner": {
    heading: "Deposit tranches, venue coordination hours, and final headcount reconciliation",
    paragraphs: [
      "Event coordinators managing multi-month weddings or conferences protect cashflow using 40% booking deposits, 40% vendor commitment draws, and 20% post-event final reconciliation bills reflecting overtime or late guest additions.",
      "Clearly reference approved vendor change sign-offs directly beneath line descriptions.",
    ],
  },
  "invoice-photographers": {
    heading: "Separating shooting day fees, editing rates, and commercial usage licenses",
    paragraphs: [
      "Commercial and lifestyle photographers double perceived value—and avoid arbitrary discounting—by billing creative half/full-day shooting fees separately from color-grading/retouching hours and defined commercial licensing scopes (social organic vs paid global print).",
      "Always pair usage licensing boundaries cleanly beside final file delivery URLs.",
    ],
  },
  "printing-quotation": {
    heading: "Paper GSM specs, CMYK plate setups, and finishing tolerances on print quotes",
    paragraphs: [
      "Print buyers compare quotes accurately only when paper weight (e.g., 300 GSM silk card vs 170 GSM uncoated), digital vs offset run method, matte lamination, die-cutting, and bindery setup fees are listed transparently across exact quantity tiers.",
      "Include proof approval lead times (business days after press-ready PDF delivery) and +-5% overrun norms.",
    ],
  },
  "transport-quotation": {
    heading: "Lane pricing, fuel escalation clauses, and waiting-time charges on freight quotes",
    paragraphs: [
      "Logistics and fleet quotes preserve healthy margins across volatile diesel markets when quotes isolate base point-to-point freight rates, toll estimates, fuel surcharge indexing, free loading/unloading grace hours, and demurrage rates per extra hour.",
      "Confirm pallet footprint weight limits and insurance cargo liability caps directly inside quote validity terms.",
    ],
  },
  "event-quotation": {
    heading: "Staging AV specs, room turnaround hours, and attrition buffers in event quotes",
    paragraphs: [
      "Corporate event producers win RFP bids by laying out audio-visual rig rental, LED wall pixels, tech crew union/day rates, rigging setups, strike overtime, and explicit quote expiration windows on one clean itemized summary.",
      "Add optional breakout-room or livestream upgrades cleanly so procurement committees see transparent modular add-ons.",
    ],
  },
  "software-development-quotation": {
    heading: "Fixed sprint milestones vs T&M discovery clarity in custom software quotes",
    paragraphs: [
      "Custom dev agencies prevent underquoting risks by structuring software quotations around Discovery/UX wireframes, Core Sprint milestones, QA & staging deployment, third-party API hosting estimates, and an hourly change-request rate card for out-of-scope features.",
      "Require technical spec approval before locking fixed-price implementation quotes.",
    ],
  },
  "cleaning-services-quotation": {
    heading: "Square-footage walk-through assumptions and consumable supply inclusion",
    paragraphs: [
      "Janitorial and deep-clean bids stay accurate across multi-floor commercial spaces by documenting carpeted vs hard-floor square footage, restroom fixture counts, clean frequency per week, green supply inclusion, and periodic carpet extraction add-ons.",
      "Clarify after-hours keyholder access procedures and 30-day quote expiration.",
    ],
  },
  "interior-design-quotation": {
    heading: "Separating concept CAD renders, turnkey millwork, and trade procurement",
    paragraphs: [
      "Interior designers convert residential and commercial walk-ins faster by breaking quotes into Concept Design & 3D Views, Civil/Electrical Execution Estimates, Modular Carpentry/Millwork grades, and Furniture/Decor trade sourcing.",
      "Note valid plywood/laminate brand specs and material price validity windows clearly.",
    ],
  },
  "landscaping-quotation": {
    heading: "Plant nursery allowances, soil grading specs, and drainage guarantees",
    paragraphs: [
      "Landscaping and hardscape estimates protect contractors against hidden rock excavation or irrigation tie-in surprises when quotes list paver square footage, base aggregate depth, sod varieties, tree sizes by caliper/gallon, and sub-grade rock clause allowances.",
      "Attach a seasonal plant replacement warranty window conditioned on automated irrigation upkeep.",
    ],
  },
  "painting-quotation": {
    heading: "Coat count, putty/primer prep inclusions, and named paint tiers in bids",
    paragraphs: [
      "Homeowners reject vague lump-sum paint bids when cheaper competitors skip primer or putty coats. Listing explicit wall prep (crack filling, sanding, two primer coats, two top coats), exact manufacturer paint tier, ceiling vs trim exclusions, and cleanup converts discerning buyers.",
      "Pair square footage measurements with 14-day material price lock notices.",
    ],
  },
  "roofing-quotation": {
    heading: "Architectural shingle grades, rotten decking allowances, and ice-shield coverage",
    paragraphs: [
      "Transparent roofing estimates build instant homeowner trust by quoting architectural shingle warranty grades, synthetic underlayment, ice-and-water barrier valleys, drip edge flashing, tear-off haul-away, and a transparent per-sheet plywood decking replacement allowance for concealed rot.",
      "Specify magnetic nail sweep cleanup and municipal permit responsibility explicitly.",
    ],
  },
  "gst-quotation": {
    heading: "HSN/SAC codes, CGST/SGST vs IGST previews, and payment milestone locks",
    paragraphs: [
      "Indian B2B procurement teams require commercial quotations structured cleanly with 15-digit supplier GSTIN, HSN/SAC tax rate brackets, taxable subtotal separately from GST tax amounts, freight handling, and strict PO validity timelines.",
      "Clearly state whether quoted unit rates are Ex-Works or inclusive of intra-state transport and installation.",
    ],
  },
};
