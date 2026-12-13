import type { TemplateInsight } from "./template-insights-types";

// Batch 20: bespoke expert insights covering all 8 Wave 8 high-demand templates
// (preserving 100% active canonical template insight coverage).
export const insights20: Record<string, TemplateInsight> = {
  "commercial-lease-loi": {
    heading: "Separating non-binding rent headlines from binding exclusivity windows",
    paragraphs: [
      "A Commercial Lease Letter of Intent lets tenants and landlords align quickly on rentable square footage, Triple Net (NNN) pass-through caps, Tenant Improvement (TI) allowances, and abated free-rent months before paying real estate counsel to draft a 40-page lease.",
      "Clearly label financial numbers non-binding while isolating Landlord Exclusivity ('off-market no-shop' for 21 to 30 days) and Mutual Confidentiality under an explicit Binding Provisions clause so your prospective location is held cleanly during space planning.",
    ],
  },
  "joint-venture-mou": {
    heading: "Defining partner ownership, revenue share, and a conversion deadline in every MOU",
    paragraphs: [
      "Joint venture partnerships stall when organizations verbally assume how shared leads, engineering hours, or pre-existing intellectual property will be divided. Writing a structured two-page MOU anchors exactly which partner handles customer contracting, permitting, and delivery.",
      "Always pair the operational split table with a clear Background IP retention paragraph and a 60-to-90-day target conversion window so the MOU cleanly transitions into an enforceable Joint Venture or Teaming Agreement rather than lingering indefinitely.",
    ],
  },
  "cease-and-desist-letter": {
    heading: "Documenting dates, trademark registrations, and evidence preservation demands",
    paragraphs: [
      "An effective Cease and Desist letter stays strictly factual, calm, and verifiable—citing trademark registration numbers, copyright dates, contract sections, or screenshots of unauthorized listings alongside a specific 7-to-14-day removal deadline.",
      "Include an explicit Evidence Preservation (Litigation Hold) paragraph demanding retention of ad logs, supplier records, and sales receipts; marketplace sellers and counterparties resolve clear, well-documented notices significantly faster than vague threats.",
    ],
  },
  "power-of-attorney-form": {
    heading: "Naming successor agents and state notarization formalities upfront",
    paragraphs: [
      "Banks, brokerage firms, and county recorders routinely reject generic Power of Attorney sheets that omit successor backup agents or explicit durability language specifying whether authority survives incapacity.",
      "Enumerate concrete banking, tax, and property powers clearly, pair the execution block with disinterested adult witness lines and notary acknowledgment reminders, and verify your state's statutory short-form witness rules before final signing.",
    ],
  },
  "freelance-retainer-invoice": {
    heading: "Clarifying base reserved hours vs. over-cap sprint work on retainer bills",
    paragraphs: [
      "Client finance teams approve recurring retainer invoices fastest when the statement separates the fixed monthly capacity block (e.g., 20 reserved advisory hours) cleanly from any pre-approved overage sprint hours billed separately.",
      "State explicitly in the header and footer whether unused monthly retainer hours expire at month-end ('use-it-or-lose-it') or roll over, eliminating surprise reconciliation arguments at quarterly renewals.",
    ],
  },
  "medical-receipt-invoice": {
    heading: "Providing CPT procedure codes and zero-tax clarity for HSA/FSA claims",
    paragraphs: [
      "Patients submitting out-of-pocket medical receipts to Health Savings Accounts (HSA), Flexible Spending Accounts (FSA), or insurers get reimbursed without rejection delays only when receipts list exact CPT procedure codes, date of service, clinic NPI, and patient payment method.",
      "Separating gross clinical charges from tax-exempt 0% clinical billing status ensures both clinic patient ledgers and benefit administrator audits match to the cent.",
    ],
  },
  "employee-handbook-acknowledgment": {
    heading: "Protecting HR onboarding with dated edition revisions and at-will clarity",
    paragraphs: [
      "Storing a generic undated policy acknowledgment gives HR zero proof of which handbook rules an employee actually saw when remote-work, AI data security, or leave policies change mid-year. Always stamp both the exact Handbook Edition/Revision number and effective date cleanly above the signature line.",
      "Pair key policy highlights (SOC 2 security, code of conduct, anti-harassment) with an unambiguous At-Will Employment clarification stating the handbook summarizes policies rather than forming an implied fixed-term contract.",
    ],
  },
  "standard-operating-procedure-template": {
    heading: "Turning tribal workflow knowledge into auditable SOP steps and SLA targets",
    paragraphs: [
      "Operational bottlenecks happen when runbooks describe high-level philosophy instead of specifying who owns Step 1 vs. Step 2, exact verification evidence required before handoff, and response SLAs per gate.",
      "Assign an explicit Process Owner, list system prerequisites (VPN, PagerDuty, permissions) upfront, and schedule a 6-month revision cadence so customer support, engineering, and ISO/SOC audit reviews stay permanently aligned.",
    ],
  },
};
