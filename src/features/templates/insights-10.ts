import type { TemplateInsight } from "./template-insights-types";

// Batch 10: closes 100% coverage of all invoice templates (work orders & v2 trade invoices)
// plus 22 specialized commercial quotation templates.
export const insights10: Record<string, TemplateInsight> = {
  "electrical-work-order": {
    heading: "Safety diagnostics, NEC permit tracking, and breaker warranties",
    paragraphs: [
      "Licensed electricians use work orders to document circuit-panel fault testing, AFCI/GFCI breaker installations, and Romex copper wiring quantities before energized repairs start. Keeping materials and licensed labor separated establishes clear accountability during municipal electrical inspections.",
      "List master contractor license IDs and workmanship coverage alongside manufacturer breaker warranties cleanly before converting to final invoice.",
    ],
  },
  "roofing-work-order": {
    heading: "Documenting roof pitch hazards, flashing specs, and decking allowances",
    paragraphs: [
      "Exposed roof decking often reveals deteriorated plywood only after shingle tear-off starts. Recording shingle bundle grades, step/valley flashing materials, magnetic nail cleanup, and a pre-authorized per-sheet decking replacement allowance eliminates mid-job sticker shock.",
      "Tie homeowner sign-off cleanly to 3-year or 5-year leak-free flashing workmanship warranties.",
    ],
  },
  "painting-work-order": {
    heading: "Locking exact manufacturer color swatch codes before tinting paint",
    paragraphs: [
      "Because tinted gallons of eggshell, satin, or semi-gloss paint cannot be returned once mixed, confirming exact Sherwin-Williams or Benjamin Moore color codes alongside room prep hours protects both crew and property owner.",
      "Separate drywall skim coating, floor masking, and prime coats cleanly from final two-coat finish application.",
    ],
  },
  "moving-work-order": {
    heading: "Hourly moving crew math, stair/elevator notes, and cargo valuation",
    paragraphs: [
      "Local and regional household relocations stay dispute-free when the work order clarifies 3-mover crew hourly minimums, dispatch travel surcharges, wardrobe box kits, and explicit origin/destination access conditions upfront.",
      "State Released Value ($0.60/lb) vs Full Value Replacement valuation clearly before truck loading begins.",
    ],
  },
  "invoice-subscription": {
    heading: "Clear billing intervals, tier upgrades, and auto-pay settlement notes",
    paragraphs: [
      "Recurring membership and subscription invoices prevent accidental chargebacks when they display service coverage dates (for example July 1–July 31), plan tier names, mid-cycle proration credits, and card-on-file renewal reminders clearly.",
      "Include direct billing portal support links so finance teams update expiring corporate cards proactively.",
    ],
  },
  "invoice-freelance-v2": {
    heading: "Milestone clarity and kill-fee protections on extended freelance bills",
    paragraphs: [
      "Repeat freelance clients appreciate scannable line descriptions mapping every fee directly back to approved project deliverables—whether sprint commits, written articles, or consulting workshops.",
      "Add clear Net 15 terms, wire/ACH instructions, and late-interest grace notices to preserve consistent cashflow.",
    ],
  },
  "invoice-consulting-v2": {
    heading: "Executive advisory retainers vs onsite workshop expense pass-throughs",
    paragraphs: [
      "Corporate consulting buyers separate professional fee GL codes cleanly from reimbursable travel/hotel expenses. Itemizing advisory workshop days separately from capped out-of-pocket disbursements keeps procurement approval fast.",
      "Reference active Master Services Agreement (MSA) and SOW tracking IDs prominently above the table.",
    ],
  },
  "invoice-photography-v2": {
    heading: "Licensing territories, gallery asset counts, and assistant fees",
    paragraphs: [
      "Editorial and commercial photography bills protect creative rates by displaying shoot production days separately from post-production retouching, equipment grip rentals, and time-limited commercial usage licensing rights.",
      "Include delivery gallery expiration reminders right beneath payment confirmation lines.",
    ],
  },
  "invoice-graphic-design-v2": {
    heading: "Billing design concepts separately from print-ready vector prepress files",
    paragraphs: [
      "Senior brand and packaging designers build smooth corporate accounts payable acceptance by splitting concept exploration hours, final vector production prep, font/stock asset pass-throughs, and rush weekend multipliers cleanly.",
      "Clarify source-file copyright transfer strictly upon cleared final settlement.",
    ],
  },
  "invoice-contractor-v2": {
    heading: "Progress billing draws, permit fees, and state contractor licensing lines",
    paragraphs: [
      "Remodeling and trade contractors avoid AP draw rejections by displaying license credentials, active property permit IDs, progress milestone completion percentages, and tax-exempt vs taxable material breakdowns neatly.",
      "Pair progress draws with a signed Conditional Lien Waiver matching the exact cutoff date.",
    ],
  },
  "invoice-web-development-v2": {
    heading: "Sprint deployments, hosting setup, and third-party API pass-throughs",
    paragraphs: [
      "Web engineering invoices read cleanly to non-technical founders when billed in recognizable business milestones—Responsive UI Build, Payment Checkout Integration, Staging QA Sign-Off, and DNS Launch—separately from domain or cloud hosting pass-throughs.",
      "Note included 30-day warranty bug support windows directly in the summary terms.",
    ],
  },
  "invoice-cleaning-service-v2": {
    heading: "Commercial janitorial schedules, consumables, and eco-supply splits",
    paragraphs: [
      "Office facility directors reconcile multi-building cleaning bills fastest when invoices itemize nightly janitorial visits by floor zone alongside seasonal floor strip-and-wax maintenance or restroom paper dispenser restocks.",
      "Confirm after-hours alarm sign-in verification and quality inspection dates cleanly.",
    ],
  },
  "invoice-restaurant-v2": {
    heading: "Banquet room minimums, service fees, and split tax accounting",
    paragraphs: [
      "Private event hospitality tabs balance menu per-plate counts, audiovisual room minimums, mandatory 18%–22% hospitality service charges, and separated food vs beverage tax obligations.",
      "Display confirmed final headcount cutoffs and advance booking deposits transparently.",
    ],
  },
  "invoice-medical-v2": {
    heading: "Patient self-pay superbills, procedure codes, and provider NPI precision",
    paragraphs: [
      "Independent practices and allied-health specialists enable smooth insurance out-of-network claims when itemized statements display clinic NPI/registration numbers, CPT service descriptions, ICD diagnosis slots if needed, and copay deductions cleanly.",
      "Avoid exposing unnecessary clinical chart details directly on general billing receipts.",
    ],
  },
  "invoice-purchase-v2": {
    heading: "Cross-referencing buyer POs, warehouse receipt logs, and unit packs",
    paragraphs: [
      "Wholesale B2B purchase invoices accelerate 3-way AP matching (Purchase Order vs Packing Slip vs Vendor Invoice) by mirroring exact PO part SKUs, case pack quantities, early-pay 2/10 Net 30 discounts, and FOB shipping terms.",
      "Note missing/backordered SKUs on distinct lines so short-pay deductions never hold the rest of an invoice.",
    ],
  },
  "invoice-sales": {
    heading: "Retail and wholesale sales invoicing with discount tiers and tax splits",
    paragraphs: [
      "Product sales invoices serve both instant buyer receipts and corporate inventory revenue tracking. Listing list unit price, volume discount percentage, shipping handling, and applicable state/VAT/GST sales tax eliminates reconciliation mismatches.",
      "Include SKU return/exchange window disclosures cleanly near the bottom remittance footer.",
    ],
  },
  "invoice-commercial-v2": {
    heading: "Customs valuation precision, Incoterms 2020, and exporter codes",
    paragraphs: [
      "Cross-border B2B commercial invoices clear international ports smoothly only when Harmonized System (HS) tariff digits, country of manufacture, currency ISO codes, unit/total weight, and explicit Incoterms (CIF, FOB, DDP) agree word-for-word with packing lists.",
      "Display EORI, IEC, or Federal EIN tax registration numbers clearly under Exporter Credentials.",
    ],
  },
  "marketing-quotation": {
    heading: "Separating strategy deliverables from ad media budgets on agency quotes",
    paragraphs: [
      "Marketing quotes win executive sign-off fastest when fixed agency retainers (SEO sprints, creative production, email automation) stay visibly separate from optional paid media test budgets billed directly to client ad accounts.",
      "Specify KPI measurement cadences (lead CPL, organic SQLs) and 30-day quote validity clearly.",
    ],
  },
  "photography-quotation": {
    heading: "Pre-pricing day rates, studio grips, retouching, and usage licenses",
    paragraphs: [
      "Event and commercial photographers protect booking margins by quoting base half/full shoot hours separately from location lighting gear rentals, high-resolution color-graded retouching batches, and expanded print or ad-campaign usage rights.",
      "Include rain-date reschedule flexibility and 50% booking retainer milestones clearly.",
    ],
  },
  "consulting-quotation": {
    heading: "Framing discovery audits vs phased implementation pricing options",
    paragraphs: [
      "Advisory quotations stand out when comparing a focused fixed-fee diagnostic audit against full phased implementation support—helping risk-averse buyers start with a quick 2-week win before committing annual budget.",
      "Include clear assumptions regarding stakeholder interviews and data access speed.",
    ],
  },
  "quotation-security-services": {
    heading: "Quoting licensed guard coverage, patrol frequency, and holiday multipliers",
    paragraphs: [
      "Private security bids balance hourly unarmed vs armed guard rates, overnight mobile patrol stops, body-cam/radio equipment allowances, holiday overtime ratios, and proof of $2M commercial general liability bonding.",
      "Note post order setup lead times and state guard-card licensing compliance prominently.",
    ],
  },
  "quotation-amc": {
    heading: "Preventive visit counts, SLA response times, and spare-parts exclusions",
    paragraphs: [
      "Annual Maintenance Contract (AMC) quotations for HVAC, elevators, IT servers, or generators win corporate facility approval when distinguishing Comprehensive coverage (parts + labor) from Non-Comprehensive preventive inspections.",
      "List quarterly preventive check schedules, emergency response SLAs (for example 4-hour critical callback), and consumable exclusions upfront.",
    ],
  },
  "manufacturing-quotation": {
    heading: "MOQ pricing tiers, tooling NRE costs, and tolerance inspection certs",
    paragraphs: [
      "Custom CNC, sheet-metal, and injection-molding RFQs evaluate unit economics across Minimum Order Quantity (MOQ) breaks (e.g., 100 vs 500 vs 2,500 units) separately from one-time mold/tooling NRE charges and First Article Inspection (FAI) lead times.",
      "Specify raw alloy grade certifications, Ex-Works factory dispatch terms, and material price validity windows.",
    ],
  },
  "furniture-quotation": {
    heading: "Hardwood/veneer grades, lead times, and white-glove site assembly",
    paragraphs: [
      "Custom office and residential furniture quotes speed buyer deposit approvals when specifying timber/laminate brands, hardware hinges, upholstery fabric rub counts, production lead weeks, freight crating, and on-site placement.",
      "Pair 50% material-order deposit rules cleanly with balance due prior to truck dispatch.",
    ],
  },
  "logistics-quotation": {
    heading: "Origin/destination lanes, customs brokerage, and container demurrage terms",
    paragraphs: [
      "Freight forwarders and trucking brokers maintain margin discipline across FCL/LCL lanes by quoting ocean/road linehaul rates separately from port THC handling, customs clearance entries, fuel adjustment factors (BAF/FSC), and exact free detention days.",
      "Display dimensional weight divisor formulas clearly for air-freight shipments.",
    ],
  },
  "signage-quotation": {
    heading: "LED module specs, municipal sign permits, and wind-load installation",
    paragraphs: [
      "Commercial storefront signage bids justify quality engineering over budget shops by itemizing extruded aluminum cabinet fabrication, UL-listed LED modules, vinyl/acrylic face specs, municipal permit filing fees, and bucket-truck electrical hookups.",
      "Clarify landlord architectural sign approval timing before starting fabrication.",
    ],
  },
  "solar-installation-quotation": {
    heading: "kW DC/AC sizing, inverter warranties, and net-metering timelines",
    paragraphs: [
      "Solar buyers compare installers closely on Tier-1 monocrystalline panel wattage, microinverter vs string efficiency, roof racking wind certification, 25-year performance warranties, and turnkey utility interconnection paperwork.",
      "Include estimated annual kWh generation assumptions separately from gross price and applicable tax rebates.",
    ],
  },
  "pest-control-quotation": {
    heading: "Initial knockdown intensity vs quarterly perimeter protection plans",
    paragraphs: [
      "Commercial restaurants and homeowners appreciate transparent pest bids contrasting an initial heavy exterior/interior knockdown treatment against low-cost quarterly preventive visits, bait-station monitoring, and termite retreat guarantees.",
      "Confirm EPA-registered kid/pet-safe treatment prep instructions clearly.",
    ],
  },
  "moving-services-quotation": {
    heading: "Binding vs non-binding estimates, stair fees, and packing kits",
    paragraphs: [
      "Moving quotes earn immediate customer trust when explicitly labeling Binding Flat-Rate estimates versus hourly Not-to-Exceed labor projections, including box bundle pricing, heavy-item handling (pianos/safes), and valuation insurance tiers.",
      "Confirm driveway shuttle-truck caveats for tight city streets upfront.",
    ],
  },
  "tour-travel-quotation": {
    heading: "Clarifying hotel meal plans, private transfers, taxes, and airfare locks",
    paragraphs: [
      "Travel agencies and corporate MICE planners convert inquiries rapidly when breaking packages neatly into airfare estimates (subject to ticketing), room category/meal plans (CP/MAP), private sightseeing transfers, visa assistance, and GST/TCS travel taxes.",
      "Highlight exact free cancellation cutoff dates before final non-refundable supplier locks.",
    ],
  },
  "app-development-quotation": {
    heading: "iOS/Android cross-platform scope, store compliance, and API hosting",
    paragraphs: [
      "Mobile app quotations balance startup budgets cleanly by separating UX Figma prototypes, React Native/Flutter builds, backend cloud API modules, App Store / Play Console review compliance, and 60-day post-launch crash warranty support.",
      "Clarify third-party SMS, map, and push-notification pass-through bills separately.",
    ],
  },
  "video-production-quotation": {
    heading: "Pre-production scripting, 4K crew day rates, and edit revision rounds",
    paragraphs: [
      "Video agencies eliminate post-shoot budget creep by detailing pre-shoot scripting/storyboarding, camera/lighting grip packages, talent licensing buyouts, raw color-grading hours, licensed music tracks, and two structured revision cuts.",
      "Include 50% shoot-lock deposits and weather-day studio backup rules.",
    ],
  },
  "fencing-quotation": {
    heading: "Linear footage, concrete post depths, gate hardware, and utility locate",
    paragraphs: [
      "Residential and commercial fencing estimates earn quick deposits when listing exact linear feet measured, cedar/vinyl/ornamental panel specs, frost-depth concrete footing piers, walk/driveway gate hardware, old-fence tear-out, and 811 underground utility markouts.",
      "Note property boundary survey pin verification responsibilities prior to post-hole digging.",
    ],
  },
  "flooring-quotation": {
    heading: "Waste factor percentages, subfloor leveling, and trim shoe molding",
    paragraphs: [
      "Flooring bids prevent costly re-orders by adding a realistic 8%–12% diagonal cut waste factor on LVP, hardwood, or porcelain tile, separately quoting subfloor moisture barrier underlayment, self-leveling compound bags, furniture moving, and baseboard quarter-round trim.",
      "Specify moisture acclimation days required prior to nail/glue installation.",
    ],
  },
  "medical-equipment-quotation": {
    heading: "Device calibration certificates, install training, and 1-year OEM warranty",
    paragraphs: [
      "Hospitals and clinics reviewing diagnostic or dental equipment quotes evaluate unit SKU specs, FDA/CE regulatory clearance codes, biomedical installation & staff training sessions, calibration certificates, and post-warranty annual CMC rates.",
      "Note cold-chain/liftgate specialized inside delivery charges clearly.",
    ],
  },
  "website-maintenance-quotation": {
    heading: "Monthly security patches, staged backups, and SLA incident hours",
    paragraphs: [
      "Retained web support bids move businesses away from reactive break-fix fees by bundling daily off-site backups, CMS/plugin staging updates, Core Web Vitals speed tuning, SSL uptime checks, and 2–5 hours of minor content changes per month.",
      "Specify emergency hacked-site malware recovery SLAs clearly.",
    ],
  },
  "ac-repair-quotation": {
    heading: "Compressor/coil replacement options vs refrigerant recharge estimates",
    paragraphs: [
      "HVAC estimators earn homeowner confidence by showing side-by-side repair vs replacement economics—comparing capacitor/coil fix cost cleanly against new SEER2 heat-pump installation options with OEM parts warranties.",
      "Note diagnostic trip fee waivers upon repair approval.",
    ],
  },
  "car-rental-quotation": {
    heading: "Daily mileage caps, CDW insurance tiers, fuel policy, and chauffeur overtime",
    paragraphs: [
      "Fleet and executive car rental quotes eliminate counter surprises when displaying daily/weekly base rental, included kilometer/mile caps, Collision Damage Waiver deductibles, toll/parking tags, same-to-same fuel rules, and chauffeur night-halt allowances.",
      "Confirm security deposit authorization release timelines at vehicle return.",
    ],
  },
  "advertising-quotation": {
    heading: "Multi-channel media placements, creative specs, and reach guarantees",
    paragraphs: [
      "Outdoor OOH, print, and digital ad placement quotes clarify exact billboard/publication dimensions, impression or circulation schedules, production printing charges, agency commission %, and ad-artwork deadline cutoffs.",
      "Note strictly non-cancellable media reservation deadlines before closing dates.",
    ],
  },
};
