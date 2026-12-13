import type { TemplateInsight } from "./template-insights-types";

// Batch 17: covers all remaining 36 report templates so 100% of operational,
// compliance, engineering, academic, and executive report pages include deep domain copy.
export const insights17: Record<string, TemplateInsight> = {
  "market-analysis-report": {
    heading: "Anchoring TAM/SAM/SOM estimates in bottom-up buyer pricing data",
    paragraphs: [
      "Executive leadership and venture boards quickly spot inflated top-down market decks. Strong Market Analysis Reports verify realistic Serviceable Obtainable Market (SOM) math bottom-up using verified buyer segment counts, realistic ACV willingness-to-pay surveys, and explicit competitor pricing/positioning gaps.",
      "Cite publication year and data source directly beneath every benchmark table.",
    ],
  },
  "compliance-report": {
    heading: "Organizing regulatory audit evidence around control status and target dates",
    paragraphs: [
      "Board risk committees use Compliance Reports to track SOC 2, HIPAA, GDPR, or OSHA adherence chronologically—categorizing controls cleanly as Compliant, Remediation Scheduled, or Exception Documented with named control owners and audit evidence file links.",
      "Highlight pending statutory rule changes upfront inside Section 1.",
    ],
  },
  "report-internship": {
    heading: "Bridging weekly workplace learning logs into verified university assessment",
    paragraphs: [
      "University engineering and management faculties grade internship reports strictly on technical problem reflection rather than diary fluff: summarizing host organization workflows, exact engineering or analytical deliverables shipped, quantitative lessons learned, and mentor validation sign-off.",
      "Protect host company proprietary secrets cleanly while describing methodology.",
    ],
  },
  "report-book": {
    heading: "Structuring concise thesis evaluation, character arcs, and thematic synthesis",
    paragraphs: [
      "Effective academic book reports move swiftly beyond bare plot summaries toward disciplined structural analysis—examining core conflict motivation, historical or genre context, author narrative style strengths, and concrete textual evidence supporting your central evaluation thesis.",
      "Include clean edition and publication attribution cleanly at top header level.",
    ],
  },
  "report-lab": {
    heading: "Presenting scientific methodology, error bars, and reproducible results cleanly",
    paragraphs: [
      "Scientific lab reviewers assess reports strictly on reproducibility and quantitative honesty: isolating controlled vs independent variables, showing exact instrument calibration tolerances, reporting unexpected outlier readings transparently without cherry-picking, and tying discussion claims strictly back to measured tables.",
      "State apparatus model precision and SI units uniformly throughout every calculation.",
    ],
  },
  "project-report": {
    heading: "Summarizing project lifecycle outcomes, budget deltas, and handover wins",
    paragraphs: [
      "Comprehensive Project Reports close cross-functional initiatives by synthesizing original charter goals against delivered outcomes, comparing planned vs actual spend across workstreams, documenting unresolved transition risks, and archiving clean lessons learned for future PMOs.",
      "Place executive KPI summary metrics directly on Page 1.",
    ],
  },
  "website-audit-report": {
    heading: "Prioritizing Core Web Vitals, crawl/index fixes, and broken link repairs",
    paragraphs: [
      "Technical website audits spark fast engineering sprints when triaged strictly by revenue and crawl impact—placing 404 internal links, Search Console canonical/sitemap mismatches, LCP render-blocking JavaScript bottlenecks, and missing metadata schemas above cosmetic pixel tweaks.",
      "Pair every technical flag directly with concrete developer reproduction URLs.",
    ],
  },
  "hr-report": {
    heading: "Tracking headcount velocity, regrettable attrition, and recruiting pipeline",
    paragraphs: [
      "People-ops leadership connects workforce health straight to executive strategy when monthly HR Reports isolate voluntary vs involuntary turnover rates by department, open req time-to-fill trends, diversity hiring benchmarks, and pulse eNPS engagement scores.",
      "Protect anonymized survey cohort privacy inside small departments.",
    ],
  },
  "performance-report": {
    heading: "Aligning departmental KPI targets, variance drivers, and recovery sprints",
    paragraphs: [
      "Operational performance reports transform raw activity counts into clear management choices by highlighting target vs actual threshold deltas, separating seasonal macro impacts from process bottlenecks, and assigning 30-day corrective sprint targets.",
      "Display period-over-period comparisons cleanly using matching baseline windows.",
    ],
  },
  "monthly-report": {
    heading: "Closing monthly management reviews concisely in three scannable blocks",
    paragraphs: [
      "Monthly executive updates keep multi-team founders aligned in ten minutes when organized cleanly around Core KPI Highlights, Budget/Milestone Variance Notes, and Top 3 Priorities for the incoming calendar month.",
      "Archive monthly PDF copies consistently to establish annual strategic visibility.",
    ],
  },
  "weekly-report": {
    heading: "Maintaining fast asynchronous alignment without unnecessary status calls",
    paragraphs: [
      "Distributed teams eliminate endless status meetings by standardizing Friday afternoon Weekly Reports covering Wins Shipped, Active Work-in-Progress, Pending Decisions/Blockers, and Metrics Snapshot on one concise page.",
      "Highlight exact blocker owners explicitly so Monday momentum starts cleanly.",
    ],
  },
  "daily-report": {
    heading: "Recording shift throughput, downtime causes, and clean handoff notes",
    paragraphs: [
      "Hospitality, retail, support, and manufacturing shift managers keep 24/7 operations running cleanly when outgoing supervisors log end-of-shift units produced/orders fulfilled, machine stoppages, cash-drawer balance checks, and priority morning handoff tasks.",
      "Keep entries crisp, timestamped, and signed by outgoing shift leads.",
    ],
  },
  "customer-feedback-report": {
    heading: "Translating NPS verbatims and support tags into product roadmap wins",
    paragraphs: [
      "Customer experience reports spark real retention improvements when grouping unstructured NPS/CSAT survey themes into quantified complaint clusters, quantifying ARR exposure per friction point, and recommending concrete UX or onboarding fixes.",
      "Pair aggregate scores directly with 3–5 unedited anonymized customer quotes.",
    ],
  },
  "environmental-report": {
    heading: "Documenting emissions baselines, waste diversion, and regulatory permits",
    paragraphs: [
      "Facility and sustainability officers satisfy municipal and corporate ESG audits cleanly when tracking Scope 1/2 kWh energy intensities, hazardous waste manifests, water recycling percentages, and air/runoff monitoring limits chronologically against permit ceilings.",
      "Cite calibrated third-party lab testing methodologies alongside every reading.",
    ],
  },
  "quality-assurance-report": {
    heading: "Isolating batch defect Pareto drivers and CAPA verification holds",
    paragraphs: [
      "Manufacturing and software QA leads maintain zero-defect shipments by logging sampled lot pass/fail rates, top 3 root defect categories, quarantined rework unit counts, and Corrective and Preventive Action (CAPA) re-inspection clearances.",
      "Track first-pass yield percentage trends across sequential shifts.",
    ],
  },
  "production-report": {
    heading: "Diagnosing OEE line availability, shift scrap losses, and schedule attainment",
    paragraphs: [
      "Plant directors maximize factory capacity daily by isolating Planned vs Actual unit volume, Overall Equipment Effectiveness (OEE) machine changeover downtime minutes, raw material scrap %. and preventive maintenance schedule compliance.",
      "Break production bottlenecks down cleanly by machine line ID.",
    ],
  },
  "it-infrastructure-report": {
    heading: "Summarizing SLA uptime, cloud spend optimization, and patch posture",
    paragraphs: [
      "IT and DevOps leaders build executive trust across CFOs and CTOs by balancing 99.9%+ service uptime logs cleanly alongside AWS/Azure cloud utilization savings, critical CVE patching compliance rates, and DR failover drill outcomes.",
      "Track cloud storage growth vs budget forecasts proactively.",
    ],
  },
  "case-study-report": {
    heading: "Structuring Situation-Action-Quantified Outcome stories buyers trust",
    paragraphs: [
      "B2B buyers treat glossy vendor claims skeptically—credible Case Study Reports win enterprise RFPs cleanly by detailing the client's exact legacy operational bottleneck, implementation constraints overcome, and verified post-rollout savings or ROI multiples.",
      "Anchor quotes directly with named stakeholder titles whenever approved.",
    ],
  },
  "survey-report": {
    heading: "Reporting respondent sample sizes, methodology limits, and key takeaways",
    paragraphs: [
      "Research and internal survey briefings avoid misleading executive pivots by displaying exact participant response rate percentages, margin-of-error caveats, segmented demographic breakdowns, and prioritized executive action options.",
      "Present full distributions honestly rather than selective highlight averages alone.",
    ],
  },
  "variance-report": {
    heading: "Separating volume, price, and timing causes inside budget variances",
    paragraphs: [
      "FP&A managers deliver crisp CFO clarity by dissecting budget misses into exact root drivers—unit volume shortfall vs raw material inflation vs shifted milestone invoice timing—marking every material variance line with clear recovery adjustments.",
      "Use uniform favorable/unfavorable sign conventions consistently across tables.",
    ],
  },
  "due-diligence-report": {
    heading: "Grading M&A technical, financial, and IP red flags before deal close",
    paragraphs: [
      "Acquirers and institutional investors rely on clear Due Diligence summaries categorizing findings across High-Risk Deal Breakers (missing employee IP assignments, unrecorded tax liabilities, fragile customer concentration), Negotiable Escrow Remedies, and Clean Verified Controls.",
      "Map every open diligence question straight to closing checklist conditions.",
    ],
  },
  "project-closure-report": {
    heading: "Completing formal PMO archive sign-offs, resource release, and retro",
    paragraphs: [
      "Official project closure prevents phantom '99% done' initiatives from lingering across engineering calendars by capturing client acceptance dates, releasing allocated team/vendor retainers, closing cost codes, and recording candid retrospective wins/misses.",
      "Pair final closure cleanly with warranty support transition contacts.",
    ],
  },
  "uat-report": {
    heading: "Gating production go-live launches on documented business user sign-offs",
    paragraphs: [
      "Enterprise software implementations avoid chaotic rollout Fridays by logging every User Acceptance Testing (UAT) end-to-end scenario pass/fail status, Sev-1/Sev-2 defect resolution clearances, and explicit business sponsor Go/No-Go signature authorization.",
      "Defer any documented low-severity cosmetic deferrals transparently onto Phase 2.",
    ],
  },
  "monthly-financial-report": {
    heading: "Linking P&L EBITDA, cash flow burn, and A/R aging onto one executive packet",
    paragraphs: [
      "Small business owners and startup boards gain crystal financial control every month when pairing Accrual Income Statements cleanly alongside Cash Flow Operating Bridges, 30/60/90-day Accounts Receivable aging alerts, and ending cash runway balances.",
      "Deliver finalized close packets consistently by Business Day 8–10.",
    ],
  },
  "seo-performance-report": {
    heading: "Connecting Search Console non-brand clicks to commercial page value",
    paragraphs: [
      "Transparent SEO reporting focuses client leadership on compounding commercial equity: non-branded organic impression trajectories, average position moves into top-10 bands, new indexed commercial templates/articles, and assisted conversion revenue trends.",
      "Tie technical canonical and internal-link rollouts directly to next-month ranking cohorts.",
    ],
  },
  "bug-audit-report": {
    heading: "Formatting reproducible bug steps, severity SLAs, and regression traces",
    paragraphs: [
      "Engineering QA audits cut triage back-and-forth sharply when every issue log specifies exact OS/browser environment versions, numbered minimal reproduction steps, expected vs actual DOM/API payloads, console logs, and clear P0–P3 severity priorities.",
      "Link failing regression specs cleanly to release commit SHAs.",
    ],
  },
  "sales-activity-report": {
    heading: "Diagnosing SDR outbound touch ratios, meetings booked, and conversion drops",
    paragraphs: [
      "Sales managers spot pipeline shortfalls six weeks earlier by monitoring leading rep inputs—cold calls connected, personalized emails sent, discovery meetings held, stage-2 qualification conversion %, and active daily CRM hygiene compliance.",
      "Coach lagging call-to-meeting conversion ratios rather than activity totals alone.",
    ],
  },
  "incident-investigation-report": {
    heading: "Conducting blameless root-cause 5-Whys and durable corrective fixes",
    paragraphs: [
      "Safety and engineering post-incident investigations eliminate repeat outages fastest when documenting objective millisecond/minute timelines, identifying systemic missing guardrails via structured 5-Whys rather than scapegoating operators, and locking concrete preventive owners with due dates.",
      "Preserve raw photographic, log, and witness statements verbatim.",
    ],
  },
  "social-media-analytics-report": {
    heading: "Tracking saves, shares, retention curves, and link-in-bio pipeline clicks",
    paragraphs: [
      "Sophisticated brand teams look past raw follower counts cleanly toward meaningful engagement signals: short-form watch-time completion rates, high-intent post saves and peer shares, outbound link conversions, and top creative formats worth doubling down on next sprint.",
      "Separate organic community metrics cleanly from paid campaign spend.",
    ],
  },
  "employee-performance-review-report": {
    heading: "Pairing balanced 360 competency feedback with measurable growth goals",
    paragraphs: [
      "Annual and semi-annual appraisal reports strengthen team retention when balancing specific observed achievements evenly against targeted next-level development skills, manager coaching commitments, and transparent career track criteria.",
      "Anchor every performance summary in documented Q1–Q4 deliverables.",
    ],
  },
  "market-research-report": {
    heading: "Synthesizing buyer interview insights and pricing sensitivity cleanly",
    paragraphs: [
      "Go-to-market teams launch stronger products when research reports group qualitative customer interview quotes clearly alongside Van Westendorp/willingness-to-pay survey charts, competitive feature matrices, and concrete positioning recommendations.",
      "Separate verified buyer behaviors sharply from speculative wishes.",
    ],
  },
  "report-cybersecurity-incident": {
    heading: "Coordinating breach containment, IOC evidence preservation, and notice timers",
    paragraphs: [
      "Security incident response reports uphold strict legal and insurance readiness by capturing exact initial compromise detection timestamps, isolated endpoint/account scopes, Indicators of Compromise (IOCs) preserved for forensics, and regulatory 72-hour notification compliance assessments.",
      "Restrict sensitive post-incident containment distribution strictly on need-to-know lists.",
    ],
  },
  "report-sustainability-esg": {
    heading: "Aligning GRI/ISSB carbon disclosures, labor metrics, and governance transparency",
    paragraphs: [
      "Corporate ESG reporting satisfies institutional procurement questionnaires cleanly by structuring verifiable Scope 1–3 emissions calculation boundaries, renewable electricity procurement ratios, workforce safety LTIR records, and independent board oversight governance.",
      "Disclose estimation methodologies transparently wherever supplier data stays estimated.",
    ],
  },
  "report-product-launch-postmortem": {
    heading: "Reviewing launch day readiness, activation friction, and revenue delta",
    paragraphs: [
      "Post-launch retros convert every major feature release into organizational muscle by scoring Launch KPI attainment against targets, flagging support ticket spikes, documenting deployment/marketing coordination slips, and locking top-3 playbook upgrades before next quarter.",
      "Schedule retrospective reviews inside 10 business days of public availability.",
    ],
  },
  "report-employee-training-evaluation": {
    heading: "Measuring Kirkpatrick skill transfer and post-workshop productivity lift",
    paragraphs: [
      "L&D teams justify annual training budgets smoothly when tracking beyond simple satisfaction smiles sheets—combining immediate post-session competency quiz scores with 30-to-60 day manager observation of applied on-the-job tool adoption and error drops.",
      "Track per-seat program completion metrics cleanly across cohorts.",
    ],
  },
  "report-inventory-warehouse-audit": {
    heading: "Pinpointing bin count accuracy, dead-stock write-downs, and shrink causes",
    paragraphs: [
      "Annual and cycle-count warehouse audits preserve healthy balance-sheet margins by reconciling physical floor bin tallies cleanly against ERP book values, isolating damaged or expired shrinkage lines, flagging 180-day slow-moving SKU reserves, and recommending slotting improvements.",
      "Separate high-value A-item cycle variance thresholds explicitly.",
    ],
  },
};
