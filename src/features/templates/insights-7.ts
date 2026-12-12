import type { TemplateInsight } from "./template-insights-types";

// Batch 7: expert H2 information-gain sections across high-volume HR/real-estate letters,
// specialist ATS resumes, core business/operational reports, and startup business plans.
export const insights7: Record<string, TemplateInsight> = {
  "salary-slip-format": {
    heading: "Earnings vs statutory deductions on bank-compliant monthly salary slips",
    paragraphs: [
      "Both loan underwriters and visa officers inspect monthly payslips for clear separation between fixed Earnings (Basic Pay, HRA, Conveyance, Special Allowance) and statutory Deductions (Provident Fund, Professional Tax, TDS/Income Tax withholding).",
      "Always display employee ID, PAN/tax ID, bank account masked digits, paid days versus LOP (Loss of Pay) days, and net take-home pay in both numbers and words.",
    ],
  },
  "relieving-letter": {
    heading: "Final clearance verification and exact tenure dates on relieving letters",
    paragraphs: [
      "An official relieving letter confirms a departing employee exited in good standing and has completed handover and full-and-final clearance—a mandatory check during background verification at the next employer.",
      "Ensure legal employee name, designation at exit, resignation acceptance reference, and exact last working date match internal HR records and EPF exit dates without discrepancy.",
    ],
  },
  "experience-letter": {
    heading: "Documenting verified roles, skills, and official signatory authority",
    paragraphs: [
      "Work experience certificates carry crucial weight in corporate HR onboarding, skilled immigration points assessments, and university MBA applications. Listing exact start and end dates, progressive titles, core duties, and official HR contact details makes third-party verification fast.",
      "Print or export on company letterhead with authorized signatory name, title, and direct verification email.",
    ],
  },
  "appointment-letter": {
    heading: "Bridging an offer summary into binding employment onboarding terms",
    paragraphs: [
      "Unlike a brief initial Offer Letter, a formal Appointment Letter details probation evaluation duration (typically 3–6 months), statutory notice periods after confirmation, base vs variable CTC breakdown, work-location expectations, and confidentiality obligations.",
      "Collect a countersigned acknowledgment copy on Day 1 alongside identity and tax documentation.",
    ],
  },
  "internship-cover-letter": {
    heading: "Turning coursework, lab projects, and availability into interview hooks",
    paragraphs: [
      "Students and career entrants rarely have years of corporate experience, so hiring managers scan internship cover letters for tangible proof of initiative—relevant class capstone projects, hackathon builds, volunteer coordination, and clear semester availability dates.",
      "Research the company's active product or campaign and dedicate one sharp paragraph explaining why you want to learn with that exact team.",
    ],
  },
  "termination-letter": {
    heading: "Objective separation records, final paycheck timing, and benefits notice",
    paragraphs: [
      "Clear, unemotional termination notices protect both employer and departing staff by documenting effective exit date, prior written coaching (if for cause) or restructuring status, final wage settlement schedule, and unused PTO rules under state law.",
      "Include an explicit checklist for laptop, keys, corporate cards, and badge return alongside continuing confidentiality duties.",
    ],
  },
  "warning-letter": {
    heading: "Specific incident dates, improvement benchmarks, and review check-ins",
    paragraphs: [
      "Effective HR disciplinary warnings remain strictly factual—recording exact policy citations, dates of missed deadlines or attendance issues, measurable expectations going forward, and a scheduled 30-day review check-in.",
      "Have the employee sign strictly to acknowledge receipt of the written feedback (noting refusal if applicable) for clean compliance records.",
    ],
  },
  "letter-of-intent": {
    heading: "Using a clean LOI to align commercial deal terms before legal drafting",
    paragraphs: [
      "In acquisitions, commercial leases, and strategic B2B partnerships, a Letter of Intent captures headline price, timeline, diligence conditions, and an exclusivity window before either party invests heavily in full legal contracts.",
      "Explicitly designate non-binding valuation/deal outline sections separately from binding confidentiality, exclusivity, and governing-law clauses.",
    ],
  },
  "payment-reminder-letter": {
    heading: "Escalating overdue receivables calmly without burning client bridges",
    paragraphs: [
      "Formal payment reminder letters work best when they stick cleanly to facts: overdue invoice numbers, original due dates, aging days, exact balance owed, and direct payment channels. Sending an escalating 15-day polite reminder before a 45-day final demand keeps account relationships healthy while demonstrating audit rigor.",
      "Always verify with bookkeeping that no recent wire or check crossed in transit before dispatching.",
    ],
  },
  "notice-to-vacate-letter": {
    heading: "Protecting your security deposit refund with statutory move-out notice",
    paragraphs: [
      "Most residential leases require written 30-day or 60-day advance notice aligned with rent payment cycles before vacating. Providing your planned key-handover date, forwarding mailing address for the security deposit check, and requesting a joint walk-through inspection avoids surprise holdover rent deductions.",
      "Send via both email and certified delivery if your lease specifies formal written notice.",
    ],
  },
  "employment-verification-letter": {
    heading: "Answering mortgage, rental, and visa checks accurately and safely",
    paragraphs: [
      "Banks, landlords, and consulates frequently require signed employer confirmation of job title, hire date, active full-time status, and annualized salary. Confirming only verified facts authorized by the employee keeps HR compliant with privacy rules.",
      "Include an HR phone extension and official corporate email so underwriters can complete fast verbal confirmation.",
    ],
  },
  "salary-increment-request-letter": {
    heading: "Leading raise requests with measurable ROI and market compensation data",
    paragraphs: [
      "Successful compensation review letters focus on forward value and proven outcomes rather than personal living expenses. Highlighting revenue influenced, hours saved, expanded direct reports, and verified market salary ranges builds an objective business case for your manager.",
      "Submit 4 to 6 weeks before annual budget lock or performance calibration cycles.",
    ],
  },
  "resume-product-manager": {
    heading: "Showing outcome velocity, roadmap trade-offs, and cross-functional scale",
    paragraphs: [
      "Strong product manager resumes avoid generic feature lists and instead spotlight hypothesis validation, active user growth, conversion lift, and ARR retained across engineering, design, and GTM launches.",
      "Anchor each role with key product metrics (e.g., DAU/MAU, retention cohort lift, funnel conversion) in crisp bullet points.",
    ],
  },
  "resume-devops-engineer": {
    heading: "Quantifying deployment frequency, IaC reliability, and cloud cost savings",
    paragraphs: [
      "Engineering leaders recruiting DevOps and SRE talent prioritize measurable reliability outcomes: reducing deploy lead times, cutting cloud AWS/GCP spend via autoscaling, eliminating manual toil with Terraform/Ansible, and maintaining 99.99% SLA uptime.",
      "List exact orchestration stacks (Kubernetes, Docker, GitHub Actions, Prometheus) cleanly in a text-parsable skills block.",
    ],
  },
  "resume-ux-designer": {
    heading: "Communicating UX impact clearly inside text-based ATS resume parsers",
    paragraphs: [
      "Creative designers often lose interviews when decorative multi-column PDF graphics scramble Applicant Tracking System parsers. Keep your resume single-column text with measurable usability results (task-completion speed, drop-off reduction, design-system adoption) and link cleanly to your visual portfolio.",
      "Highlight research synthesis, accessibility (WCAG AA) wins, and Figma design-token handoffs.",
    ],
  },
  "resume-cybersecurity-analyst": {
    heading: "Highlighting SOC incident triage, compliance audits, and risk reduction",
    paragraphs: [
      "Security hiring teams look for proven alert triage speed (MTTD/MTTR), hands-on SIEM rule tuning, phishing/IAM hardening, and audit readiness across frameworks like NIST CSF, SOC 2 Type II, or ISO 27001.",
      "Display active credentials (CISSP, CompTIA Security+, CEH, CISM) right below your contact header.",
    ],
  },
  "resume-financial-analyst": {
    heading: "Putting 3-statement modeling accuracy and EBITDA impact front and center",
    paragraphs: [
      "Finance recruiters scan quickly for FP&A forecasting variance, M&A valuation models, SQL/Power BI automation, and cost-structure insights that guided executive capital decisions.",
      "Note portfolio sizes, budget magnitudes managed, and CFA/CPA exam progress cleanly.",
    ],
  },
  "resume-mechanical-engineer": {
    heading: "Connecting CAD/FEA design rigor to manufacturable DFM cost wins",
    paragraphs: [
      "Manufacturing and R&D employers value mechanical engineers who pair SolidWorks/Creo modeling and ANSYS thermal or structural FEA with hands-on GD&T tolerance stack-ups and supplier DFM cost reductions.",
      "Quantify scrap reduction, cycle-time gains, and ASME/ISO quality compliance directly in project bullets.",
    ],
  },
  "resume-civil-engineer": {
    heading: "Emphasizing PE licensure track, Civil 3D grading, and site permit wins",
    paragraphs: [
      "Civil and structural engineering resumes stand out by linking technical deliverables (stormwater drainage, foundation design, AutoCAD Civil 3D corridor modeling) to approved municipal permits and on-budget contractor field inspections.",
      "Clearly note EIT/FE or state PE license numbers alongside project dollar values.",
    ],
  },
  "resume-business-analyst": {
    heading: "Proving requirements clarity, SQL literacy, and UAT defect reduction",
    paragraphs: [
      "Employers hire business analysts to bridge messy stakeholder workflows and engineering sprint backlogs. Demonstrating quantified reductions in UAT rework, clearer BRD/FRD acceptance criteria, and automated KPI reporting separates top candidates.",
      "List BPMN, Jira, SQL, and Tableau/Power BI proficiencies cleanly for keyword matching.",
    ],
  },
  "cv-academic": {
    heading: "Structuring multi-page academic CVs for grants, tenure, and fellowships",
    paragraphs: [
      "Unlike 1-to-2-page industry resumes, an Academic CV prioritizes comprehensive scholarly evidence: terminal degrees, thesis advisors, peer-reviewed journal publications, competitive grants secured, conference keynotes, and courses taught.",
      "Group peer-reviewed articles separately from works-in-progress and adhere closely to discipline citation formatting.",
    ],
  },
  "resume-internship": {
    heading: "Elevating academic capstones and technical skills for entry-level roles",
    paragraphs: [
      "When direct industry experience is slim, put Education (relevant upper-level coursework, GPA if strong) and 2–3 structured Technical or Academic Projects above part-time campus jobs.",
      "Use strong action verbs ('Architected', 'Analyzed', 'Coordinated') and quantify team size or output results cleanly.",
    ],
  },
  "business-report": {
    heading: "Opening executive business reports with bottom-line KPI takeaways",
    paragraphs: [
      "Busy leadership teams read executive summaries before diving into appendices. Front-loading key revenue metrics, budget variance causes, risk flags, and specific recommended decisions lets stakeholders align rapidly.",
      "Keep charts and comparison tables scannable with uniform currency units and clear comparison periods.",
    ],
  },
  "project-status-report": {
    heading: "Using RAG health indicators and escalation triggers in weekly status reports",
    paragraphs: [
      "Effective project status reports go beyond listing completed tasks—they spotlight Red/Amber/Green schedule and budget health alongside exact blockers needing executive decisions this week.",
      "Highlight target milestone dates vs forecast shifts transparently to maintain sponsor trust.",
    ],
  },
  "annual-report": {
    heading: "Balancing financial performance accountability with strategic vision",
    paragraphs: [
      "Annual reports align shareholders, donors, or board directors around year-over-year performance milestones, margin progression, customer retention metrics, and next-year capital priorities.",
      "Pair factual GAAP/audited highlights with grounded operational lessons learned.",
    ],
  },
  "expense-report": {
    heading: "Audit-proof expense categorization, mileage logs, and receipt matching",
    paragraphs: [
      "Structured employee expense reports speed reimbursement cycles by categorizing airfare, lodging, client meals, software subscriptions, and IRS-rate mileage cleanly with tax amounts separated.",
      "Always pair corporate card charges with itemized merchant receipts noting business purpose and attendees.",
    ],
  },
  "incident-report": {
    heading: "Recording factual timelines and corrective actions without speculation",
    paragraphs: [
      "Workplace safety, IT outage, and HR incident reports hold up under regulatory audits only when written objectively: recording exact timestamps, witnesses interviewed, physical or system evidence preserved, and root-cause remediation steps.",
      "Distinguish verified facts observed immediately from follow-up preventive measures assigned to owners.",
    ],
  },
  "seo-report": {
    heading: "Tying organic search impressions and CTR directly to revenue pipeline",
    paragraphs: [
      "Client-ready SEO reports elevate beyond vanity keyword counts by mapping Google Search Console impression growth, average position improvements, technical Core Web Vitals fixes, and organic landing-page conversions directly alongside next-month editorial sprints.",
      "Separate branded search traffic from non-branded discovery gains so clients see true market expansion.",
    ],
  },
  "restaurant-business-plan": {
    heading: "Modeling food cost %, seat turnover, and lease ratios for hospitality lenders",
    paragraphs: [
      "Restaurant investors and SBA loan officers examine prime costs (food/beverage COGS plus hourly kitchen and floor labor typically targeted under 60%–65% of sales), average check size, daily seat turns, and occupancy lease ratios.",
      "Include realistic pre-opening working capital reserves for liquor permitting and soft-launch staffing.",
    ],
  },
  "ecommerce-business-plan": {
    heading: "Stress-testing CAC, 3PL shipping margins, and inventory cashflow",
    paragraphs: [
      "Successful e-commerce plans avoid rosy top-line forecasts by breaking down landed unit cost, 3PL pick-and-pack fees, payment processing, customer return rates, paid ad Customer Acquisition Cost (CAC), and repeat 12-month LTV.",
      "Detail working capital buffers needed ahead of Q4 holiday inventory buys.",
    ],
  },
  "saas-business-plan": {
    heading: "Unit economics investors check: NRR, payback months, and gross margin",
    paragraphs: [
      "Software startup plans stand out when grounded in realistic SaaS metrics: Monthly Recurring Revenue (MRR) trajectory, net dollar retention (NRR), cloud infrastructure gross margin (75%+), CAC payback window, and enterprise vs product-led growth channels.",
      "Connect engineering hiring milestones clearly to product roadmap revenue unlocks.",
    ],
  },
  "business-plan-lean-canvas": {
    heading: "Validating problem-solution fit on one fast-iterating Lean Canvas page",
    paragraphs: [
      "The 9-box Lean Canvas lets founders stress-test customer pain points, existing alternatives, unfair advantage, and early unit cost structures in under an hour before committing months to a 30-page formal pitch plan.",
      "Focus sharpest attention on Early Adopters and Unfair Advantage rather than generic 'everyone' markets.",
    ],
  },
  "cleaning-company-business-plan": {
    heading: "Winning predictable commercial janitorial margins and crew utilization",
    paragraphs: [
      "Residential and commercial cleaning companies scale fastest when shifting from sporadic deep-cleans toward multi-year commercial office contracts. Modeling crew hourly utilization, chemical supply ratios, general liability bonding, and client churn keeps expansion profitable.",
      "Separate startup equipment drops from recurring supervisor oversight expenses.",
    ],
  },
  "franchise-business-plan": {
    heading: "Accounting for franchise royalties, ad-fund levies, and SBA ramp timelines",
    paragraphs: [
      "Lenders financing franchise openings require itemization of initial franchise fees, build-out leasehold improvements, ongoing gross-sales royalty percentages, national marketing fund fees, and 6-to-12-month ramp cash reserves.",
      "Tie local territory traffic counts and Item 19 FDD benchmarks directly into conservative Year 1 breakeven projections.",
    ],
  },
};
