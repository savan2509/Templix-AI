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
};
