import type { TemplateInsight } from "./template-insights-types";

// Batch 5: expert H2 information-gain sections across trade/contractor invoices,
// fulfillment/billing documents, quotations, proposals, and commercial contracts
// so commercial search entry points avoid thin or near-duplicate boilerplate.
export const insights5: Record<string, TemplateInsight> = {
  "invoice-electrician": {
    heading: "Permits, circuit breakers, and NEC inspection documentation",
    paragraphs: [
      "Electrical invoices are scrutinized by both homeowners and municipal permit offices when upgrades affect service panels or load calculations. Separating diagnostic troubleshooting, breaker and conduit hardware, municipal inspection permit fees, and licensed hourly labor lets customers verify every dollar spent while protecting you if code inspectors request proof of installed parts.",
      "Always record your master electrician or contractor license ID near the invoice header alongside the service address and warranty period on workmanship. Separating panel hardware warranties (manufacturer coverage) from labor installation guarantees (typically 90 days to one year) keeps post-installation callbacks clear.",
    ],
  },
  "invoice-roofing": {
    heading: "Square footage takeoff, tear-off disposal, and weather contingencies",
    paragraphs: [
      "Roofing billing involves heavy upfront material drops before crew mobilization starts. Itemizing tear-off and dump trailer disposal separately from architectural shingles, ice-and-water shield underlayment, flashing, and installation labor ensures insurance adjusters and homeowners understand material versus labor allocations without guessing.",
      "For roof replacements funded partially through property insurance claims, show the initial deposit draw separately from final completion billing after municipal inspection. Recording roof pitch, square count, and shingle warranty registration numbers reduces back-and-forth with underwriters.",
    ],
  },
  "invoice-painting": {
    heading: "Separating two-coat prep labor from primer and paint materials",
    paragraphs: [
      "Most painting disputes trace back to wall prep assumptions: scraping, caulking, drywall skim coating, masking floors, and priming often take longer than finish rolling. Showing surface preparation hours on a dedicated line before listing finish coats and gallon material costs sets clear expectations across residential and commercial repaints.",
      "List exact paint brand lines, sheen (flat, eggshell, satin, semi-gloss), and color codes directly inside the item notes or summary so repeat touch-up orders months later reference the exact specification.",
    ],
  },
  "invoice-carpentry": {
    heading: "Custom millwork deposits, lumber pass-throughs, and shop hours",
    paragraphs: [
      "Finish carpentry and custom cabinetry bridge shop fabrication and on-site installation. Structuring the invoice with a mobilization deposit line for kiln-dried hardwood or sheet goods, followed by workshop joinery hours and on-site trim fitting, aligns billing with real cash outlays.",
      "Clarify site readiness conditions—such as dry interior humidity, cleared access, and level subfloors—so any extra site delays beyond original scope appear cleanly as documented time additions.",
    ],
  },
  "invoice-landscaping": {
    heading: "Recurring grounds maintenance versus seasonal hardscaping installs",
    paragraphs: [
      "Landscaping businesses frequently mix predictable monthly mowing contracts with one-off drainage, mulching, sod installation, or retaining-wall projects. Grouping weekly crew visits under an explicit service window (for example, June 1–June 30) while separating nursery plant stock and bulk topsoil keeps HOA boards and property managers aligned.",
      "Note irrigation calibration checks, green-waste haul-away fees, and seasonal herbicide applications cleanly so multi-site commercial accounts can code maintenance versus capital improvements in bookkeeping.",
    ],
  },
  "invoice-auto-repair": {
    heading: "OEM parts numbers, shop supplies, and flat-rate book hours",
    paragraphs: [
      "Automotive repair customers and fleet managers review invoices line by line against initial verbal estimates. Including vehicle year/make/model, VIN, mileage in/out, OEM versus aftermarket part numbers, diagnostic scan time, and standard flat-rate labor hours establishes immediate trust at pickup.",
      "State EPA hazardous waste disposal or shop supply percentages transparently alongside your parts/labor warranty window (such as 12 months / 12,000 miles) so warranty eligibility never hinges on faded receipts.",
    ],
  },
  "invoice-gst": {
    heading: "Choosing intra-state CGST+SGST versus inter-state IGST cleanly",
    paragraphs: [
      "Under Indian GST rules, selecting the wrong tax split triggers GSTR-1 reconciliation mismatches for registered B2B buyers. Bill equal CGST + SGST percentages when supplier state code and buyer Place of Supply match; switch to single-line IGST whenever supply crosses state boundaries or qualifies as an SEZ/export transaction.",
      "Always pair each line item with its 4-to-8 digit HSN (goods) or 6-digit SAC (services) code, show both 15-character GSTIN numbers near the top, and write the total tax amount clearly before Net terms.",
    ],
  },
  "invoice-proforma": {
    heading: "Using a proforma invoice before customs shipment or advance payment",
    paragraphs: [
      "Unlike a final tax invoice, a proforma invoice acts as a good-faith preliminary commitment detailing unit quantities, Incoterms, estimated freight, and currency prior to shipment or letter-of-credit issuance. Accounting teams do not book accounts receivable or tax liability from a proforma alone, making it ideal for international buyers needing import permits or wire pre-approvals.",
      "Mark PROFORMA INVOICE prominently at the top, include a quote validity expiration date, and issue a matching sequential commercial or tax invoice once goods leave the dock.",
    ],
  },
  "invoice-commercial-export": {
    heading: "HS codes, country of origin, and Incoterms on export shipments",
    paragraphs: [
      "Cross-border shipments stall at customs when commercial invoices omit standardized data. Customs brokers look immediately for 6-to-10 digit Harmonized System (HS) tariff codes, country of manufacture/origin per SKU, unit and net/gross weights, Incoterms (EXW, FOB, CIF, DDP), currency codes, and reason for export.",
      "Keep buyer, consignee, and notify-party addresses explicitly labeled alongside airway bill or bill-of-lading reference numbers so shipments clear port inspections without storage demurrage.",
    ],
  },
  "invoice-credit-note": {
    heading: "Issuing credit notes cleanly without erasing original audit history",
    paragraphs: [
      "Never delete or overwrite a sequential invoice after it has been issued to a client or recorded in tax returns. Whenever goods are returned, pricing was overbilled, or a post-invoice discount is negotiated, issue a numbered Credit Note referencing the original invoice number and date so ledgers balance cleanly.",
      "Show exact negative or credited line quantities, matching proportional tax adjustments (GST/VAT/sales tax), and state whether the credit reduces an open balance or issues a cash refund.",
    ],
  },
  "invoice-deposit": {
    heading: "Structuring upfront booking deposits and non-refundable terms",
    paragraphs: [
      "Taking a 25% to 50% upfront deposit protects agencies, contractors, and event vendors from late cancellations while funding early material purchases. Your deposit invoice should state the total project contract price first, isolate the exact booking deposit due now, and remind the client when milestone balances become payable.",
      "Clarify explicitly how deposits apply against future progress invoices—and any cancellation cutoffs—so clients never mistake a milestone deposit for an extra fee.",
    ],
  },
  "invoice-retainer": {
    heading: "Billing monthly advisory retainers with rollover boundaries",
    paragraphs: [
      "Monthly retainers eliminate income volatility when scope expectations stay crystal clear. State the active coverage window (e.g., July 1–July 31), reserved capacity or included hours, agreed overage hourly rate, and whether unused hours expire at month-end rather than rolling forward indefinitely.",
      "Billing retainers on the 1st or 25th prior to service delivery pairs cleanly with ACH auto-debit or recurring card authorization links inside payment notes.",
    ],
  },
  "invoice-legal-services": {
    heading: "Trust retainer drawdowns, task billing codes, and expense disbursements",
    paragraphs: [
      "Law firms and legal consultants must separate earned hourly fees (often broken into 0.1-hour 6-minute increments), third-party disbursements (court filing fees, process servers, transcript charges), and client trust/IOLTA retainer drawdowns. Displaying Opening Retainer Balance, Current Charges Applied, and Ending Retainer Trust Balance prevents compliance confusion.",
      "Use plain, non-privileged matter descriptions on fee rows so corporate accounting departments can audit invoices while preserving attorney-client confidentiality.",
    ],
  },
  "invoice-marketing-agency": {
    heading: "Separating agency management fees from pass-through ad spend",
    paragraphs: [
      "Mixing client media spend (Meta, Google Ads, LinkedIn) into top-line agency retainers skews both client ROAS reporting and agency tax revenue. Keep agency creative/management fees cleanly separated from any reimbursable media spend, software tools, or influencer payouts.",
      "Link each campaign sprint deliverable or monthly analytics report ID directly on the line item so finance approvers sign off without waiting on account managers.",
    ],
  },
  "invoice-small-business": {
    heading: "Keeping daily B2B and local retail billing clear for bookkeeping",
    paragraphs: [
      "Small businesses wearing every hat benefit from one uniform invoice layout covering products, quantities, discounts, tax rates, shipping charges, and Net 15/30 due dates. Including PO numbers from commercial customers speeds up check runs inside mid-size accounts-payable queues.",
      "Add clear contact info—accounts email, phone, and remitted mailing/ACH details—so billing questions resolve before payment deadlines slip.",
    ],
  },
  "invoice-dental": {
    heading: "CDT procedure breakdowns, insurance adjustments, and patient portions",
    paragraphs: [
      "Dental practices must bridge clinical terminology and patient clarity. Listing procedure dates, ADA/CDT treatment codes cleanly alongside exam fees, X-rays, hygiene, restorative work, insurance estimated coverage, and patient balance due prevents billing calls after appointments.",
      "Note accepted FSA/HSA cards and payment plan options right in the patient payment summary without cluttering the header.",
    ],
  },
  "invoice-moving-services": {
    heading: "Binding estimates, truck fees, packing cartons, and weight charges",
    paragraphs: [
      "Residential and commercial moving bills commonly trigger surprises around stairs, long-carry distances, packing supplies, and travel time. Separating base crew/truck hourly rates, packing box kits, specialty heavy-item handling (pianos, safes), and transit valuation coverage makes final checkout transparent.",
      "Record pickup address, drop-off address, crew lead name, and arrival/completion timestamps directly above the total.",
    ],
  },
  "rent-receipt": {
    heading: "Essential rent receipt fields for tenants and tax compliance",
    paragraphs: [
      "Tenants rely on formal monthly rent receipts for housing allowance claims, income tax deductions (such as HRA in India or home-office documentation elsewhere), and lease compliance records. Every valid rent receipt should state tenant name, full rented property address, rental period covered, exact rent amount received, payment method/reference, landlord name, and signature.",
      "Whenever utilities, parking stalls, or maintenance dues are bundled with monthly rent, break them onto separate lines so the base residential rent figure remains verifiable at a glance.",
    ],
  },
  "plumbing-quotation": {
    heading: "Scoping rough-in fixtures, permit allowances, and valid-until dates",
    paragraphs: [
      "Because copper, PEX fittings, and fixture supplier pricing fluctuates regularly, a plumbing quotation should carry an explicit 15-to-30 day Valid Until expiration date. Separating fixtures and valves from excavation/rough-in labor protects your margin while giving homeowners clear comparisons.",
      "List concealed-pipe contingencies plainly—such as unexpected slab corrosion discovered after opening walls—so change orders are understood up front rather than argued later.",
    ],
  },
  "construction-quotation": {
    heading: "Separating material takeoff allowances from fixed contractor bids",
    paragraphs: [
      "Construction bids stay competitive and profitable when volatile items (lumber, concrete, custom cabinetry, specialty lighting) are noted as material allowances while framing and finish labor remain itemized cleanly. Include site mobilization, dumpsters, permits, and cleanup explicitly.",
      "Always pair the quoted validity window with an explicit progress draw schedule (deposit, rough-in, drywall, substantial completion) and acceptance signature block.",
    ],
  },
  "hvac-quotation": {
    heading: "Sizing tonnage, SEER2 efficiency ratings, and ductwork exclusions",
    paragraphs: [
      "HVAC replacement quotes carry high ticket values where clarity closes deals over lower-ball competitors. List exact condenser and air-handler model numbers, BTU/tonnage capacity, SEER2 efficiency tier, thermostat upgrade options, and manufacturer parts versus installation labor warranties side by side.",
      "Spell out whether existing sheet-metal ductwork modification, electrical disconnect upgrades, or crane lifts are included or quoted separately.",
    ],
  },
  "catering-quotation": {
    heading: "Quoting per-head menu tiers, rentals, and guest-count cutoffs",
    paragraphs: [
      "Events shift guest headcount right up to event week, so catering quotes need clear minimum-guest floors and guaranteed count cutoff dates (often 7–10 business days before service). Itemize food per-head pricing separately from china/linen rentals, uniformed staffing hours, service charge percentage, and local tax.",
      "Offering two or three tiered menu packages (classic buffet vs plated vs premium reception) helps event organizers pick an option cleanly without renegotiating from zero.",
    ],
  },
  "electrical-quotation": {
    heading: "Panel load upgrades, trenching boundaries, and utility coordination",
    paragraphs: [
      "Commercial and residential electrical quotations should distinguish 100A/200A service panel gear, EV charger circuit runs, GFCI/AFCI code upgrades, and municipal inspection permits. Explicitly stating whether utility shutoff scheduling or concrete trenching is covered prevents unexpected site delays.",
      "Specify wire gauge and breaker manufacturer warranty alongside your 30-day material pricing validity period.",
    ],
  },
  "it-services-quotation": {
    heading: "Bundling hardware licensing, migration hours, and SLA tiers",
    paragraphs: [
      "IT MSPs and network integrators win corporate approvals quickly when recurring SaaS/firewall licenses, one-time migration labor, and optional priority SLA support tiers sit in distinct tables. Procurement teams look immediately for annual versus monthly commitments and clear user-seat counts.",
      "State hardware lead times, onsite cabling exclusions, and renewal dates clearly so quotes convert straight into signed POs.",
    ],
  },
  "web-design-quotation": {
    heading: "Pricing design sprints, CMS build, SEO setup, and revision caps",
    paragraphs: [
      "Clients comparing web design quotes often misread what is included beyond visual mockups. Itemizing UX wireframing, responsive page build count, CMS training, on-page technical SEO setup, and two included design revision rounds clarifies true deliverable value.",
      "Note third-party hosting, premium font/stock licenses, and copywriting responsibility as optional add-ons or explicit client inputs.",
    ],
  },
  "catering-proposal": {
    heading: "Selling event hospitality experience before breaking down costs",
    paragraphs: [
      "Corporate buyers and wedding hosts choose caterers on hospitality trust, menu coherence, and logistical reliability—not price alone. Open your catering proposal with the event concept, seasonal menu tasting story, beverage pairing flow, and on-site service staffing plan before presenting per-person investment tiers.",
      "Connect your approved catering proposal seamlessly into a binding catering contract for the date retainer, followed by your final deposit-deducted catering invoice.",
    ],
  },
  "construction-proposal": {
    heading: "Presenting phased schedules, safety plans, and milestone draws",
    paragraphs: [
      "Commercial owners and facility directors evaluate construction proposals on schedule certainty, subcontractor coordination, and change-management discipline. Break work into visible phases—permitting, site demo, structural rough-in, MEP inspection, finish—with estimated weeks per phase alongside explicit owner material-selection deadlines.",
      "Reference written change-order controls and lien-waiver documentation right inside the payment milestone schedule to reduce lender and owner hesitation.",
    ],
  },
  "consulting-proposal": {
    heading: "Anchoring consulting fees to executive business outcomes",
    paragraphs: [
      "Top consulting proposals avoid selling 'hours' in isolation; instead, they quantify the operational bottleneck (slow onboarding, fragmented tooling, margin leakage), propose a 3-phase diagnostic/implementation/handover roadmap, and offer two or three investment options structured around speed or team access.",
      "Name client stakeholder review commitments clearly—who attends workshops, supplies data exports, and signs off at each milestone gate.",
    ],
  },
  "web-design-proposal": {
    heading: "Turning redesign objectives into conversion-focused deliverables",
    paragraphs: [
      "A high-converting website proposal bridges business goals (higher lead capture, faster Core Web Vitals, simpler checkout) with concrete site map templates, staging review URLs, mobile breakpoints, and launch QA checklists. Showing a clear launch timeline keeps content delivery on track.",
      "Pair launch milestones with post-launch maintenance options (uptime monitoring, CMS updates, monthly CRO experiments) so relationships continue smoothly past go-live.",
    ],
  },
  "marketing-proposal": {
    heading: "Separating channel experiments, KPIs, and media budget ownership",
    paragraphs: [
      "Marketing directors reject vague growth pitches that promise guaranteed viral spikes without execution metrics. Ground your proposal in channel-specific deliverables—search intent content clusters, paid search tests, landing page conversion audits—paired with realistic leading KPIs and 90-day sprint checkpoints.",
      "Keep agency strategy retainers cleanly distinguished from third-party ad spend paid directly on client cards for full financial transparency.",
    ],
  },
  "catering-contract": {
    heading: "Headcount lock dates, liquor liability, and venue kitchen rules",
    paragraphs: [
      "Every catering contract should protect both chef and host against last-minute guest swings, weather shifts at outdoor venues, and venue kitchen limitations. Lock in the final guaranteed guest count deadline (commonly 7–14 days out), clarify deposit forfeiture vs rescheduling windows, and assign liquor licensing and bartending dram-shop insurance responsibilities explicitly.",
      "Confirm food safety leftover policies, kitchen power/water access minimums, and cancellation force-majeure terms locally with counsel before high-value events.",
    ],
  },
  "subcontractor-agreement": {
    heading: "Flow-down clauses, insurance certificates, and conditional payment terms",
    paragraphs: [
      "When hiring specialty trade subcontractors, key general-contract obligations—site safety standards, inspection deadlines, indemnity, and schedule adherence—must flow down cleanly from the prime owner contract. Require proof of active workers' compensation and commercial general liability (GL) certificates naming the general contractor as additional insured prior to site entry.",
      "Spell out retention percentages, lien waiver submission on each progress invoice, and written change-order approval rules clearly; consult local construction counsel for state-specific retainage and pay-if-paid laws.",
    ],
  },
  "consulting-agreement": {
    heading: "Independent advisory status, background IP, and work-product ownership",
    paragraphs: [
      "Strong consulting agreements separate pre-existing advisory frameworks, playbooks, and code utilities ('Background IP', retained by the consultant with a license granted for client use) from custom client deliverables assigned upon full payment. This keeps senior consultants free to serve future clients with their core methodology.",
      "Define advisory confidentiality obligations, termination notice windows, and explicit liability caps relative to total fees paid, verifying jurisdiction-specific enforceability with legal counsel.",
    ],
  },
  "construction-contract": {
    heading: "Fixed lump sum versus cost-plus pricing and delay protection",
    paragraphs: [
      "Construction contracts live or die on how they price design changes, unseen subsurface or framing discoveries, and supply-chain lead-time delays. Choose fixed lump-sum pricing only after architectural drawings and finish schedules are finalized; otherwise document cost-plus percentages and owner allowance caps explicitly.",
      "Require signed written change orders prior to executing non-contracted upgrades and check state statutory mechanics-lien notice timelines with local counsel before breaking ground.",
    ],
  },
  "vendor-agreement": {
    heading: "Purchase order precedence, defect remedies, and supply SLAs",
    paragraphs: [
      "Commercial vendor agreements prevent supply disruptions by locking down delivery lead times, packaging/quality inspection windows, non-conforming batch rejection remedies, and price-change notice periods. Clarifying which terms govern when a recurring purchase order conflicts with a supplier quote saves procurement headaches later.",
      "Include product liability indemnity, confidentiality around forecast schedules, and clear termination thresholds for persistent SLA misses.",
    ],
  },
  "commercial-lease-agreement": {
    heading: "Triple-net (NNN) CAM pass-throughs, build-outs, and renewal options",
    paragraphs: [
      "Commercial office, warehouse, and retail leases differ sharply from residential agreements. Confirm clearly whether monthly base rent sits under Gross, Modified Gross, or Triple-Net (NNN) structure passing property taxes, building insurance, and Common Area Maintenance (CAM) to the tenant, and verify CAM reconciliation audit rights.",
      "Document tenant improvement (TI) build-out allowances, permitted business uses, sign-install permissions, and fixed-rate renewal option notice windows before execution, reviewing long-term commercial commitments with local real estate counsel.",
    ],
  },
};
