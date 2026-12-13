import type { FAQItem } from "@/data/faq";

// Focused improvements for queries already observed in Search Console.
// Keep these on the existing URLs so links and search history remain useful.
export const SEARCH_TEMPLATE_CONTENT: Record<string, {
  metaTitle: string;
  description: string;
  intro: string;
  audience: string[];
  steps: string[];
  tips: string[];
  faqs: FAQItem[];
  relatedHeading?: string;
  related: { label: string; path: string }[];
}> = {
  "ai-consulting-statement-of-work": {
    metaTitle: "AI Consulting SOW Template (PDF & Word)",
    description: "Free AI consulting statement of work template with a GenAI pilot example, evaluation criteria, data rules and milestones. Edit and export PDF or Word.",
    intro: "Use this AI consulting statement of work template to turn a GenAI pilot into a reviewable delivery plan. The worked example scopes a read-only support assistant, names the test evidence and distinguishes a successful pilot from permission to launch. Replace the sample assumptions before using it with a client.",
    audience: ["AI consultants scoping a limited enterprise pilot", "Delivery teams agreeing evidence for project acceptance", "Client project owners reviewing scope, cost and handover"],
    steps: [
      "Define one workflow, its current baseline and who owns the approval decision.",
      "List the deliverables, exclusions, approved data sources and client dependencies.",
      "Agree an evaluation dataset, reviewer rubric and thresholds before implementation. Replace the illustrative targets with project-specific ones.",
      "Set milestones, fees, usage limits and the process for changes or failed evaluations.",
      "Open the editor, confirm the scope with both parties, and export PDF or Word. Review commercial and legal terms in the governing agreement before signing.",
    ],
    tips: [
      "The sample fee is $3,000 + $6,000 + $3,000 = $12,000, excluding tax and provider usage. These figures illustrate the structure; they are not a quote.",
      "190 supported answers out of 200 test questions means 95% on that test set, not 95% accuracy on every future question.",
      "A pilot can produce useful evidence without meeting release criteria. Document who decides whether to stop, revise or launch.",
    ],
    faqs: [
      { question: "What should an AI consulting statement of work include?", answer: "Define the workflow, deliverables, exclusions, evaluation evidence, data permissions, human review, milestones, fees and client responsibilities. Include change approval, handover and the decision process if the pilot misses its targets." },
      { question: "How should an enterprise GenAI project define acceptance?", answer: "Name the test set, reviewer rubric, workload, thresholds and release owner. Separate answer quality, access-control checks and response time. Agree how failures are recorded and retested rather than requiring an undefined promise of perfect accuracy." },
      { question: "Are the sample budget and test targets guaranteed?", answer: "No. The $12,000 fee and evaluation targets are illustrative planning values. Replace them with agreed costs and evidence-based thresholds for the actual project." },
      { question: "Can I edit and export this SOW?", answer: "Yes. The preview contains editable fields, and the editor supports full-document editing and PDF or Word export. Use the available account or local-workspace option to open the editor." },
    ],
    relatedHeading: "Prepare the project scope",
    related: [
      { label: "how to write a statement of work", path: "/blog/how-to-write-statement-of-work" },
      { label: "consulting proposal writing guide", path: "/blog/consulting-proposal-template-guide" },
    ],
  },
  "invoice-catering": {
    metaTitle: "Free Catering Invoice Template (PDF & Word)",
    description: "Free catering invoice template with guest counts, menu & bar rows, gratuity, deposit deducted & $6,834.24 balance example. Edit live & export PDF or Word.",
    intro: "Use this catering invoice template for weddings, corporate meals and private events. The completed example separates food, bar staff, rentals, gratuity and tax, then deducts the deposit already paid. Preview and customize the fields here; sign in to edit the document and export PDF or Word.",
    audience: ["Caterers billing a menu per guest or per tray", "Private chefs and event food businesses collecting a booking deposit", "Event coordinators reconciling the final headcount and balance"],
    steps: [
      "Enter the invoice number, customer, event date, venue and agreed final guest count.",
      "Open the editor after signing in and replace the sample menu rows with the actual quantities, rates and services supplied.",
      "List food, staffing, rentals and delivery separately. Distinguish any agreed service charge from a voluntary tip.",
      "Check the subtotal, applicable tax and total. Subtract payments already received to calculate the remaining balance.",
      "State the balance due date and payment instructions, then export a PDF for the customer or Word for further editing.",
    ],
    tips: [
      "Worked example: $5,760 dinner + $1,680 appetizers + $700 bar staff + $900 rentals = $9,040 subtotal.",
      "The sample adds $1,627.20 gratuity and $723.20 tax for $11,390.40 total. A $4,556.16 deposit leaves $6,834.24 due.",
      "The tax and gratuity figures are sample assumptions, not a rule for every location. Adjust them to the actual agreement and applicable treatment.",
      "Record when the guest count becomes final and how later additions affect the bill. Do not charge the same deposit twice.",
    ],
    faqs: [
      { question: "What should a catering invoice include?", answer: "Include your business and customer details, invoice number, event date and venue, final guest count, menu quantities and prices, staffing and rentals, applicable charges and tax, deposit received, balance due and payment deadline." },
      { question: "How do I show a catering deposit on the invoice?", answer: "Show the full event total first, then a separate deposit or payments received line. Subtract that payment from the total. In this example, $11,390.40 minus $4,556.16 leaves $6,834.24 to pay." },
      { question: "Can I download this catering invoice as Word or PDF?", answer: "Yes. Preview it here, sign in to open the editor, replace the sample rows and export an editable Word document or a PDF. Check all figures before sending it." },
      { question: "Is a catering invoice the same as an event proposal?", answer: "A proposal describes the planned event and estimated price before approval. An invoice requests payment for the agreed charges. Keep the booking reference consistent between them." },
    ],
    related: [
      { label: "event proposal template", path: "/templates/proposals/event-proposal" },
      { label: "catering quotation template", path: "/templates/quotations/catering-quotation" },
      { label: "catering contract template", path: "/templates/contracts/catering-contract" },
    ],
  },
  "event-proposal": {
    metaTitle: "Free Event Proposal Template & Maker (PDF)",
    description: "Create an event proposal with objectives, guest count, venue, $10,000 budget table & planning timeline. Customize live and export clean PDF or Word.",
    intro: "Build an event proposal that connects the client's objective to a practical plan and budget. This event proposal maker starts with an editable example covering the venue, guests, catering, production and timeline. Customize the preview, then sign in to edit the full proposal and export PDF or Word.",
    audience: ["Event planners pitching corporate meetings and conferences", "Agencies preparing a client event budget and scope", "Organizers seeking approval for a community event or launch"],
    steps: [
      "Enter the event name, client, objective, date, venue and expected guest count.",
      "Describe the included services and identify who owns venue booking, catering, production and on-site coordination.",
      "Replace the sample budget with supplier estimates. Separate confirmed costs, estimates, optional services and exclusions.",
      "Add planning milestones, client approval deadlines and a short schedule for the event day.",
      "Confirm the next decision, proposal validity and booking conditions. Sign in to edit the complete document and export it.",
    ],
    tips: [
      "The example budget is $3,500 venue + $4,000 catering + $2,500 decor and entertainment = $10,000. It is an illustrative estimate, not a supplier quote.",
      "State whether staffing, AV, transport, tax and contingency are included. A budget should not hide these costs inside an unexplained total.",
      "Tie the event objective to a measurable outcome, such as attendance or completed workshop sessions, without promising an outcome you cannot control.",
      "Use the proposal to agree scope first. Record final booking, cancellation and payment terms in the relevant agreement before committing suppliers.",
    ],
    faqs: [
      { question: "What should an event proposal include?", answer: "Include the client's objective, event concept, audience and guest count, date and venue, services and responsibilities, budget, planning milestones, event-day schedule and a clear approval step." },
      { question: "How do I use this event proposal maker?", answer: "Fill in the fields to update the sample preview. Choose Customize in Editor, sign in, then edit the budget rows and proposal wording. Export the finished proposal as PDF or Word." },
      { question: "Can I use it for a wedding or corporate event?", answer: "Yes. Replace the conference example with the appropriate audience, venue, services, schedule and budget. For a wedding, include the ceremony and reception timings; for a conference, include sessions, speakers and AV requirements." },
      { question: "Does the event proposal include an editable budget?", answer: "Yes. The document contains a budget table that you can edit in the editor. Check every line and the total after changing costs; the sample prices are not live supplier quotes." },
    ],
    related: [
      { label: "catering invoice template", path: "/templates/invoices/invoice-catering" },
      { label: "project proposal writing guide", path: "/blog/project-proposal-template-guide" },
    ],
  },
  "invoice-freelancer": {
    metaTitle: "Free Freelancer Invoice Template (PDF & Word)",
    description: "Download & customize this free freelancer invoice template for PDF or Word. Worked $4,250.00 project sample, Net 30 terms & payment links included.",
    intro: "Use this freelancer invoice template to bill flat-rate projects, design deliverables and development milestones clearly. The worked sample breaks down four deliverables totaling $4,250.00 before tax ($4,590.00 with 8% sample tax) and lists your payment method and due date. Customize the preview fields here, then sign in to edit the document and export PDF or Word.",
    audience: [
      "Independent freelancers, designers and web developers billing flat-rate projects",
      "Solo consultants invoicing completed client milestones",
      "Contractors who want an itemized deliverables table with clear payment terms",
    ],
    steps: [
      "Replace the sender name, email and client contact details with your business information.",
      "Enter a sequential invoice number, issue date, due date, project name and milestone.",
      "Customize the preview fields, then sign in to open the editor and replace the sample deliverables and rates.",
      "Check the subtotal, applicable tax rate (or remove tax if not registered) and total due.",
      "Add your payment method and terms, then export a PDF to send or Word to archive.",
    ],
    tips: [
      "Worked example: $1,200 UI/UX + $1,800 frontend + $1,000 API + $250 revisions = $4,250.00 subtotal ($4,590.00 at 8% tax).",
      "Break large projects into named deliverables instead of a vague single line like 'Freelance services' so finance approves faster.",
      "State an exact due date and your accepted payment rails (ACH, wire, Stripe or PayPal) directly below the total.",
      "Keep a separate copy per client and never reuse an invoice number across projects.",
    ],
    faqs: [
      {
        question: "What should a freelancer invoice template include?",
        answer: "Include your name or studio name, contact email, client name, a unique invoice number, issue date, due date, project or milestone name, itemized deliverables with quantities and rates, subtotal, any applicable tax, total due, and payment instructions.",
      },
      {
        question: "How do I edit and download this freelancer invoice?",
        answer: "Fill in the sample fields on this page to preview your details live, then click Customize in Editor and sign in to edit line items, add a logo, and export PDF or Word with no watermark.",
      },
      {
        question: "Should freelancers send invoices as PDF or Word?",
        answer: "Send a PDF to clients so line-item tables, fonts and totals cannot shift or be edited accidentally. Keep a Word copy only when a client's procurement team asks for an editable file.",
      },
      {
        question: "Can I use this template for hourly work instead of flat-rate projects?",
        answer: "Yes, you can adjust the rate and quantity columns in the editor, or start directly from our dedicated timesheet invoice template if you bill by weekly or daily logged hours.",
      },
    ],
    relatedHeading: "Related freelancer invoicing resources",
    related: [
      { label: "freelancer invoice role guide & templates", path: "/templates/invoices/freelancer" },
      { label: "hourly rate invoice template", path: "/templates/invoices/invoice-hourly-rate" },
      { label: "timesheet invoice template", path: "/templates/invoices/invoice-timesheet" },
      { label: "best invoice templates for freelancers guide", path: "/blog/best-invoice-templates-for-freelancers" },
    ],
  },
  "invoice-plumbing": {
    metaTitle: "Free Plumbing Invoice Template | For Plumbers",
    description: "Free plumbing invoice template for plumbers with parts, hourly labor, call-out fees & worked $1,323 example. Edit live online and export clean PDF or Word.",
    intro: "Use this plumbing invoice template for residential service calls, pipe repairs, hydro-jetting and commercial plumbing jobs. The worked example separates inspection, clearing, parts ($285.00) and repair labor (4 hours at $135/hr = $540.00) into a $1,225.00 subtotal ($1,323.00 with 8% sample tax) plus warranty terms. Preview the example here; sign in to edit and export PDF or Word.",
    audience: [
      "Plumbers and drain technicians invoicing residential or commercial repairs",
      "Plumbing contractors separating parts, diagnostics and hourly labor",
      "Service teams recording workmanship warranty terms on every job",
    ],
    steps: [
      "Enter your plumbing company name, customer name, invoice number, service date and due date.",
      "Summarize the diagnosed problem and list parts used alongside your warranty period.",
      "Sign in to open the editor and update the inspection, clearing, parts and labor rows to match the completed job.",
      "Verify parts cost, service and labor totals, applicable sales or service tax, and the final total due.",
      "Export a PDF from the editor to email or hand to the homeowner or property manager.",
    ],
    tips: [
      "Worked example: $140 camera inspection + $260 hydro-jetting + $285 parts + $540 labor = $1,225.00 subtotal ($1,323.00 at 8% tax).",
      "Keep diagnostic or call-out charges visible on their own line so customers never mistake travel and troubleshooting for hidden fees.",
      "State your labor warranty clearly (for example, 90 days or 1 year on workmanship) and note that manufacturer warranties apply separately to parts.",
      "Disclose emergency or after-hours rates before dispatching and mirror that rate wording on the invoice.",
    ],
    faqs: [
      {
        question: "What should a plumbing invoice include?",
        answer: "A complete plumbing invoice lists your business name, license number if required, customer name and service address, invoice number, service date, due date, a description of the problem diagnosed, itemized parts with quantities, labor hours or flat-rate repair charges, any service-call fee, tax, total due, and your workmanship warranty terms.",
      },
      {
        question: "How do plumbers show parts and labor on an invoice?",
        answer: "Keep parts and labor on separate lines so homeowners and property managers can see exact material costs alongside diagnostic, hydro-jetting, or pipe-repair labor. Separating them reduces billing questions and helps commercial clients categorize maintenance expenses.",
      },
      {
        question: "Should I list a service-call fee separately?",
        answer: "Yes. Showing the call-out or diagnostic fee as its own line—and noting if it is credited toward an approved repair—prevents disputes and sets clear pricing expectations before work begins.",
      },
      {
        question: "Can I customize and download this plumbing invoice as PDF or Word?",
        answer: "Yes. Edit the parts, labor rates, warranty period, and tax percentage in the preview, then sign in to open the editor and export a print-ready PDF or editable Word file with no watermark.",
      },
    ],
    relatedHeading: "Related plumbing invoicing resources",
    related: [
      { label: "plumbing work order template (pre-job sign-off)", path: "/templates/invoices/plumbing-work-order" },
      { label: "plumber invoice templates & trade guide", path: "/templates/invoices/plumber" },
      { label: "plumbing quotation template", path: "/templates/quotations/plumbing-quotation" },
      { label: "contractor invoice template", path: "/templates/invoices/invoice-contractor" },
      { label: "contractor invoicing guide & worked plumbing example", path: "/blog/invoice-generator-for-contractors" },
    ],
  },
  "invoice-timesheet": {
    metaTitle: "Free Timesheet Invoice Template (40h Sample)",
    description: "Free timesheet invoice template for hourly work with a worked 40-hour ($1,800) sample, billing period & rates. Edit online and export PDF or Word.",
    intro: "Use this timesheet invoice template to turn logged weekly or biweekly hours into a clear client bill. The worked example tracks 40 hours across two work blocks (24 hours + 16 hours) at $45.00/hour for a $1,800.00 subtotal ($1,944.00 with 8% sample tax). Customize the billing period and rate in the preview, then sign in to edit and export PDF or Word.",
    audience: [
      "Contractors, virtual assistants and consultants billing by logged hours",
      "Agencies and freelancers attaching weekly time logs to client invoices",
      "Teams reconciling project management exports (Toggl, Clockify, Harvest) with accounts payable",
    ],
    steps: [
      "Enter your provider name, client name, invoice number, billing period start/end dates and hourly rate.",
      "Review the sample period log and open the editor after signing in to update dates, task summaries and hours.",
      "Verify that logged hours multiplied by your hourly rate match the subtotal before applying tax.",
      "Reference or attach your daily time-tracking export so the client's finance team can approve quickly.",
      "Export a PDF for billing or Word if your client requests an editable copy.",
    ],
    tips: [
      "Worked example: 24 hours ($1,080.00) + 16 hours ($720.00) = 40 hours @ $45.00/hr = $1,800.00 subtotal ($1,944.00 at 8% tax).",
      "State your rounding increment (6-minute 0.1h or 15-minute 0.25h) in your contract and keep time entries dated.",
      "Include a short review window (for example, 7 days to raise questions on logged hours) alongside your payment deadline.",
      "Check that your billing period start and end dates match the rows listed inside the timesheet table.",
    ],
    faqs: [
      {
        question: "What is a timesheet invoice used for?",
        answer: "A timesheet invoice bills a client for logged hours by combining a summary invoice—with invoice number, billing period, hourly rate, tax, and total due—with a period-by-period breakdown of tasks and hours worked.",
      },
      {
        question: "How should I format hours and rates on a timesheet invoice?",
        answer: "List each work period or date range, summarize the tasks completed, show the hours logged (rounded consistently to 0.1 or 0.25 hours), and multiply by your hourly rate so the client can verify the subtotal in seconds.",
      },
      {
        question: "Do I need to attach a daily time log?",
        answer: "For retainers, virtual assistant work, and multi-week contractor engagements, referencing or attaching a daily log exported from Toggl, Harvest, or Clockify speeds up accounts-payable approval and eliminates follow-up questions.",
      },
      {
        question: "Is this timesheet invoice template free to export?",
        answer: "Yes. Customize your billing period, hourly rate, logged hours, and tax rate in the preview, then sign in to open the editor and download a clean PDF or editable Word document with no watermark.",
      },
    ],
    relatedHeading: "Related hourly billing resources",
    related: [
      { label: "hourly rate invoice template", path: "/templates/invoices/invoice-hourly-rate" },
      { label: "virtual assistant invoicing guide", path: "/blog/invoice-template-for-virtual-assistants" },
      { label: "types of invoices guide", path: "/blog/types-of-invoices" },
    ],
  },
  "plumbing-work-order": {
    metaTitle: "Free Plumbing Work Order Template (PDF)",
    description: "Free plumbing work order template for job dispatch, parts allocation, hourly labor estimates, warranty terms & customer sign-off. Export PDF or Word.",
    intro: "Use this plumbing work order template to assign field technicians, list replacement valves and diagnostic tests, and capture homeowner or property manager approval before work begins. The sample totals $600.00 subtotal ($648.00 with 8% tax) across parts, diagnostics, and 2.5 hours of licensed labor.",
    audience: [
      "Master plumbers and drain technicians dispatching residential or commercial service calls",
      "Plumbing contractors documenting approved parts and hourly labor before repairs start",
      "Property maintenance teams recording license numbers, job addresses, and workmanship warranties",
    ],
    steps: [
      "Assign the work order number, scheduled service date, lead technician, and plumbing license ID.",
      "Summarize the reported leak or pipe issue and confirm the exact property address.",
      "Review parts kits, diagnostic fees, hourly labor estimates, and applicable tax prior to repair.",
      "Capture the customer's signature before installing non-returnable fixtures or shutting off water.",
      "Export PDF for the customer packet or convert completed charges directly using our plumbing invoice template.",
    ],
    tips: [
      "Always capture customer sign-off before opening walls or replacing main shut-off valves.",
      "Match line-item descriptions between your plumbing work order and final plumbing invoice so landlords approve quickly.",
      "Include pressure test targets and workmanship warranty coverage clearly near the signature line.",
    ],
    faqs: [
      {
        question: "What is the difference between a plumbing work order and a plumbing invoice?",
        answer: "A plumbing work order authorizes the scope, technician assignment, and estimated parts/labor before or during service; a plumbing invoice is issued after completion to request payment.",
      },
      {
        question: "What should a plumbing work order include?",
        answer: "Include work order number, plumber license number, customer and job-site address, technician name, issue diagnosis, parts and labor breakdown, tax total, warranty statement, and customer authorization signature.",
      },
    ],
    relatedHeading: "Continue your plumbing paperwork",
    related: [
      { label: "plumbing invoice template", path: "/templates/invoices/invoice-plumbing" },
      { label: "plumber invoicing & trade guide", path: "/templates/invoices/plumber" },
      { label: "plumbing quotation template", path: "/templates/quotations/plumbing-quotation" },
    ],
  },
  "hvac-work-order": {
    metaTitle: "Free HVAC Work Order Template (PDF & Word)",
    description: "Free HVAC work order template for repair dispatch, condenser model tracking, refrigerant checks, parts & EPA tech labor. Edit & export PDF or Word.",
    intro: "Standardize HVAC service dispatch and preventive maintenance calls with this structured work order template. Tracks equipment serial numbers, EPA technician details, coil cleaning, capacitor kits, and customer sign-off totaling $864.00 with 8% tax.",
    audience: [
      "Heating and cooling contractors scheduling seasonal tune-ups and emergency AC repairs",
      "EPA-certified HVAC technicians logging equipment model and serial numbers on site",
      "Commercial facility teams approving compressor, coil, and electrical component replacements",
    ],
    steps: [
      "Record work order #, scheduled date, equipment make/model/serial, and lead technician.",
      "Enter inspection diagnostics, refrigerant checks, and required OEM replacement components.",
      "Verify parts subtotal, technician labor rate, tax calculation, and total authorization amount.",
      "Obtain customer authorization signature and export a print-ready PDF or editable Word file.",
    ],
    tips: [
      "Recording model and serial numbers on the work order saves parts-counter delays if warranty claims arise.",
      "Convert approved HVAC work orders straight into your final HVAC invoice once pressure tests pass.",
    ],
    faqs: [
      {
        question: "Why track HVAC unit serial numbers on a work order?",
        answer: "Model and serial numbers confirm OEM warranty status, pinpoint compatible capacitors or coils, and build an accurate service history for commercial accounts.",
      },
      {
        question: "Can I use this for both residential and commercial HVAC calls?",
        answer: "Yes. Replace the unit serial, EPA license fields, and labor hours to fit rooftop commercial units or residential split systems.",
      },
    ],
    relatedHeading: "Related HVAC billing & quote tools",
    related: [
      { label: "HVAC invoice template", path: "/templates/invoices/invoice-hvac-service" },
      { label: "HVAC trade invoicing guide", path: "/templates/invoices/hvac" },
      { label: "HVAC quotation template", path: "/templates/quotations/hvac-quotation" },
    ],
  },
  "maintenance-work-order": {
    metaTitle: "Free Maintenance Work Order Template (PDF)",
    description: "Free maintenance & repair work order template with priority level, technician assignment, material costs, labor hours & completion sign-off.",
    intro: "Track facility repairs, property maintenance tickets, and preventive servicing cleanly with this work order format. Separates priority levels, hardware costs, and technician labor ($550.00 subtotal / $594.00 total) with completion sign-off.",
    audience: [
      "Property managers and building engineers assigning internal or external repair crews",
      "Handyman businesses and maintenance contractors documenting multi-unit repairs",
      "Corporate facilities teams logging completion sign-off for audit trails",
    ],
    steps: [
      "Assign work order #, priority level, target close date, and responsible technician.",
      "Describe the requested facility repair and confirm suite or unit access details.",
      "List materials, hardware, and labor hours cleanly, then verify subtotal and tax.",
      "Have the building contact sign off on completion before archiving PDF or Word records.",
    ],
    tips: [
      "Pair high-priority urgent repairs with target completion timestamps to meet SLA obligations.",
      "Keep materials itemized separately from hourly technician labor for transparent property owner billing.",
    ],
    faqs: [
      {
        question: "What belongs on a property maintenance work order?",
        answer: "Include ticket/work order number, priority level, property/unit location, assigned technician, issue description, parts and labor breakdown, and completion signature.",
      },
      {
        question: "Can I turn this work order into a handyman invoice?",
        answer: "Yes — copy the completed materials and labor hours directly into our handyman or contractor invoice template for billing.",
      },
    ],
    relatedHeading: "Related maintenance templates",
    related: [
      { label: "handyman invoice template", path: "/templates/invoices/invoice-handyman" },
      { label: "contractor invoice template", path: "/templates/invoices/invoice-contractor" },
      { label: "plumbing work order template", path: "/templates/invoices/plumbing-work-order" },
    ],
  },
  "packing-slip-template": {
    metaTitle: "Free Packing Slip Template (No Prices, PDF)",
    description: "Free price-free packing slip template with SKUs, qty ordered vs shipped, backorder status, parcel count, weight & tracking. Edit & export PDF or Word.",
    intro: "Generate clean, price-free packing slips for e-commerce orders, wholesale fulfillment, and warehouse shipments. Lists SKUs, ordered quantities, shipped quantities, backorder status, carrier tracking, and total package weight without exposing pricing to recipients.",
    audience: [
      "E-commerce brands and Shopify/WooCommerce stores shipping customer parcels",
      "Wholesale distributors separating gift or third-party fulfillment boxes from priced invoices",
      "Warehouse managers verifying multi-carton picks and partial backorders",
    ],
    steps: [
      "Enter the order number, ship date, carrier name, and parcel tracking ID.",
      "Verify Ship From warehouse info and recipient Ship To receiving dock details.",
      "List SKU, item description, ordered count, shipped count, and fulfillment status (without pricing).",
      "Confirm total box count and gross parcel weight, then print or export PDF inside the carton.",
    ],
    tips: [
      "Flag partial shipments or backordered SKUs explicitly so buyers know remaining units are already queued.",
      "Never place wholesale unit pricing on a drop-shipped packing slip unless required for customs clearance.",
    ],
    faqs: [
      {
        question: "Why doesn't a packing slip show prices?",
        answer: "Packing slips accompany physical packages so receivers and warehouse clerks can verify item SKUs and quantities — keeping pricing private from gift recipients, drop-ship customers, or receiving dock staff.",
      },
      {
        question: "What is the difference between a packing slip and an invoice?",
        answer: "A packing slip lists physical items shipped inside the box without prices; a commercial or sales invoice states monetary charges and requests payment.",
      },
    ],
    relatedHeading: "Related fulfillment & billing documents",
    related: [
      { label: "commercial shipping invoice template", path: "/templates/invoices/invoice-commercial-shipping" },
      { label: "delivery challan template", path: "/templates/invoices/delivery-challan" },
      { label: "purchase order template", path: "/templates/invoices/invoice-purchase-order" },
    ],
  },
  "cash-payment-receipt": {
    metaTitle: "Free Payment & Cash Receipt Template (PDF)",
    description: "Free official cash & payment receipt template confirming amount received, method, invoice reference, $0 balance & signature. Export PDF or Word.",
    intro: "Issue clean proof-of-payment receipts for cash transactions, client deposits, service settlements, and walk-in sales. Shows receipt number, payer/payee details, transaction reference, amount paid ($750.00), remaining balance, and authorized receiver signature.",
    audience: [
      "Contractors, tradespeople, and retail sellers accepting cash or direct deposits",
      "Freelancers confirming paid milestone settlements or retainer deposits",
      "Landlords and property managers issuing official paid transaction records",
    ],
    steps: [
      "Enter a sequential receipt number, payment date, and matching invoice or job reference.",
      "Fill payee business details, payer details, payment method (Cash, ACH, Check, UPI, Card), and purpose.",
      "Record the exact amount received and show whether remaining balance is $0.00 (Paid in Full).",
      "Sign digitally or print cleanly to PDF/Word for the customer's financial records.",
    ],
    tips: [
      "Always reference the original invoice number so bookkeeping teams can reconcile cash receipts cleanly.",
      "State 'Paid in Full' or list the remaining unpaid deposit balance explicitly so no follow-up confusion arises.",
    ],
    faqs: [
      {
        question: "When do I issue a payment receipt instead of an invoice?",
        answer: "An invoice requests payment before money changes hands; a payment or cash receipt proves money was already received and documents how much remains due.",
      },
      {
        question: "Can I export this cash receipt to PDF or Word?",
        answer: "Yes. Customize receipt details live, open the workspace editor, and download clean vector PDF or editable DOCX files with zero watermarks.",
      },
    ],
    relatedHeading: "Related receipt & billing guides",
    related: [
      { label: "standard sales receipt template", path: "/templates/invoices/invoice-receipt" },
      { label: "rent receipt template", path: "/templates/invoices/rent-receipt" },
      { label: "invoice vs receipt difference guide", path: "/blog/invoice-vs-receipt" },
    ],
  },
  "bill-of-sale-template": {
    metaTitle: "Free Bill of Sale Template (PDF & Word)",
    description: "Free printable bill of sale template for equipment, furniture & personal property transfers. Includes serial #, purchase price & buyer/seller signatures.",
    intro: "Create a clear written bill of sale to document the legal transfer of tools, machinery, electronics, furniture, or personal property. Records buyer/seller addresses, item serial numbers, agreed purchase price, payment method, as-is warranty language, and dual signatures.",
    audience: [
      "Business owners selling used equipment, machinery, trailers, or commercial fixtures",
      "Private individuals buying or selling high-value electronics, instruments, or furniture",
      "Contractors documenting asset transfers free of undisclosed liens",
    ],
    steps: [
      "Enter full legal names and addresses for both Seller and Buyer alongside the sale date.",
      "Identify the item cleanly using brand, model, color, condition, and serial number.",
      "State total purchase price paid, payment method, and any AS-IS warranty disclaimer.",
      "Select governing state/province, have both parties sign and date, and retain a signed PDF.",
    ],
    tips: [
      "Check government photo IDs against the legal names entered before exchanging certified funds or keys.",
      "Always write out the full serial or model identifier so title transfer cannot be disputed later.",
    ],
    faqs: [
      {
        question: "What does an 'As-Is, Where-Is' clause mean on a bill of sale?",
        answer: "It means the buyer has inspected the item and accepts it in its current physical condition without implied future repair warranties from the seller.",
      },
      {
        question: "Do I need a different template for a car or truck?",
        answer: "Yes — motor vehicles generally require a VIN, odometer mileage disclosure, and lien-free title confirmation, available in our Vehicle Bill of Sale template.",
      },
    ],
    relatedHeading: "Related sale & asset transfer documents",
    related: [
      { label: "motor vehicle bill of sale template", path: "/templates/contracts/vehicle-bill-of-sale" },
      { label: "sales contract template", path: "/templates/contracts/sales-contract" },
      { label: "cash & payment receipt template", path: "/templates/invoices/cash-payment-receipt" },
    ],
  },
  "vehicle-bill-of-sale": {
    metaTitle: "Free Vehicle Bill of Sale Template (PDF)",
    description: "Free auto & motor vehicle bill of sale template with VIN, odometer reading, year/make/model, lien-free title guarantee & DMV-ready signatures.",
    intro: "Prepare a complete motor vehicle bill of sale for private car, truck, motorcycle, or trailer transfers. Includes dedicated fields for Vehicle Identification Number (VIN), odometer disclosure, lien-free title warranty, purchase price, and buyer/seller signatures.",
    audience: [
      "Private auto sellers and buyers completing DMV registration and title transfers",
      "Commercial fleet operators selling used service vans, pickups, or work trucks",
      "Parties recording exact odometer mileage and AS-IS sale condition at closing",
    ],
    steps: [
      "Enter legal names and street addresses for both Seller and Buyer matching driver's licenses.",
      "Verify Year, Make, Model, 17-character VIN, and exact current odometer mileage reading.",
      "Confirm total purchase price paid and note that the title is free of liens or loan payoffs.",
      "Have Seller and Buyer sign in ink or certified e-sign, and retain a clean PDF copy for DMV filing.",
    ],
    tips: [
      "Always verify the 17-character VIN on the dashboard plate matches the paper title character for character.",
      "Pair a signed vehicle bill of sale with a Cash Payment Receipt when closing private auto sales.",
    ],
    faqs: [
      {
        question: "Why is odometer disclosure required on a vehicle bill of sale?",
        answer: "Federal and state DMV laws require accurate mileage reporting at ownership transfer to prevent odometer fraud and calculate title valuation.",
      },
      {
        question: "Does a private car sale need both a title transfer and a bill of sale?",
        answer: "In most jurisdictions, yes — the signed certificate of title transfers legal ownership while the bill of sale serves as your official receipt, tax value proof, and liability cutoff.",
      },
    ],
    relatedHeading: "Related vehicle & payment templates",
    related: [
      { label: "general bill of sale template", path: "/templates/contracts/bill-of-sale-template" },
      { label: "vehicle sale agreement template", path: "/templates/contracts/vehicle-sale-agreement" },
      { label: "cash payment receipt template", path: "/templates/invoices/cash-payment-receipt" },
    ],
  },
  "promissory-note-template": {
    metaTitle: "Free Promissory Note Template (Loan IOU, PDF)",
    description: "Free promissory note IOU template defining principal loan sum, interest rate APR, monthly repayment schedule, late fee terms & signatures.",
    intro: "Document personal or small-business loans in writing with a formal promissory note template. Sets clear principal amount ($15,000), annual interest rate (6.5%), monthly installment schedule, maturity date, default remedies, and borrower/lender execution blocks.",
    audience: [
      "Founders and small businesses documenting short-term working capital or equipment loans",
      "Private lenders, investors, and family members putting loan repayment terms in writing",
      "Borrowers confirming clear installment dates and zero prepayment penalty terms",
    ],
    steps: [
      "List full legal names and addresses of Lender (payee) and Borrower (maker).",
      "Enter principal loan amount, annual interest rate (APR), and execution date.",
      "Specify exact monthly installment amounts or lump-sum payoff date alongside late fee grace terms.",
      "Select governing state law, review usury limits with counsel if needed, and execute signed PDFs.",
    ],
    tips: [
      "Always attach an amortization schedule showing principal vs interest if installments run longer than 12 months.",
      "Check state usury caps on interest rates before finalizing APR terms on private loans.",
    ],
    faqs: [
      {
        question: "What is the difference between a promissory note and a loan agreement?",
        answer: "A promissory note is a streamlined, borrower-signed promise to repay a stated debt on set terms, whereas a full loan agreement adds extensive lender covenants, collateral schedules, and multi-party representations.",
      },
      {
        question: "Is a signed promissory note legally enforceable?",
        answer: "Yes, a clearly drafted promissory note stating principal, repayment schedule, signatures, and lawful consideration is generally enforceable under commercial contract law.",
      },
    ],
    relatedHeading: "Related loan & commercial agreements",
    related: [
      { label: "formal loan agreement template", path: "/templates/contracts/loan-agreement" },
      { label: "bill of sale template", path: "/templates/contracts/bill-of-sale-template" },
      { label: "business contracts guide", path: "/blog/complete-guide-to-business-contracts-freelancers-agencies" },
    ],
  },
  "construction-change-order": {
    metaTitle: "Free Construction Change Order Template (PDF)",
    description: "Free construction change order template documenting scope additions, original vs revised contract total, schedule impact days & owner approval.",
    intro: "Protect contractor margins and keep homeowner/client expectations aligned whenever project plans change mid-build. Shows Change Order #, scope changes, net price delta (+$2,200.00), revised contract sum ($44,200.00), added calendar days, and written approval lines.",
    audience: [
      "General contractors and remodelers pricing mid-project owner upgrades or unforeseen site repairs",
      "Plumbing, electrical, and HVAC subcontractors getting written price sign-off on extra work",
      "Property owners approving schedule shifts and revised contract sums cleanly",
    ],
    steps: [
      "Reference Change Order #, issue date, project name, site address, and original contract sum.",
      "Describe the requested material upgrade or structural alteration clearly alongside exclusions.",
      "Show exact price adjustment (+ or -) and compute the new revised total contract sum.",
      "State added completion days and obtain written owner sign-off before ordering extra materials.",
    ],
    tips: [
      "Never install upgraded fixtures or run extra wiring on verbal hallway approval — get a signed change order first.",
      "Roll approved change order amounts cleanly onto your next progress draw or contractor invoice.",
    ],
    faqs: [
      {
        question: "Does a construction change order replace the original contract?",
        answer: "No — a change order formally amends only the specific scope, contract price, and completion date described, leaving all other terms of the original construction contract unchanged.",
      },
      {
        question: "Should a change order include impact on the project schedule?",
        answer: "Yes. Even small material changes can shift inspection and finish dates, so always note exact added business days or '0 days impact'.",
      },
    ],
    relatedHeading: "Related construction & contracting documents",
    related: [
      { label: "construction proposal template", path: "/templates/proposals/construction-proposal" },
      { label: "subcontractor scope of work template", path: "/templates/proposals/subcontractor-scope-of-work" },
      { label: "contractor invoice template", path: "/templates/invoices/invoice-contractor" },
    ],
  },
  "subcontractor-scope-of-work": {
    metaTitle: "Free Subcontractor Scope of Work (SOW) Template",
    description: "Free subcontractor SOW template defining trade deliverables, explicit exclusions, inspection milestones, fixed sum, retainage & site sign-off.",
    intro: "Prevent costly trade overlap and scope creep on commercial or residential job sites. This subcontractor statement of work (SOW) captures trade division, site address, exact deliverables, explicit exclusions, inspection milestones, subcontract price, and 10% retainage release rules.",
    audience: [
      "General contractors onboarding plumbing, electrical, framing, or HVAC trade subcontractors",
      "Specialty trade contractors defining rough-in vs trim boundaries clearly before mobilization",
      "Project managers preventing extra-work disputes between overlapping site trades",
    ],
    steps: [
      "Name General Contractor, Subcontractor, SOW reference ID, job site address, and CSI trade division.",
      "List exact installation deliverables and code inspections included under the fixed trade bid.",
      "Spell out explicit exclusions (e.g., trenching, concrete core drilling, utility tap fees) clearly.",
      "Confirm rough-in and trim dates, fixed subcontract sum, retainage percentage, and sign-off.",
    ],
    tips: [
      "Listing who supplies permits, scaffolding, dumpsters, and concrete patching prevents mid-project finger-pointing.",
      "Pair every signed Subcontractor SOW with an executed Subcontractor Agreement and W-9 on file.",
    ],
    faqs: [
      {
        question: "Why use a dedicated subcontractor scope of work separately from a general contract?",
        answer: "A dedicated trade SOW spells out technical specifications, code inspections, and exclusions per trade division so multiple subcontractors can sign the same master agreement cleanly.",
      },
      {
        question: "What payment and retainage details should be included?",
        answer: "Include fixed subcontract price, Net billing schedule, and retainage percentage (commonly 5%–10%) plus exact inspection conditions required for final retainage release.",
      },
    ],
    relatedHeading: "Related subcontractor templates",
    related: [
      { label: "subcontractor agreement template", path: "/templates/contracts/subcontractor-agreement" },
      { label: "construction change order template", path: "/templates/proposals/construction-change-order" },
      { label: "construction subcontractor invoice", path: "/templates/invoices/invoice-subcontractor-construction" },
    ],
  },
  "conditional-lien-waiver": {
    metaTitle: "Conditional Lien Waiver Form (PDF & Word)",
    description: "Free conditional lien waiver template on progress payment. Protect contractor and subcontractor lien rights until funds clear. Export PDF or Word.",
    intro: "Never surrender statutory mechanic's lien rights before a progress check actually clears. This conditional lien waiver releases claims strictly up to the stated 'through date' and only once the named check or ACH transfer is paid by the bank.",
    audience: [
      "Subcontractors submitting progress draw paperwork to general contractors or property owners",
      "Material suppliers protecting lien rights pending check clearance or ACH settlement",
      "General contractors collecting compliant draw releases for construction loan disbursements",
    ],
    steps: [
      "Enter the Claimant, Hiring Customer, Property Owner, and exact job site street address.",
      "Specify the Maker of Check, Check/ACH Amount, and the Progress Through Date covered.",
      "List any retainage held back or unresolved Change Orders under Disputed Exceptions.",
      "Sign before a check is deposited; once cleared, pair final payment with an Unconditional Waiver.",
    ],
    tips: [
      "Make sure the Through Date matches the exact cutoff date of your progress invoice, not a later calendar date.",
      "Always carve out contract retainage and unsigned change orders in writing so they remain enforceable.",
    ],
    faqs: [
      {
        question: "When should a contractor use a Conditional Lien Waiver instead of an Unconditional Waiver?",
        answer: "Use a Conditional Lien Waiver whenever you have not yet received cleared funds in your bank account—such as when handing a draw packet to the general contractor alongside your progress invoice.",
      },
      {
        question: "Does a progress waiver wipe out retainage rights?",
        answer: "Not if you explicitly exclude retainage and pending change orders in the Exceptions field and match the Through Date strictly to the billed period.",
      },
    ],
    relatedHeading: "Related construction lien & billing forms",
    related: [
      { label: "unconditional lien waiver template", path: "/templates/contracts/unconditional-lien-waiver" },
      { label: "construction change order template", path: "/templates/proposals/construction-change-order" },
      { label: "contractor invoice template", path: "/templates/invoices/invoice-contractor" },
    ],
  },
  "unconditional-lien-waiver": {
    metaTitle: "Unconditional Lien Waiver Form (PDF & Word)",
    description: "Free unconditional lien waiver and release template for cleared progress or final construction payments. Customize online and export PDF or Word.",
    intro: "Issue a legally clean unconditional release only after construction draw funds have settled and cleared your business bank account. Includes explicit statutory warning language and dedicated exclusions for remaining retainage or unresolved extras.",
    audience: [
      "Specialty trade subcontractors confirming receipt of cleared draw payments",
      "General contractors finalizing progress or completion payouts with owners and lenders",
      "Construction accounting teams archiving clean lien release packets per draw cycle",
    ],
    steps: [
      "Verify cleared bank settlement before replacing a Conditional Waiver with this Unconditional Release.",
      "Enter exact amount actually received, payment through date, and project address details.",
      "Document any excluded retainage or unbilled extras explicitly in the Exceptions box.",
      "Sign and store alongside deposited check copies or ACH remittance receipts.",
    ],
    tips: [
      "Never sign an Unconditional Waiver on the promise of a mailed check—an unconditional release can extinguish lien rights even if a check later bounces.",
      "Double-check that progress releases leave final retainage listed in Excluded Items.",
    ],
    faqs: [
      {
        question: "Why does an unconditional lien waiver include an execution warning?",
        answer: "Most US state lien statutes require prominent notice warning claimants that an unconditional waiver becomes immediately enforceable upon signing, even if payment was not actually received.",
      },
      {
        question: "Can retained funds be excluded from an unconditional progress waiver?",
        answer: "Yes. List unpaid contract retainage percentages and unapproved change orders in the Excluded Items field so only the paid period is released.",
      },
    ],
    relatedHeading: "Related contractor agreements & invoices",
    related: [
      { label: "conditional lien waiver template", path: "/templates/contracts/conditional-lien-waiver" },
      { label: "subcontractor agreement template", path: "/templates/contracts/subcontractor-agreement" },
      { label: "construction subcontractor invoice", path: "/templates/invoices/invoice-subcontractor-construction" },
    ],
  },
  "statement-of-account": {
    metaTitle: "Statement of Account Template (PDF & Word)",
    description: "Free customer statement of account template summarizing open invoices, aging periods, credits, and total balance due. Export clean PDF or Word.",
    intro: "Consolidate multiple open, current, and overdue invoices into one clean Statement of Account so commercial accounts payable teams settle balances faster without digging through email threads.",
    audience: [
      "B2B agencies and service firms sending monthly end-of-period balance summaries",
      "Bookkeepers and A/R specialists managing Net 30 and past-due client ledgers",
      "Wholesalers and retainers consolidating recurring monthly charges onto one page",
    ],
    steps: [
      "Set Statement Number, Statement Date, and the billing window covered (e.g., June 1 – July 12).",
      "List each unpaid or open invoice by original issue date, reference ID, aging bucket, and open balance.",
      "Confirm the automatically reconciled Subtotal and Total Balance Due match your ledger.",
      "Include clear ACH routing, wire, or check remittance instructions at the bottom.",
    ],
    tips: [
      "Send Statements of Account around the 1st and 15th of each month to catch AP check-run cutoffs before invoices age past 45 days.",
      "Attach or link to any invoice marked 30+ Days Past Due when emailing the statement.",
    ],
    faqs: [
      {
        question: "What is the difference between a Statement of Account and an Invoice?",
        answer: "An invoice requests payment for a specific delivery or milestone, while a Statement of Account summarizes all open invoices, credits, and overdue balances across a date window.",
      },
      {
        question: "Does a Statement of Account replace a tax invoice?",
        answer: "No—use your itemized invoices for tax and GST/VAT input documentation, and send a Statement of Account as a consolidated payment summary.",
      },
    ],
    relatedHeading: "Related billing & accounts receivable forms",
    related: [
      { label: "payment reminder invoice", path: "/templates/invoices/invoice-payment-reminder" },
      { label: "cash payment receipt template", path: "/templates/invoices/cash-payment-receipt" },
      { label: "small business invoice template", path: "/templates/invoices/invoice-small-business" },
    ],
  },
  "donation-receipt-template": {
    metaTitle: "Free Donation Receipt Template (PDF & Word)",
    description: "Free 501(c)(3) donation receipt template with donor acknowledgment, federal EIN, gift amount, and IRS quid pro quo statement. Export PDF or Word.",
    intro: "Provide donors with an audit-ready charitable tax acknowledgment immediately after a contribution. Includes organization 501(c)(3) federal EIN, campaign designation, payment method, and the explicit IRS Section 170(f)(8) no-goods-or-services statement.",
    audience: [
      "Nonprofit organizations and charities issuing contemporaneous receipts for $250+ gifts",
      "Schools, foundations, and community alliances running fundraising campaigns",
      "Treasurers preparing organized year-end donor tax substantiation records",
    ],
    steps: [
      "Enter the nonprofit legal name, 501(c)(3) federal EIN, and official mailing address.",
      "Fill in Donor Name, gift date, campaign designation, payment method, and exact gift amount.",
      "Verify the Quid Pro Quo Disclosure confirms whether any goods, dinners, or auction items were received.",
      "Export a signed PDF receipt for email delivery or donor archive.",
    ],
    tips: [
      "For single gifts of $250 or more in the United States, donors generally need written acknowledgment containing a no-goods-or-services statement before filing taxes.",
      "If a donor received dinner tickets or merchandise, subtract fair market value rather than marking the full payment deductible.",
    ],
    faqs: [
      {
        question: "What must a 501(c)(3) donation receipt include?",
        answer: "Include the legal charity name, federal EIN or registration number, donation date and dollar amount, donor name, and an explicit statement stating whether any goods or services were provided in return.",
      },
      {
        question: "Can this donation receipt also be used for corporate sponsorship or pledge acknowledgments?",
        answer: "Use this receipt for charitable gifts; for commercial brand sponsorships where promotional benefits are delivered, pair with a Sponsorship Proposal or Agreement.",
      },
    ],
    relatedHeading: "Related nonprofit & receipt templates",
    related: [
      { label: "nonprofit fundraising proposal", path: "/templates/proposals/nonprofit-fundraising-proposal" },
      { label: "cash payment receipt template", path: "/templates/invoices/cash-payment-receipt" },
      { label: "invoice receipt template", path: "/templates/invoices/invoice-receipt" },
    ],
  },
  "security-deposit-receipt": {
    metaTitle: "Security Deposit Receipt Template (Free PDF)",
    description: "Free rental security deposit receipt template confirming escrow account, lease dates, move-in inspection baseline, and refund terms. Export PDF.",
    intro: "Document move-in security deposits transparently for both landlords and tenants. Records deposit amount, monthly rent, escrow bank account details where required, move-in inspection confirmation, and statutory return timelines.",
    audience: [
      "Residential landlords and property managers collecting move-in deposits",
      "Tenants requesting formal proof of escrow holding and deposit refund terms",
      "Real estate leasing agents assembling clean move-in documentation folders",
    ],
    steps: [
      "Enter Landlord Name, Property Management address, Tenant Name(s), and leased unit address.",
      "Confirm Lease Start, Lease End, monthly rent rate, and exact Security Deposit Amount paid.",
      "Add the financial institution and escrow account notice where state or local rules require it.",
      "Have both landlord and tenant sign alongside the move-in walk-through checklist.",
    ],
    tips: [
      "Keep security deposit funds separate from general operating accounts—many jurisdictions mandate dedicated escrow accounts and interest disclosures.",
      "Attach timestamped move-in photos and a signed condition checklist to avoid move-out disputes.",
    ],
    faqs: [
      {
        question: "Should a security deposit receipt be separate from the monthly rent receipt?",
        answer: "Yes. Separating refundable security deposit funds from monthly rent receipts keeps escrow accounting clean and makes end-of-lease deduction or refund tracking straightforward.",
      },
      {
        question: "How quickly must a residential security deposit be returned?",
        answer: "Statutory timelines vary by state and city (commonly 14 to 45 days after lease termination and key return), so align the Statutory Refund Terms field with local landlord-tenant law.",
      },
    ],
    relatedHeading: "Related landlord & rental documents",
    related: [
      { label: "rent receipt template", path: "/templates/invoices/rent-receipt" },
      { label: "rental agreement template", path: "/templates/contracts/rental-agreement" },
      { label: "late rent notice letter", path: "/templates/letters/late-rent-notice-letter" },
    ],
  },
  "weekly-timesheet-template": {
    metaTitle: "Free Weekly Timesheet Template (PDF & Word)",
    description: "Free weekly employee and contractor timesheet tracking Monday-to-Friday regular hours, overtime, task codes, and manager approval. Export PDF or Word.",
    intro: "Standardize weekly time tracking before generating payroll or client invoices. Organizes Monday-through-Friday project codes, regular hours, overtime breakdowns, deliverable notes, and dual employee/supervisor sign-off on one scannable page.",
    audience: [
      "Hourly employees, contractors, and consultants logging billable client weeks",
      "Project managers approving weekly overtime and sprint task allocations",
      "Payroll and billing administrators reconciling approved hours into invoices",
    ],
    steps: [
      "Record Timesheet ID, Week Ending date, Employee Name, and approving manager.",
      "Log daily task codes with regular vs. overtime hours across Monday through Friday.",
      "Summarize total regular hours, overtime hours, and key weekly deliverables.",
      "Collect employee and supervisor approval signatures before billing on an invoice.",
    ],
    tips: [
      "Verify project task codes match your client Statement of Work so client finance approvers recognize every line.",
      "Convert approved weekly hours straight into a billable PDF using our Timesheet Invoice template.",
    ],
    faqs: [
      {
        question: "What is the difference between a weekly timesheet and a timesheet invoice?",
        answer: "A weekly timesheet tracks and approves daily hours worked internally or with a manager, whereas a timesheet invoice applies hourly/overtime rates, taxes, and payment instructions for client billing.",
      },
      {
        question: "Can contractors track overtime separately on a weekly timesheet?",
        answer: "Yes—separating regular hours from authorized overtime prevents surprise rate disputes when submitting biweekly or monthly client invoices.",
      },
    ],
    relatedHeading: "Convert approved hours into billing",
    related: [
      { label: "timesheet invoice template", path: "/templates/invoices/invoice-timesheet" },
      { label: "hourly rate invoice template", path: "/templates/invoices/invoice-hourly-rate" },
      { label: "weekly status report template", path: "/templates/reports/weekly-status-report" },
    ],
  },
  "meeting-minutes-template": {
    metaTitle: "Free Meeting Minutes Template (PDF & Word)",
    description: "Free meeting minutes template for boards and project teams with attendance, key resolutions, action item owners, and next meeting schedule.",
    intro: "Turn long team syncs or board meetings into crisp, accountable documentation. Captures quorum attendance, apologies, executive decisions, an Action Items table with assigned owners and deadlines, and next meeting scheduling.",
    audience: [
      "Chiefs of staff, project managers, and team leads running weekly operational syncs",
      "Corporate secretaries and nonprofit boards maintaining formal governance records",
      "Client account leads documenting kickoff agreements and action follow-ups",
    ],
    steps: [
      "Enter Meeting Title, organization name, date, time window, venue/video link, chair, and note taker.",
      "Record attendees present and absent apologies cleanly at the top.",
      "Summarize concrete resolutions agreed upon rather than word-for-word transcripts.",
      "Assign every follow-up task an owner, target date, and status inside the Action Items table.",
    ],
    tips: [
      "Circulate finished meeting minutes within 24 hours so owners confirm due dates while context is fresh.",
      "Start the next meeting by reviewing Open Action Items at the top of the agenda.",
    ],
    faqs: [
      {
        question: "What should formal meeting minutes focus on?",
        answer: "Focus on decisions ratified, budget or timeline approvals, attendance quorum, and specific action items with owner names and due dates rather than narrative dialogue.",
      },
      {
        question: "Can this meeting minutes template be used for nonprofit or HOA boards?",
        answer: "Yes—it includes attendance quorum, apologies, chairperson approval sign-off, and next meeting notice suited for both business teams and formal boards.",
      },
    ],
    relatedHeading: "Related operations & team guides",
    related: [
      { label: "meeting notes AI generator", path: "/use-cases/meeting-notes-generator" },
      { label: "project status report template", path: "/templates/reports/project-status-report" },
      { label: "weekly timesheet template", path: "/templates/reports/weekly-timesheet-template" },
    ],
  },
  "late-rent-notice-letter": {
    metaTitle: "Late Rent Notice Letter Template (Free PDF)",
    description: "Free past-due late rent notice letter detailing overdue rent period, contractual late fee, final grace deadline, and payment options. Export PDF or Word.",
    intro: "Send a courteous, clear written notice when residential rent passes the lease due date. Clearly breaks down overdue base rent, lease-authorized late fee, total balance due, and final cure deadline alongside accepted payment methods.",
    audience: [
      "Independent landlords and property managers sending initial past-due reminders",
      "HOA or apartment leasing offices standardizing written late-payment documentation",
      "Housing administrators keeping written communication trails compliant with local rules",
    ],
    steps: [
      "Enter Landlord Name, contact info, Tenant Name, and exact rental unit address.",
      "Fill in the overdue rental period, original due date, base rent, and contractual late fee.",
      "Set a clear Final Cure Deadline and specify approved payment channels (ACH, portal, check).",
      "Deliver per lease notice provisions (email plus posted/mailed copy where required).",
    ],
    tips: [
      "Always verify state statutory grace periods and maximum late-fee caps before assessing or sending a late fee.",
      "Avoid inflammatory threats—a calm, factual accounting notice gets faster payment response and stands up cleanly in housing court if needed.",
    ],
    faqs: [
      {
        question: "Is a Late Rent Notice the same as an eviction notice?",
        answer: "No. A polite Late Rent Notice is a formal payment reminder and ledger summary sent shortly after the due date or grace period; statutory Pay-or-Quit eviction notices follow stricter state-specific forms and service rules.",
      },
      {
        question: "When should landlords charge a late fee on overdue rent?",
        answer: "Only after any lease-stated and state-mandated grace period expires, and strictly at the rate stated in the signed residential lease agreement.",
      },
    ],
    relatedHeading: "Related landlord & rental notices",
    related: [
      { label: "rental agreement template", path: "/templates/contracts/rental-agreement" },
      { label: "rent receipt template", path: "/templates/invoices/rent-receipt" },
      { label: "security deposit receipt", path: "/templates/invoices/security-deposit-receipt" },
    ],
  },
  "electrical-work-order": {
    metaTitle: "Electrical Work Order Template (PDF & Word)",
    description: "Free electrical service work order separating circuit diagnostics, breakers, wiring materials, licensed hourly labor, tax & sign-off. Export PDF or Word.",
    intro: "Authorize residential and commercial electrical repairs before energizing circuits. Records contractor license credentials, circuit panel diagnostic findings, itemized breaker/wiring supplies, licensed labor hours, tax calculation, and customer approval.",
    audience: [
      "Master electricians and electrical contractors quoting panel upgrades or fault repairs",
      "Property maintenance leads dispatching certified field technicians to multi-site buildings",
      "Commercial service managers standardizing field authorization before final invoicing",
    ],
    steps: [
      "Enter Electrical Contractor business details, state license ID, customer name, and service address.",
      "Document circuit load testing and safety findings in Panel Inspection Notes.",
      "Itemize breaker kits, copper wiring materials, and licensed labor hours with tax.",
      "Obtain customer authorization signature on-site before proceeding with energized work.",
    ],
    tips: [
      "Note NEC permit numbers and GFCI/AFCI code compliance updates explicitly for insurance and municipal records.",
      "Convert completed hours cleanly into your final bill using our Electrician Invoice template.",
    ],
    faqs: [
      {
        question: "What does an electrical work order need that an invoice doesn't?",
        answer: "A work order focuses on field diagnostic safety checks, lead technician assignment, permit references, and pre-work customer authorization before issuing the final tax invoice.",
      },
      {
        question: "Should parts and electrician labor be listed separately?",
        answer: "Yes — separating breaker hardware from licensed hourly diagnostic and installation labor prevents pricing confusion and clarifies manufacturer vs workmanship warranties.",
      },
    ],
    relatedHeading: "Related electrical & contractor forms",
    related: [
      { label: "electrician invoice template", path: "/templates/invoices/invoice-electrician" },
      { label: "electrical quotation template", path: "/templates/quotations/electrical-quotation" },
      { label: "warranty certificate template", path: "/templates/contracts/warranty-certificate-template" },
    ],
  },
  "bill-of-lading-template": {
    metaTitle: "Free Straight Bill of Lading (BOL) Template",
    description: "Free uniform straight bill of lading (BOL) template tracking shipper, consignee, SCAC code, NMFC freight class, pallet weight & dock signatures. Export PDF.",
    intro: "Document domestic palletized and LTL freight shipments cleanly from warehouse dock to destination. Captures shipper and consignee addresses, carrier SCAC and seal numbers, NMFC freight class, gross weight, and receipt signatures.",
    audience: [
      "Manufacturers and wholesalers shipping LTL pallet freight across states",
      "Warehouse managers and logistics coordinators issuing carrier dock paperwork",
      "Small importers/distributors pairing freight BOLs with packing slips",
    ],
    steps: [
      "Enter unique BOL number, ship date, Prepaid/Collect freight terms, and SCAC code.",
      "Add Shipper, Consignee, and Motor Carrier trailer/seal details accurately.",
      "List handling units (pallets, crates, cartons), NMFC class, and verified gross weights.",
      "Collect shipper and carrier driver signatures after verifying handling counts at the dock.",
    ],
    tips: [
      "Always record accurate NMFC freight classes and verified scale weights to avoid costly carrier re-classification surcharges.",
      "Pair your Bill of Lading with a detailed SKU Packing Slip inside the lead carton.",
    ],
    faqs: [
      {
        question: "What is the difference between a Bill of Lading and a Packing Slip?",
        answer: "A Bill of Lading is the legally binding transport contract and freight receipt between shipper and carrier, whereas a Packing Slip itemizes internal SKUs and quantities inside cartons for the buyer's warehouse.",
      },
      {
        question: "What does FOB / Freight Terms mean on a BOL?",
        answer: "Prepaid means the shipper pays freight charges; Collect bills the consignee/buyer at destination; Third-Party routes charges to a broker or parent account.",
      },
    ],
    relatedHeading: "Related shipping & logistics documents",
    related: [
      { label: "packing slip template", path: "/templates/invoices/packing-slip-template" },
      { label: "commercial shipping invoice", path: "/templates/invoices/invoice-commercial-shipping" },
      { label: "delivery challan format", path: "/templates/invoices/delivery-challan" },
    ],
  },
  "certificate-of-completion": {
    metaTitle: "Certificate of Completion Template (Free PDF)",
    description: "Free work & project certificate of completion confirming verified deliverables, final walk-through sign-off, warranty start date & final billing trigger.",
    intro: "Formalize project handover and unlock final milestone or retainage payouts. Documents verified completed scope, site inspection acceptance, warranty commencement dates, and dual contractor/client signatures.",
    audience: [
      "General contractors and specialty trades closing residential or commercial projects",
      "Agencies and IT consultants formalizing final client sprint sign-off",
      "Facility managers archiving proof of completed building upgrades",
    ],
    steps: [
      "Reference the Certificate ID, Completion Date, Project Name, and Master Contract ID.",
      "Summarize verified installation work or accepted project deliverables clearly.",
      "Confirm Warranty Start Date and duration alongside final walk-through exceptions.",
      "Collect both contractor and client acceptance signatures prior to releasing retainage.",
    ],
    tips: [
      "Attach any minor seasonal punch-list items separately so minor paint touch-ups do not delay substantial completion sign-off.",
      "Pair this certificate with a Conditional or Unconditional Lien Waiver and your final retainage invoice.",
    ],
    faqs: [
      {
        question: "Why issue a Certificate of Work Completion before sending the final invoice?",
        answer: "Written completion sign-off prevents retroactive scope disputes, establishes the legal start date of workmanship warranties, and triggers contractual release of held retainage.",
      },
      {
        question: "Should a punch list be included inside the Certificate of Completion?",
        answer: "Reference an attached punch list if minor cosmetic touch-ups remain; otherwise note zero open items at final inspection.",
      },
    ],
    relatedHeading: "Related project closeout & construction forms",
    related: [
      { label: "contractor punch list template", path: "/templates/reports/contractor-punch-list-template" },
      { label: "unconditional lien waiver", path: "/templates/contracts/unconditional-lien-waiver" },
      { label: "warranty certificate template", path: "/templates/contracts/warranty-certificate-template" },
    ],
  },
  "warranty-certificate-template": {
    metaTitle: "Workmanship Warranty Certificate (PDF & Word)",
    description: "Free workmanship and parts warranty certificate outlining effective coverage dates, covered repairs, explicit exclusions & claim steps. Export PDF or Word.",
    intro: "Build buyer confidence after service installations and commercial build-outs. Clearly specifies effective vs expiration dates, linked paid invoice number, covered labor/materials, reasonable maintenance exclusions, and direct claim instructions.",
    audience: [
      "Plumbing, HVAC, electrical, and roofing contractors backing installation workmanship",
      "Custom fabricators and equipment installers issuing standardized buyer coverage",
      "Small appliance or solar EPC firms formalizing labor-only vs OEM warranty splits",
    ],
    steps: [
      "Link the Warranty ID to the customer's original paid Invoice Reference and address.",
      "Define explicit start and expiration dates alongside exact covered components or labor.",
      "List clear exclusions (e.g., missed annual filter servicing, third-party modifications).",
      "Provide a single email and phone channel for rapid warranty dispatch.",
    ],
    tips: [
      "Keep manufacturer parts warranty terms separate from contractor labor coverage so customers know who covers shipping vs technician hours after Year 1.",
      "Issue your warranty certificate immediately upon full payment settlement.",
    ],
    faqs: [
      {
        question: "What makes a contractor workmanship warranty enforceable and clear?",
        answer: "State exact start/expiration dates, tie coverage to an invoice ID and installation address, specify required owner upkeep, and clarify whether replacement labor costs are covered.",
      },
      {
        question: "Does a warranty stay valid if a home or building is sold?",
        answer: "Clarify explicitly inside Covered Workmanship whether warranty rights apply strictly to the original contracting customer or are transferable upon notice.",
      },
    ],
    relatedHeading: "Related service invoices & completion forms",
    related: [
      { label: "plumbing invoice template", path: "/templates/invoices/invoice-plumbing" },
      { label: "certificate of completion", path: "/templates/reports/certificate-of-completion" },
      { label: "hvac work order template", path: "/templates/invoices/hvac-work-order" },
    ],
  },
  "lease-renewal-letter": {
    metaTitle: "Free Lease Renewal Letter Template (PDF & Word)",
    description: "Free residential lease renewal offer letter outlining new term dates, updated monthly rent, response deadline & tenant acceptance block. Export PDF or Word.",
    intro: "Keep reliable tenants without last-minute turnover vacancies. Presents current vs proposed renewal rent transparently alongside new lease term dates, response cutoff dates, and confirmation signatures.",
    audience: [
      "Independent residential landlords sending 60-to-90-day renewal options",
      "Property management teams standardizing annual tenant retention notices",
      "Real estate investors documenting clear rent adjustments cleanly",
    ],
    steps: [
      "Send 60–90 days before current lease expiration with exact unit address and tenant names.",
      "Contrast current rent rate cleanly against proposed renewal rate and fixed term options.",
      "Set a clear Tenant Response Deadline matching lease notice provisions.",
      "Upon tenant acceptance, attach a brief Renewal Addendum or execute an updated Rental Agreement.",
    ],
    tips: [
      "Check municipal rent-cap ceilings and statutory notice periods before finalizing renewal increases.",
      "Note explicitly that existing security deposits carry forward under the renewed term.",
    ],
    faqs: [
      {
        question: "How far in advance should landlords send a lease renewal letter?",
        answer: "Typically 60 to 90 days before lease expiration, giving tenants ample time under state or local notice rules to accept the renewal or deliver a notice to vacate.",
      },
      {
        question: "Does signing a lease renewal offer replace the full lease?",
        answer: "It records the tenant's formal choice and updated rent/dates; pair acceptance with a countersigned Renewal Addendum or updated Rental Agreement referencing the original covenants.",
      },
    ],
    relatedHeading: "Related landlord & property management forms",
    related: [
      { label: "rental agreement template", path: "/templates/contracts/rental-agreement" },
      { label: "security deposit receipt", path: "/templates/invoices/security-deposit-receipt" },
      { label: "late rent notice letter", path: "/templates/letters/late-rent-notice-letter" },
    ],
  },
  "performance-improvement-plan": {
    metaTitle: "Performance Improvement Plan (PIP) Template",
    description: "Structured HR PIP template detailing documented performance gaps, 30/60/90-day measurable targets, coaching checkpoints & evaluation outcomes.",
    intro: "Conduct fair, measurable employee performance coaching with clear documentation. Captures concrete SLA/deliverable gaps, realistic 30-to-60-day improvement checkpoints, committed manager support resources, and transparent outcome expectations.",
    audience: [
      "HR business partners and people-ops leads supporting structured performance coaching",
      "Engineering, sales, and operations managers documenting objective 60-day targets",
      "Growing startups standardizing compliant HR review workflows",
    ],
    steps: [
      "Document specific, dated performance examples rather than vague personality traits.",
      "Set 2–3 quantitative milestones in the table with clear Days 1–30 and 1–60 targets.",
      "Specify weekly coaching meetings, pairing, or training the company commits to provide.",
      "Schedule a firm final review date and collect signature acknowledging receipt.",
    ],
    tips: [
      "Every target on a PIP must be realistically achievable within the stated window if coached effectively.",
      "Keep notes from every weekly Thursday/Monday check-in aligned cleanly with HR policy.",
    ],
    faqs: [
      {
        question: "How long should an employee Performance Improvement Plan last?",
        answer: "Most commercial PIPs run 30, 60, or 90 days depending on role complexity, allowing enough runway for structured manager check-ins and measurable behavior turnaround.",
      },
      {
        question: "Does employee signing mean they agree with every criticism?",
        answer: "No — labeling the line 'Receipt Acknowledged' clarifies the employee received and reviewed the targets in writing, even if they hold differing views.",
      },
    ],
    relatedHeading: "Related HR letters & performance forms",
    related: [
      { label: "employee warning letter", path: "/templates/letters/warning-letter" },
      { label: "employee performance report", path: "/templates/reports/employee-performance-report" },
      { label: "termination letter template", path: "/templates/letters/termination-letter" },
    ],
  },
  "board-resolution-template": {
    metaTitle: "Corporate Board Resolution Template (PDF & Word)",
    description: "Free board of directors resolution template for corporate bank accounts, officer signatory powers & contract approvals with quorum vote record.",
    intro: "Generate clean corporate governance documentation required by commercial banks, lenders, and enterprise partners. Includes formal WHEREAS recitals, adopted resolution clauses, director voting count, and Corporate Secretary certification.",
    audience: [
      "Startup founders and corporate secretaries opening business bank or treasury accounts",
      "LLC managers or C-Corp boards approving commercial leases, loans, or signatory powers",
      "Nonprofit boards ratifying annual budgets or grant signatory authority",
    ],
    steps: [
      "Enter legal Corporation Name, state/jurisdiction of incorporation, and effective date.",
      "Name the authorized executive/officer and third-party bank or counterparty cleanly.",
      "Record unanimous written consent or exact director vote tally (For / Opposed).",
      "Have the Corporate Secretary and Board Chair sign and file permanently in the minute book.",
    ],
    tips: [
      "Commercial banks often request exact statutory wording authorizing checking, ACH, and wire limits—confirm whether the bank provides supplemental forms.",
      "Keep all adopted resolutions numbered sequentially inside your corporate binder.",
    ],
    faqs: [
      {
        question: "Can a board resolution be passed without an in-person board meeting?",
        answer: "Yes — most corporate statutes allow Unanimous Written Consent resolutions in lieu of a special meeting when signed by all active directors and permitted by company bylaws.",
      },
      {
        question: "Who signs a certified corporate board resolution?",
        answer: "Typically the Corporate Secretary (certifying quorum adoption and minute-book accuracy) alongside the Board Chair or directors consenting.",
      },
    ],
    relatedHeading: "Related corporate & equity documents",
    related: [
      { label: "cofounder agreement template", path: "/templates/contracts/cofounder-agreement" },
      { label: "partnership agreement template", path: "/templates/contracts/partnership-agreement" },
      { label: "meeting minutes template", path: "/templates/reports/meeting-minutes-template" },
    ],
  },
  "contractor-punch-list-template": {
    metaTitle: "Construction Punch List Template (Free PDF)",
    description: "Free closeout construction punch list tracking room deficiencies, assigned trades, completion deadlines, retainage holdback & homeowner sign-off.",
    intro: "Close residential and commercial builds without lingering loose ends. Organizes walk-through deficiencies room by room alongside responsible subcontractors, target cure dates, retainage release conditions, and dual sign-off.",
    audience: [
      "General contractors and site superintendents running substantial completion walk-throughs",
      "Custom homebuilders and remodelers coordinating paint, millwork, and electrical touch-ups",
      "Property owners tracking final pre-payout fixes systematically",
    ],
    steps: [
      "Record Walk-Through Inspection Date, Target Cure Date, project address, and superintendent.",
      "List each deficiency concisely by room and assign directly to the responsible trade.",
      "Specify clear contract retainage payout conditions tied to listed item completion.",
      "Sign jointly upon walk-through and re-initial each line as trades close them out.",
    ],
    tips: [
      "Take wide + close-up photos of every numbered punch item during the walk-through so trade crews know exact locations.",
      "Separate minor warranty punch items from disputed extra work so retainage payout stays smooth.",
    ],
    faqs: [
      {
        question: "When in a construction project is a punch list created?",
        answer: "Right at Substantial Completion—when the building or remodel is usable for its intended purpose and only minor trim, paint, calibration, or cosmetic corrections remain.",
      },
      {
        question: "Should final payment wait on punch-list items?",
        answer: "Standard industry practice releases main progress draws at substantial completion while holding back an agreed proportion (or retainage) solely until punch-list sign-off.",
      },
    ],
    relatedHeading: "Related contractor closeout forms",
    related: [
      { label: "certificate of completion", path: "/templates/reports/certificate-of-completion" },
      { label: "construction change order", path: "/templates/proposals/construction-change-order" },
      { label: "unconditional lien waiver", path: "/templates/contracts/unconditional-lien-waiver" },
    ],
  },
  "roofing-work-order": {
    metaTitle: "Roofing Work Order Template (PDF & Word)",
    description: "Free roofing work order template separating pitch inspection, flashing & shingle bundles, tear-off labor, tax & homeowner authorization. Export PDF.",
    intro: "Authorize residential and commercial roof repairs with clean material-to-labor breakdowns. Records shingle bundle counts, valley flashing specs, pitch diagnostics, tax, workmanship leak guarantee, and property owner signature.",
    audience: [
      "Roofing contractors estimating shingle repairs, leak flashing, and valley replacements",
      "Storm-restoration estimators documenting clean inspection findings on-site",
      "General contractors dispatching specialized roofing repair crews",
    ],
    steps: [
      "Enter Roofing Contractor credentials, state license ID, and job site address.",
      "Summarize pitch inspection findings and leak origin inside Roof Inspection Notes.",
      "Itemize step flashing, shingle bundles, and tear-off crew labor with automatic tax math.",
      "Obtain property owner authorization before ordering roof drop supplies.",
    ],
    tips: [
      "Clarify explicitly in inspection notes whether rotten plywood decking boards discovered after tear-off incur a fixed per-sheet allowance.",
      "Convert finished jobs into final payment receipts with our Roofing Invoice template.",
    ],
    faqs: [
      {
        question: "What should a roofing work order show separately from a general quote?",
        answer: "Include active leak diagnostics, licensed crew lead details, magnetic nail sweep cleanup, explicit workmanship leak coverage duration, and homeowner authorization before work starts.",
      },
      {
        question: "Are disposal and tear-off labor usually included on the work order?",
        answer: "Yes—separating tear-off and disposal labor from flashing/shingle materials avoids mid-job pricing disputes.",
      },
    ],
    relatedHeading: "Related roofing & contractor forms",
    related: [
      { label: "roofing invoice template", path: "/templates/invoices/invoice-roofing" },
      { label: "roofing quotation template", path: "/templates/quotations/roofing-quotation" },
      { label: "warranty certificate template", path: "/templates/contracts/warranty-certificate-template" },
    ],
  },
  "painting-work-order": {
    metaTitle: "Painting Work Order Template (PDF & Word)",
    description: "Free interior & exterior painting work order separating surface prep, paint color/sheen codes, gallon allowances, labor & owner sign-off. Export PDF.",
    intro: "Document paint color codes, wall prep scope, and sheen levels before a single brush touches drywall. Keeps room prep hours, primer/finish coatings, tax calculation, and adhesion guarantees clear between crew and client.",
    audience: [
      "Residential and commercial painting contractors scoping repaints and move-out refreshes",
      "Property managers dispatching interior unit turn painting crews",
      "Homeowners confirming exact Sherwin-Williams/Benjamin Moore codes in writing",
    ],
    steps: [
      "Enter contractor details, client premises, crew lead, and start/completion dates.",
      "Record exact manufacturer paint codes and room sheen specs (eggshell, satin, semi-gloss).",
      "Break down caulking/masking prep, paint gallons, and two-coat labor cleanly.",
      "Collect client color authorization signature before tinting custom gallon cans.",
    ],
    tips: [
      "Getting signed approval on exact color swatch numbers protects your crew against costly last-minute repaint requests.",
      "Issue completed billing cleanly using our Painting Invoice template.",
    ],
    faqs: [
      {
        question: "Why specify color codes and sheen on a painting work order?",
        answer: "Custom-tinted paint cans cannot be returned—written swatch codes prevent color misunderstandings and double as a touch-up record later.",
      },
      {
        question: "Should drywall patching and caulking appear separately from finish coats?",
        answer: "Yes. Separating wall preparation from two-coat finish rolling lets clients verify prep labor fairly.",
      },
    ],
    relatedHeading: "Related painting & trade forms",
    related: [
      { label: "painting invoice template", path: "/templates/invoices/invoice-painting" },
      { label: "painting quotation template", path: "/templates/quotations/painting-quotation" },
      { label: "cash payment receipt template", path: "/templates/invoices/cash-payment-receipt" },
    ],
  },
  "moving-work-order": {
    metaTitle: "Moving Work Order Template (PDF & Word)",
    description: "Free moving & relocation work order tracking USDOT ID, origin/destination addresses, 3-mover crew hours, packing supplies, cargo valuation & sign-off.",
    intro: "Standardize residential and office relocations from truck dispatch to final delivery sign-off. Captures USDOT carrier credentials, origin/destination routing, inventory notes, hourly crew math, fuel surcharges, and cargo valuation acceptance.",
    audience: [
      "Independent moving carriers and van lines dispatching local/regional crew jobs",
      "Office relocation coordinators documenting commercial moves cleanly",
      "Shippers requesting written hourly breakdown and delivery exception sign-off",
    ],
    steps: [
      "Record USDOT license number, move date, crew captain, and origin/destination addresses.",
      "Summarize room inventory, elevator/stair notes, and fragile packing items.",
      "List wardrobe kits, crew hourly rate totals, and flat dispatch surcharge cleanly.",
      "Obtain shipper sign-off verifying intact room-by-room placement at destination.",
    ],
    tips: [
      "Record stair flights, long-carry elevator waits, and appliance disconnect notes upfront before leaving origin.",
      "Pair completed residential moves with our Moving Services Invoice template.",
    ],
    faqs: [
      {
        question: "What valuation disclosure belongs on a residential moving work order?",
        answer: "Always note whether basic Released Value Protection ($0.60 per pound per article) applies or whether the customer elected Full Value Replacement coverage.",
      },
      {
        question: "Should crew drive time or fuel fees appear separately from loading hours?",
        answer: "Yes—listing truck dispatch/fuel flat charges separately from on-site load/unload hours increases invoice clarity.",
      },
    ],
    relatedHeading: "Related moving & logistics forms",
    related: [
      { label: "moving services invoice", path: "/templates/invoices/invoice-moving-services" },
      { label: "bill of lading template", path: "/templates/contracts/bill-of-lading-template" },
      { label: "moving services quotation", path: "/templates/quotations/moving-services-quotation" },
    ],
  },
  "change-request-form": {
    metaTitle: "Project Change Request Form (CR) Template",
    description: "Free IT & agency change request form (CR) capturing scope addition, business justification, incremental fee, sprint schedule shift & client sign-off.",
    intro: "Control mid-project feature requests and scope creep on software, marketing, and consulting builds. Documents requested scope additions, business rationale, exact hours/fee delta, revised delivery timeline, and stakeholder sign-off.",
    audience: [
      "Software consultancies and digital agencies handling mid-sprint client additions",
      "Product managers and PMOs maintaining formal scope audit trails under an MSA",
      "Freelancers turning 'quick extra requests' into clearly approved paid add-ons",
    ],
    steps: [
      "Link the Change Request ID to your active Project Name and Master SOW reference.",
      "Describe the exact new deliverable and business rationale clearly.",
      "Spell out added engineering/design hours, fee delta, and target milestone shift.",
      "Wait for written client sponsor authorization before placing items into sprint.",
    ],
    tips: [
      "Even zero-cost trade-off swaps benefit from a signed Change Request so timeline shifts stay mutually agreed.",
      "Pair physical building changes with our Construction Change Order template.",
    ],
    faqs: [
      {
        question: "When should an agency or dev team send a Change Request Form?",
        answer: "Send a CR any time a stakeholder requests features, integrations, or timeline accelerations not explicitly covered in the signed Statement of Work.",
      },
      {
        question: "Does a Change Request cancel the original SOW?",
        answer: "No—it amends only the specific deliverables, budget delta, and milestone target dates described in the CR.",
      },
    ],
    relatedHeading: "Related SOW & proposal templates",
    related: [
      { label: "AI consulting SOW template", path: "/templates/proposals/ai-consulting-statement-of-work" },
      { label: "construction change order", path: "/templates/proposals/construction-change-order" },
      { label: "software development proposal", path: "/templates/proposals/software-development-proposal" },
    ],
  },
  "expense-reimbursement-form": {
    metaTitle: "Expense Reimbursement Form Template (Free PDF)",
    description: "Free employee expense reimbursement form tracking business travel, lodging, meals, attached receipts, payout method & manager sign-off. Export PDF.",
    intro: "Accelerate employee and contractor out-of-pocket reimbursements with clean audit compliance. Organizes travel/lodging/meal categories, itemized receipt attachment status, business purpose, total claim sum, and manager approval.",
    audience: [
      "Employees submitting post-conference airfare, hotel, and mileage claims",
      "HR and finance controllers standardizing receipt-backed AP reimbursement packs",
      "Remote startups setting crisp out-of-pocket reimbursement documentation",
    ],
    steps: [
      "Fill in Claim ID, Employee Name/ID, Department, and Business Trip purpose.",
      "List each expense by date, category/merchant, receipt confirmation, and dollar total.",
      "Compute total claim amount cleanly and specify preferred ACH/payroll reimbursement.",
      "Route PDF alongside scanned receipts to your approving manager.",
    ],
    tips: [
      "Require itemized restaurant/merchant receipts (not credit card summary slips alone) for tax deductibility compliance.",
      "Pair periodic team spending summaries with our Monthly Expense Report template.",
    ],
    faqs: [
      {
        question: "What details do finance teams require before paying expense reimbursements?",
        answer: "Business justification, itemized merchant dates and amounts, proof of attached receipts, and direct manager sign-off matching travel policy limits.",
      },
      {
        question: "Are per-diem meals and mileage tracked differently from receipts?",
        answer: "Yes—when claiming IRS standard mileage or flat per-diem rates, note dates, origin-destination miles, and applicable policy rates in the description row.",
      },
    ],
    relatedHeading: "Related HR & accounting reports",
    related: [
      { label: "expense report template", path: "/templates/reports/expense-report" },
      { label: "weekly timesheet template", path: "/templates/reports/weekly-timesheet-template" },
      { label: "salary slip format", path: "/templates/letters/salary-slip-format" },
    ],
  },
  "asset-handover-form": {
    metaTitle: "IT Asset Handover Form Template (PDF & Word)",
    description: "Free company IT equipment & laptop handover form recording asset tags, serial numbers, accessories, inspection condition & return custody terms.",
    intro: "Track company laptops, monitors, keycards, and hardware security tokens reliably across onboarding and offboarding. Captures device asset tags, serial numbers, hardware condition checks, custody responsibilities, and dual signatures.",
    audience: [
      "IT operations leads issuing laptops and badges to new remote or hybrid hires",
      "HR managers recording exit hardware clearances prior to final settlement",
      "Operations teams eliminating missing corporate hardware across distributed teams",
    ],
    steps: [
      "Select issuance or exit return mode and record employee + IT coordinator details.",
      "Enter exact Asset Tag IDs, model descriptions, and chassis serial numbers.",
      "Inspect battery, screen, charger, and badge function and note condition status.",
      "Have employee and IT lead sign and archive cleanly in HR personnel records.",
    ],
    tips: [
      "Record laptop charger and USB-C dock accessories separately so return clearance catches missing cables.",
      "Pair employee departures cleanly with our Relieving Letter and Two Weeks Notice workflows.",
    ],
    faqs: [
      {
        question: "Should serial numbers be recorded even when asset tags exist?",
        answer: "Yes—recording manufacturer serial numbers alongside internal asset tags ensures proof of ownership if sticker tags peel off.",
      },
      {
        question: "When should HR require a return Asset Handover signature?",
        answer: "Complete the return check on or before the employee's final working day alongside final exit clearance.",
      },
    ],
    relatedHeading: "Related HR onboarding & exit forms",
    related: [
      { label: "appointment letter template", path: "/templates/letters/appointment-letter" },
      { label: "relieving letter template", path: "/templates/letters/relieving-letter" },
      { label: "two weeks notice letter", path: "/templates/letters/two-weeks-notice-letter" },
    ],
  },
  "subcontractor-lien-waiver-final": {
    metaTitle: "Final Unconditional Lien Waiver Form (Free PDF)",
    description: "Free subcontractor unconditional waiver and release on final payment confirming cleared final draw and retainage settlement before releasing lien rights.",
    intro: "Close commercial construction contracts cleanly after final settlement and retainage release clear your bank account. Documents total final contract payout, released 10% retainage, any remaining excluded disputes, and statutory execution notice.",
    audience: [
      "Subcontractors closing out completed commercial projects upon cleared final check",
      "General contractors assembling clean lender final closeout release packets",
      "Property owners securing clear title upon final certificate of occupancy",
    ],
    steps: [
      "Confirm final draw AND held retainage funds have fully settled in your bank account.",
      "Enter Claimant, Hiring General Contractor, Project Owner, and job site address.",
      "List exact final settlement sum, released retainage details, and any surviving claims.",
      "Execute and deliver alongside Certificate of Completion and final punch sign-off.",
    ],
    tips: [
      "Never execute a Final Unconditional Lien Waiver while retainage remains unpaid—use a Progress or Conditional Waiver instead.",
      "Cross-reference invoice numbers and cleared wire/check IDs directly for audit clarity.",
    ],
    faqs: [
      {
        question: "What separates a Final Unconditional Lien Waiver from a Progress Waiver?",
        answer: "A Progress Waiver releases lien rights only up to a stated interim date while keeping retainage and future work protected; a Final Unconditional Waiver releases all remaining project lien and bond rights upon final payout.",
      },
      {
        question: "When is it safe for a subcontractor to sign a final unconditional release?",
        answer: "Only after full final contract funds and contract retainage have actually cleared your bank—not while payment is promised or in transit.",
      },
    ],
    relatedHeading: "Related construction lien & closeout forms",
    related: [
      { label: "conditional lien waiver template", path: "/templates/contracts/conditional-lien-waiver" },
      { label: "unconditional lien waiver", path: "/templates/contracts/unconditional-lien-waiver" },
      { label: "certificate of completion", path: "/templates/reports/certificate-of-completion" },
    ],
  },
  "two-weeks-notice-letter": {
    metaTitle: "Two Weeks Notice Letter Template (PDF & Word)",
    description: "Free two weeks notice resignation letter template with polite tone, final working day, transition handover plan & HR forwarding details. Export PDF.",
    intro: "Leave your current employer cleanly on strong professional terms. Follows classic US-standard two weeks notice etiquette: concise formal notice, exact 14-day final working date, proactive handover offer, gratitude, and forwarding details for W-2/benefits mail.",
    audience: [
      "Employees giving standard 14-day notice before starting a new role",
      "Managers or specialists leaving amicably to preserve future references",
      "Remote staff needing crisp written documentation alongside video calls",
    ],
    steps: [
      "Date your letter exactly 14 calendar days ahead of your planned final working day.",
      "Address your direct manager clearly with job title and effective exit date.",
      "Offer practical documentation and account transition support during the final two weeks.",
      "Include personal forwarding email/address for year-end tax and 401(k) notices.",
    ],
    tips: [
      "Keep resignation letters brief, gracious, and forward-looking—skip venting or detailed exit critiques.",
      "Deliver verbally in a brief check-in with your manager first, then send the PDF letter right afterward.",
    ],
    faqs: [
      {
        question: "Is two weeks notice strictly counted as 14 calendar days or 10 business days?",
        answer: "Usually 14 calendar days (including 10 standard weekday working days) ending on a Friday or two weeks from submission date.",
      },
      {
        question: "Should my resignation letter explain why I am leaving?",
        answer: "No—save candid feedback for optional HR exit interviews; keep the permanent personnel-file notice short, polite, and neutral.",
      },
    ],
    relatedHeading: "Related resignation & career letters",
    related: [
      { label: "formal resignation letter", path: "/templates/letters/resignation-letter" },
      { label: "experience letter template", path: "/templates/letters/experience-letter" },
      { label: "relieving letter template", path: "/templates/letters/relieving-letter" },
    ],
  },
  "non-solicitation-agreement": {
    metaTitle: "Non-Solicitation Agreement Template (PDF)",
    description: "Free employee and contractor non-solicitation agreement protecting client accounts and staff relationships reasonably post-separation. Export PDF.",
    intro: "Safeguard recurring client relationships and trained team talent without relying on overbroad non-compete bans. Tailors restricted client solicitation definitions, reasonable 6–24 month terms, hiring protections, and state-law severability cleanly.",
    audience: [
      "Consulting firms, staffing agencies, and SaaS teams onboarding account executives",
      "Founders engaging independent subcontractors on sensitive client engagements",
      "HR teams updating post-employment agreements in states restricting non-competes",
    ],
    steps: [
      "Identify Protected Company, Restricted Party, and effective execution date.",
      "Narrow covered clients strictly to active accounts worked or pitched within 12–18 months.",
      "Set a realistic 6-to-24 month restriction period alongside explicit contractual consideration.",
      "Verify enforceability rules with local employment counsel and collect dual signatures.",
    ],
    tips: [
      "Courts routinely uphold narrow non-solicitation clauses focused strictly on recent active clients even in jurisdictions critical of general non-competes.",
      "Pair with clear Confidentiality / NDA covenants for trade-secret pricing protection.",
    ],
    faqs: [
      {
        question: "How does a Non-Solicitation Agreement differ from a Non-Compete?",
        answer: "A Non-Compete bars working in a competing industry altogether, whereas a Non-Solicitation lets a former employee or contractor work anywhere as long as they do not poach your existing clients or staff.",
      },
      {
        question: "Does a non-solicitation require contractual consideration?",
        answer: "Yes—at hire, new employment satisfies consideration in most states; for existing staff, tie the agreement to a raise, bonus, promotion, or equity grant.",
      },
    ],
    relatedHeading: "Related HR & commercial agreements",
    related: [
      { label: "non-compete agreement template", path: "/templates/contracts/non-compete-agreement" },
      { label: "nda agreement template", path: "/templates/contracts/nda-template" },
      { label: "employment contract template", path: "/templates/contracts/employment-contract" },
    ],
  },
  "vendor-onboarding-form": {
    metaTitle: "Vendor Onboarding Form Template (PDF & Word)",
    description: "Free B2B vendor setup and supplier onboarding packet tracking legal tax EIN/TIN, bank ACH details, payment terms, W-9 & COI verification. Export PDF.",
    intro: "Eliminate accounts-payable payment delays and supplier tax compliance gaps before issuing your first purchase order. Collects exact tax-filing entity names, EIN/TIN, verified ACH bank routing, agreed Net terms, W-9, and insurance COI status on one sheet.",
    audience: [
      "Accounts payable and procurement teams onboarding new suppliers or 1099 contractors",
      "Operations controllers preventing BEC invoice fraud through verified ACH setup",
      "Growing SMBs preparing organized annual 1099 and insurance audit folders",
    ],
    steps: [
      "Enter internal Vendor Profile ID and Accounts Payable submission contact.",
      "Require exact Legal Entity Name matching IRS W-9 / W-8BEN or GST registration.",
      "Capture bank ACH/wire instructions and require voided check or bank letterhead verification.",
      "Verify COI general liability limits and signed tax form attachments prior to activating AP.",
    ],
    tips: [
      "Always verify bank ACH routing updates via a known secondary phone callback to prevent business-email-compromise (BEC) wire fraud.",
      "Store completed vendor packets directly alongside purchase orders and Master Service Agreements.",
    ],
    faqs: [
      {
        question: "Why verify legal entity name and TIN/EIN during vendor onboarding?",
        answer: "Matching AP vendor master records to the supplier's W-9 prevents annual IRS B-Notice penalties and blocked 1099 tax filings.",
      },
      {
        question: "Should startups collect a COI from onsite service vendors?",
        answer: "Yes—obtaining a Certificate of Insurance before contractors enter facilities protects the hiring business against jobsite liability claims.",
      },
    ],
    relatedHeading: "Related procurement & AP documents",
    related: [
      { label: "purchase order template", path: "/templates/invoices/invoice-purchase-order" },
      { label: "statement of account template", path: "/templates/invoices/statement-of-account" },
      { label: "vendor agreement template", path: "/templates/contracts/vendor-agreement" },
    ],
  },
  "demand-letter-payment": {
    metaTitle: "Payment Demand Letter Template (PDF & Word)",
    description: "Free final demand letter for unpaid commercial invoices listing invoice numbers, accrued late fees, final cure date & legal escalation notice.",
    intro: "Prompt stalled debtors to settle seriously overdue accounts without immediately paying collection-agency commissions. Consolidates overdue invoice references, principal owed, contractual late interest, total cure amount, and an unambiguous deadline before collections referral.",
    audience: [
      "Agencies, freelancers, and B2B suppliers collecting invoices past 45–60 days overdue",
      "Accounts receivable managers preparing formal certified-mail pre-litigation files",
      "Small business owners resolving stalled balances ahead of small-claims court",
    ],
    steps: [
      "List specific unpaid invoice numbers, original due dates, and delivered scope clearly.",
      "Verify contractual late-fee math aligns strictly with signed terms and local law.",
      "Set a clear final payment deadline (typically 7 to 10 business days from delivery).",
      "Send via both tracked email PDF and certified mail return-receipt requested.",
    ],
    tips: [
      "Maintain a calm, factual business tone—courts favor organized creditors who documented fair cure opportunities.",
      "Attach copies of original unpaid invoices and signed delivery proofs cleanly.",
    ],
    faqs: [
      {
        question: "What makes a final demand letter more effective than a normal payment reminder?",
        answer: "A final demand sets a concrete cure deadline, quantifies total principal plus accrued fees, and cleanly places the debtor on formal written notice prior to collections or small-claims filing.",
      },
      {
        question: "When should a business send a formal demand letter?",
        answer: "Usually after polite 7-, 15-, and 30-day reminders go unanswered—typically between 45 and 60 days past the original invoice due date.",
      },
    ],
    relatedHeading: "Related collections & billing templates",
    related: [
      { label: "payment reminder letter", path: "/templates/letters/payment-reminder-letter" },
      { label: "statement of account template", path: "/templates/invoices/statement-of-account" },
      { label: "invoice payment reminder", path: "/templates/invoices/invoice-payment-reminder" },
    ],
  },
  "sublease-agreement-template": {
    metaTitle: "Residential Sublease Agreement Template (PDF)",
    description: "Free apartment and house residential sublease contract covering subtenant rent, utilities, security deposit, master landlord consent & move-out dates.",
    intro: "Sublet an apartment or rental home responsibly while staying compliant with your primary residential lease. Documents sublease term dates, master landlord consent confirmation, monthly rent, security deposit escrow, utilities, and furniture condition.",
    audience: [
      "College students or relocating renters temporarily subletting fixed-term apartments",
      "Tenants splitting roommate turnover cleanly with landlord permission",
      "Property managers approving structured short-term subtenant addenda",
    ],
    steps: [
      "Obtain written Master Landlord consent required under almost all primary residential leases.",
      "Enter Sublessor, Subtenant, unit street address, and exact start/end sublease dates.",
      "Clarify rent due date, refundable security deposit amount, and internet/utility responsibility.",
      "Complete move-in inspection photos and have both parties sign alongside copies of Master Lease rules.",
    ],
    tips: [
      "Remember that in most subleases, the original tenant remains legally liable to the Master Landlord if a subtenant misses rent or causes damage—screen subtenants carefully.",
      "Issue a separate Security Deposit Receipt whenever collecting subtenant deposit funds.",
    ],
    faqs: [
      {
        question: "Can a tenant sublease an apartment without the landlord's written permission?",
        answer: "Almost all residential leases require prior written landlord consent—subletting without permission risks lease breach and eviction notice unless local tenant statutes override specific cases.",
      },
      {
        question: "What happens to the subtenant's security deposit at move-out?",
        answer: "The subtenant's deposit is returned directly by the sublessor (minus documented unpaid charges or damage beyond normal wear and tear) within state statutory deadlines.",
      },
    ],
    relatedHeading: "Related landlord & rental documents",
    related: [
      { label: "rental agreement template", path: "/templates/contracts/rental-agreement" },
      { label: "security deposit receipt", path: "/templates/invoices/security-deposit-receipt" },
      { label: "lease renewal letter", path: "/templates/letters/lease-renewal-letter" },
    ],
  },
  "employee-exit-checklist": {
    metaTitle: "Employee Exit & Offboarding Checklist (PDF)",
    description: "Free HR and IT employee exit clearance checklist tracking laptop/badge return, SSO revocation, knowledge handover, benefits & final paycheck release.",
    intro: "Coordinate smooth, security-compliant departures across HR, direct managers, and IT operations. Tracks hardware and access token revocation, account handover status, unused PTO payout rules, NDA reminders, and cross-departmental clearance signatures.",
    audience: [
      "HR teams standardizing remote and hybrid offboarding clearances",
      "IT administrators verifying timely laptop return and SaaS license deprovisioning",
      "Team leads organizing structured account handover before an employee's final day",
    ],
    steps: [
      "Confirm employee exit date, department lead, HR contact, and IT security owner.",
      "Verify knowledge handover, active client ownership transfer, and shared drive migration.",
      "Log IT device return, badge collection, and instant SSO/email deprovisioning.",
      "Document final paycheck + accrued PTO payout dates and obtain HR clearance sign-off.",
    ],
    tips: [
      "Complete SaaS and VPN token deactivation on the exact final working hour scheduled rather than days later.",
      "Pair voluntary departures cleanly with Two Weeks Notice and Relieving Letter workflows.",
    ],
    faqs: [
      {
        question: "What should happen first when an employee exits?",
        answer: "Direct manager knowledge transfer starts immediately upon notice, while IT prepares credential revocation schedules and shipping boxes for remote hardware recovery.",
      },
      {
        question: "Can employers delay earned final paychecks pending equipment return?",
        answer: "Many state labor laws strictly prohibit withholding earned final wages over unreturned laptops—always confirm state wage-payment deadlines with HR/legal before setting payroll holds.",
      },
    ],
    relatedHeading: "Related HR exit & hardware forms",
    related: [
      { label: "IT asset handover form", path: "/templates/reports/asset-handover-form" },
      { label: "relieving letter template", path: "/templates/letters/relieving-letter" },
      { label: "two weeks notice letter", path: "/templates/letters/two-weeks-notice-letter" },
    ],
  },
  "client-onboarding-checklist": {
    metaTitle: "Client Onboarding Checklist Template (PDF)",
    description: "Free agency & B2B client onboarding checklist covering MSA/deposit clearance, GA4/CMS access, stakeholder roles, meeting cadence & Sprint 1 launch.",
    intro: "Turn signed contracts into smooth, fast-moving Sprint 1 deliveries. Keeps legal clearance, initial deposit verification, software/CMS credential collection, weekly communication SLAs, and kickoff action owners visible on one shared page.",
    audience: [
      "Digital marketing, SEO, web design, and software consultancies onboarding new retainers",
      "Customer success managers standardizing enterprise SaaS implementation kickoffs",
      "Freelancers ensuring credentials and deposits clear before creative work begins",
    ],
    steps: [
      "Confirm signed Master Agreement, SOW, and cleared 40% kickoff mobilization payment.",
      "Track Analytics, Search Console, CMS, brand drive, and billing portal access requests.",
      "Lock recurring weekly/biweekly check-in cadence and Slack/email response hours.",
      "Publish approved milestone calendar right after the 60-minute kickoff session.",
    ],
    tips: [
      "Assign an internal sponsor name directly on missing access rows so client teams know who unblocks credentials.",
      "Pair client onboarding checklists cleanly with your signed Statement of Work or Change Request form.",
    ],
    faqs: [
      {
        question: "Why use a structured client onboarding checklist right after contract signing?",
        answer: "The first 72 hours after winning a client set project tone—missing analytics or CMS credentials are the #1 cause of delayed Sprint 1 milestones.",
      },
      {
        question: "Should deposits clear before scheduling kickoff workshops?",
        answer: "Yes—collecting the kickoff invoice and signed agreement prior to blocking senior delivery hours prevents wasted prep if timelines stall.",
      },
    ],
    relatedHeading: "Related consulting & agency workflows",
    related: [
      { label: "AI consulting SOW template", path: "/templates/proposals/ai-consulting-statement-of-work" },
      { label: "project change request form", path: "/templates/proposals/change-request-form" },
      { label: "meeting minutes template", path: "/templates/reports/meeting-minutes-template" },
    ],
  },
  "lawn-care-service-agreement": {
    metaTitle: "Lawn Care Service Agreement Template (PDF)",
    description: "Free recurring lawn care & grounds maintenance contract covering weekly schedule, included services, rain-day delays, monthly fee & termination.",
    intro: "Set clear expectations for recurring residential and HOA turf service before the spring growing season starts. Defines scheduled mowing frequency, included edging/cleanup, excluded tree/mulch extras, monthly retainer fee, and rain-delay makeups.",
    audience: [
      "Lawn care operators formalizing seasonal April–November maintenance routes",
      "Landscaping crews converting one-off mows into dependable monthly retainers",
      "HOA boards and property managers locking predictable grounds upkeep",
    ],
    steps: [
      "Enter Lawn Care Provider company details, client name, and active season window.",
      "Specify weekly or biweekly cut cadence and clear bed edging/cleanup boundaries.",
      "Clarify excluded upgrades (mulch, core aeration, limb pruning) and rain reschedule policy.",
      "Lock monthly retainer fee and collect signatures before the first seasonal visit.",
    ],
    tips: [
      "Ask homeowners to mark concealed dog-fence wires or shallow drip irrigation prior to initial edging.",
      "Attach extra mulch or shrub additions using our Landscaping Work Order template.",
    ],
    faqs: [
      {
        question: "Why bill recurring lawn care on a flat seasonal monthly retainer?",
        answer: "Equal monthly billing across active mowing months smooths contractor payroll across rainy spring growth spikes and late-summer dry weeks.",
      },
      {
        question: "What should stay excluded from base weekly mowing agreements?",
        answer: "Keep seasonal mulching, shrub trimming, aeration, leaf cleanups, and pesticide applications priced as clearly labeled optional add-ons.",
      },
    ],
    relatedHeading: "Related landscaping & yard templates",
    related: [
      { label: "landscaping work order template", path: "/templates/invoices/landscaping-work-order" },
      { label: "landscaping quotation template", path: "/templates/quotations/landscaping-quotation" },
      { label: "landscaping invoice template", path: "/templates/invoices/invoice-landscaping" },
    ],
  },
  "move-in-move-out-checklist": {
    metaTitle: "Move-In Move-Out Inspection Checklist (PDF)",
    description: "Free room-by-room apartment & rental house move-in/move-out condition checklist documenting floors, appliances, keys & security deposit evidence.",
    intro: "Eliminate security-deposit disputes at lease end by documenting unit condition together on Move-In day. Records keys and garage fobs issued, room-by-room surfaces, appliances, lock checks, prior wear notes, and joint signatures.",
    audience: [
      "Residential landlords and leasing agents documenting apartment turnovers",
      "Tenants safeguarding full move-out security deposit refunds against prior wear",
      "Property managers maintaining organized visual audit trails per unit",
    ],
    steps: [
      "Mark Lease Move-In or Move-Out inspection phase and record issued keys/fobs.",
      "Walk room by room verifying flooring, walls, plumbing leaks, appliances, and locks.",
      "Record any minor pre-existing scuffs clearly beside timestamped photo references.",
      "Sign jointly and file right alongside the Rental Agreement and Security Deposit Receipt.",
    ],
    tips: [
      "Email a PDF copy plus timestamped walk-through photos to both parties the exact same day of move-in.",
      "Keep pre-existing marks documented so tenants aren't billed unfairly at move-out.",
    ],
    faqs: [
      {
        question: "What separates normal wear and tear from tenant security-deposit deductions?",
        answer: "Normal wear covers minor paint fading or light carpet traffic over lease duration; deductions apply cleanly to pet urine damage, broken fixtures, unapproved paint, or heavy missing items documented against this baseline.",
      },
      {
        question: "Should tenants sign the move-in checklist too?",
        answer: "Yes—joint signatures prevent selective recollection later when final keys are returned.",
      },
    ],
    relatedHeading: "Related rental & deposit forms",
    related: [
      { label: "security deposit receipt", path: "/templates/invoices/security-deposit-receipt" },
      { label: "rental agreement template", path: "/templates/contracts/rental-agreement" },
      { label: "lease termination letter", path: "/templates/letters/lease-termination-notice" },
    ],
  },
  "construction-daily-log": {
    metaTitle: "Construction Daily Field Report Template (PDF)",
    description: "Free contractor daily field report tracking jobsite weather, trade headcount, completed work, material drops, inspections & safety toolbox logs.",
    intro: "Protect contractor build schedules and pass commercial lender/owner audits cleanly every afternoon. Logs site weather conditions, subcontractor headcounts, completed tasks, delivery timestamps, inspector sign-offs, and daily toolbox safety talks.",
    audience: [
      "General contractors and site superintendents running residential or commercial builds",
      "Construction PMs documenting justified weather or owner-decision delays",
      "Specialty subcontractors reporting daily manpower on multi-trade job sites",
    ],
    steps: [
      "Record Date, Report #, project location, superintendent, and daily weather window.",
      "Log exact headcounts and hours worked across each active trade crew.",
      "Note municipal/code inspections passed and structural/MEP material deliveries.",
      "Highlight daily OSHA safety talks and schedule blockers needing owner action.",
    ],
    tips: [
      "Logging weather delays, owner-supplied fixture backorders, and utility misses daily creates ironclad backing for Change Order schedule extensions.",
      "Attach daily reports alongside monthly progress pay applications.",
    ],
    faqs: [
      {
        question: "Why are daily construction field logs critical for general contractors?",
        answer: "Consistent daily field logs protect contractors in schedule-delay disputes, verify subcontractor manpower during billing audits, and prove continuous OSHA toolbox safety enforcement.",
      },
      {
        question: "Who should sign the construction daily field report?",
        answer: "The on-site Lead Superintendent or Project Foreman should verify and submit daily records at shift wrap.",
      },
    ],
    relatedHeading: "Related construction project forms",
    related: [
      { label: "contractor punch list template", path: "/templates/reports/contractor-punch-list-template" },
      { label: "construction change order", path: "/templates/proposals/construction-change-order" },
      { label: "certificate of completion", path: "/templates/reports/certificate-of-completion" },
    ],
  },
  "landscaping-work-order": {
    metaTitle: "Landscaping Work Order Template (PDF & Word)",
    description: "Free landscaping field work order itemizing mulch, shrubs, bed prep, haul-away labor, tax & client authorization before breaking ground.",
    intro: "Authorize residential yard installations, mulching, and drainage cleanup clearly before crews unload nursery stock. Tracks sprinkler locate notes, plant counts, mulch yards, hourly crew labor, tax math, and initial plant watering care.",
    audience: [
      "Landscape installers quoting seasonal plantings, mulching, and bed edging",
      "Property maintenance leads approving commercial curb-appeal refreshes",
      "Yard care crews turning field site visits into fast paid invoices",
    ],
    steps: [
      "Enter company contact info, property address, foreman name, and site-prep notes.",
      "List exact mulch yards, nursery plant species/pot sizes, and crew labor hours.",
      "Verify automatic subtotal, tax calculation, and total match approved estimate.",
      "Collect client signature and share 21-day watering care guidance.",
    ],
    tips: [
      "Always call 811 underground utility locate services before deep edging or tree auger digging.",
      "Transition seasonal clients smoothly onto a Recurring Lawn Care Agreement.",
    ],
    faqs: [
      {
        question: "Why specify nursery pot size (1-gal vs 3-gal) on a landscaping work order?",
        answer: "Container gallon size determines root maturity and wholesale cost—stating it clearly prevents size misunderstandings during planting.",
      },
      {
        question: "Are plant survival guarantees normally conditioned on watering?",
        answer: "Yes—noting explicit 3x-weekly root soaking guidance protects nurseries if homeowners omit watering during summer heat.",
      },
    ],
    relatedHeading: "Related yard & contractor documents",
    related: [
      { label: "lawn care service agreement", path: "/templates/contracts/lawn-care-service-agreement" },
      { label: "landscaping invoice template", path: "/templates/invoices/invoice-landscaping" },
      { label: "landscaping quotation template", path: "/templates/quotations/landscaping-quotation" },
    ],
  },
  "auto-repair-work-order": {
    metaTitle: "Auto Repair Work Order Template (Free PDF)",
    description: "Free automotive repair shop work order recording VIN, odometer mileage, diagnostic scan findings, OEM parts vs shop labor, tax & warranty.",
    intro: "Run transparent service bays compliant with state automotive repair authorization laws. Documents 17-character VIN, drop-off odometer mileage, technician scan findings, brake/component part prices, ASE hourly labor, tax, and customer sign-off.",
    audience: [
      "Independent auto mechanics, brake shops, and fleet maintenance bays",
      "Service writers documenting written customer repair approvals before teardown",
      "Car owners keeping crisp maintenance and parts-warranty service logs",
    ],
    steps: [
      "Record Shop contact details, Customer Name, vehicle year/make/model, VIN, and mileage.",
      "Log initial OBD diagnostic findings and mechanical measurements (rotor thickness, pads).",
      "Separate OEM/aftermarket part kits cleanly from technician hourly shop rates and tax.",
      "Obtain customer repair authorization signature and display warranty terms.",
    ],
    tips: [
      "Many state consumer automotive laws prohibit charging beyond written authorized estimates without documented customer callback approval.",
      "Convert completed repair orders seamlessly into final customer receipts using our Auto Repair Invoice.",
    ],
    faqs: [
      {
        question: "Why record exact odometer mileage and 17-character VIN on auto repair work orders?",
        answer: "VIN ensures accurate OEM part ordering across mid-year trim changes, while odometer mileage timestamps parts/labor warranties (e.g. 24-month / 24,000-mile coverage).",
      },
      {
        question: "Should automotive parts and technician labor stay on separate lines?",
        answer: "Yes—many state repair-shop statutes require separate subtotals for parts, sublet shop supplies/disposal, and labor hours.",
      },
    ],
    relatedHeading: "Related automotive & shop templates",
    related: [
      { label: "auto repair invoice template", path: "/templates/invoices/invoice-auto-repair" },
      { label: "vehicle bill of sale template", path: "/templates/contracts/vehicle-bill-of-sale" },
      { label: "warranty certificate template", path: "/templates/contracts/warranty-certificate-template" },
    ],
  },
  "lease-termination-notice": {
    metaTitle: "Lease Termination Letter Template (PDF & Word)",
    description: "Free residential lease termination letter stating property address, move-out date, inspection schedule & forwarding address for deposit refund.",
    intro: "Give clean written notice ending a fixed-term or month-to-month residential lease cleanly under lease notice windows. Records property address, final move-out date, key-surrender scheduling, and forwarding address for security deposit return.",
    audience: [
      "Apartment and house tenants giving statutory 30-to-60-day move-out notice",
      "Landlords documenting agreed lease end dates ahead of unit inspection",
      "Relocating renters avoiding unwanted automatic month-to-month lease rollovers",
    ],
    steps: [
      "Verify required advance notice window (commonly 30 or 60 days prior to rent cycle).",
      "Enter Sender, Landlord/Management name, exact unit street address, and exit date.",
      "Provide a clean forwarding mailing address for security deposit check delivery.",
      "Schedule key handover and export PDF to send via tracked email + mail if required.",
    ],
    tips: [
      "Send notice a few days ahead of the 1st-of-month rent cutoff so your final month is never charged for an unintended extra cycle.",
      "Pair key surrender with a jointly signed Move-In/Move-Out Inspection Checklist.",
    ],
    faqs: [
      {
        question: "How much notice is required to terminate a residential lease without penalty?",
        answer: "Most fixed leases require 30 to 60 calendar days written notice prior to lease expiration to prevent automatic month-to-month renewal.",
      },
      {
        question: "Can a tenant break an active lease early using a standard termination notice?",
        answer: "Early termination before fixed lease expiration normally requires either a mutually signed Early Termination Agreement, statutory military/habitability protection, or an agreed buyout fee.",
      },
    ],
    relatedHeading: "Related rental move-out templates",
    related: [
      { label: "move-in move-out checklist", path: "/templates/reports/move-in-move-out-checklist" },
      { label: "notice to vacate letter", path: "/templates/letters/notice-to-vacate-letter" },
      { label: "security deposit receipt", path: "/templates/invoices/security-deposit-receipt" },
    ],
  },
};
