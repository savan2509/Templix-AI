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
  "invoice-catering": {
    metaTitle: "Free Catering Invoice Template (PDF & Word)",
    description: "Free catering invoice template with guest counts, menu prices, deposits and balance due. Preview the example; sign in to edit and export PDF or Word.",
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
      { label: "catering contract template", path: "/templates/contracts/catering-contract" },
    ],
  },
  "event-proposal": {
    metaTitle: "Free Event Proposal Template & Maker (PDF & Word)",
    description: "Create an event proposal with objectives, guest count, venue, budget and planning timeline. Preview the sample, then sign in to edit and export PDF or Word.",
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
    description: "Free freelancer invoice template for flat-rate projects, milestones and client deliverables. Preview the $4,250.00 sample; sign in to edit and export PDF or Word.",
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
      { label: "best invoice templates for freelancers guide", path: "/blog/best-invoice-templates-for-freelancers" },
    ],
  },
  "invoice-plumbing": {
    metaTitle: "Free Plumbing Invoice Template (Parts & Labor)",
    description: "Free plumbing invoice template with itemized parts, labor and service-call fees. Preview the completed example; sign in to edit and export PDF or Word.",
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
      { label: "plumber invoice templates & trade guide", path: "/templates/invoices/plumber" },
      { label: "contractor invoice template", path: "/templates/invoices/invoice-contractor" },
      { label: "contractor invoicing guide & worked plumbing example", path: "/blog/invoice-generator-for-contractors" },
    ],
  },
  "invoice-timesheet": {
    metaTitle: "Free Timesheet Invoice Template for Hourly Work (PDF & Word)",
    description: "Free timesheet invoice template with a 40-hour worked example, hourly rates and billing period. Preview online; sign in to edit and export PDF or Word.",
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
};
