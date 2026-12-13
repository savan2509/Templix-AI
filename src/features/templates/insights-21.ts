import type { TemplateInsight } from "./template-insights-types";

// Batch 21: bespoke expert insights covering all 8 Wave 9 high-demand templates
// (sustaining 100% active canonical template insight coverage past 600 templates).
export const insights21: Record<string, TemplateInsight> = {
  "mutual-nda-template": {
    heading: "Balancing two-way disclosures before sharing proprietary roadmaps or customer lists",
    paragraphs: [
      "Whenever both sides evaluate a technical integration, co-marketing alliance, or acquisition, a one-sided NDA delays legal review because the counterparty refuses asymmetric terms. A clean Mutual NDA binds both Disclosing and Receiving obligations symmetrically from day one.",
      "Keep four carve-outs explicit—public information, independent development, third-party lawful disclosure, and court-ordered subpoenas—and specify a clear 3-year survival term alongside trade-secret carve-outs.",
    ],
  },
  "consulting-retainer-agreement": {
    heading: "Preventing endless scope carry-over with capped rollovers and upfront billing",
    paragraphs: [
      "Monthly retainers fail most often over two gray areas: whether unused hours roll over indefinitely (creating sudden 60-hour spikes months later) and when overage advisory time triggers extra billing.",
      "Anchor base retainers on the 1st of each calendar month ahead of delivery, cap unused hour carryover strictly to one month (or zero rollover), and require advance email confirmation before billing over-cap hours.",
    ],
  },
  "freelance-deposit-invoice": {
    heading: "Locking studio sprint calendars smoothly with separated deposit and deferred lines",
    paragraphs: [
      "Client finance teams approve upfront kickoff deposits faster when the deposit invoice shows the full project fee transparently alongside the exact percentage due immediately (e.g., 50% upfront plus setup) and clearly marks remaining milestone amounts deferred.",
      "Always pair the due date with explicit sprint reservation language showing that design or engineering dates hold only after the kickoff transfer clears.",
    ],
  },
  "saas-subscription-invoice": {
    heading: "Eliminating AP delays with PO references, seat tiers, and renewal notices",
    paragraphs: [
      "Enterprise procurement departments put software bills on hold whenever customer Purchase Order numbers, exact annual term dates, or separate security add-on SKUs (such as SAML SSO) are buried inside vague lump-sum lines.",
      "Listing seat counts, unit annual pricing, exact service period dates, and explicit 30-day non-renewal notice terms ensures smooth corporate payment approval before subscription cutover.",
    ],
  },
  "general-liability-waiver": {
    heading: "Making participant risk acknowledgments clear, specific, and enforceable",
    paragraphs: [
      "Generic one-line disclaimers rarely withstand scrutiny when injuries or property claims occur at athletic clinics, workshops, or venue rentals. Spell out concrete physical and terrain hazards inherent to the activity alongside voluntary assumption-of-risk consent.",
      "Include an emergency medical transport authorization line, verifiable emergency contact phone number, and an explicit parent or legal guardian signature block whenever minors attend.",
    ],
  },
  "photography-model-release": {
    heading: "Documenting paid buyout compensation and campaign usage rights for commercial clearance",
    paragraphs: [
      "Brands, ad platforms, and print buyers require an unbroken chain of model release clearance before launching paid media campaigns. A concise Model Release records the session date, campaign name, exact buyout fee, and clear media scope.",
      "Pair unrestricted crop, print, and social distribution rights with clear protective boundaries—barring defamatory edits or third-party stock resales—so talent signs confidently without redlines.",
    ],
  },
  "employee-onboarding-checklist": {
    heading: "Coordinating IT provisioning, compliance sign-off, and 30-day milestone gates",
    paragraphs: [
      "Structured onboarding separates fast-ramping new hires from stalled first weeks spent waiting for laptop access or missing HR forms. Mapping T-3 day IT tasks separately from Day-1 HR compliance keeps each department accountable.",
      "Pair Week-1 engineering or role walk-throughs with concrete Day-30 milestone reviews so managers and People Ops spot blockers early.",
    ],
  },
  "work-from-home-policy": {
    heading: "Aligning core overlap hours, endpoint security, and home-office stipends in writing",
    paragraphs: [
      "Hybrid and remote friction drops dramatically when organizations document exact synchronous overlap hours (for example, 10:00 AM–3:00 PM local team time) alongside predictable Tuesday/Wednesday vs. remote days.",
      "Explicitly tie work-from-home privileges to BitLocker/FileVault disk encryption, VPN usage on public networks, and documented desk-setup plus monthly internet stipend caps.",
    ],
  },
};
