import type { TemplateInsight } from "./template-insights-types";

// Batch 16: covers all remaining 47 resume templates so 100% of resume pages
// carry role-specific ATS strategy and recruiter-tested information gain.
export const insights16: Record<string, TemplateInsight> = {
  "resume-electrician": {
    heading: "Highlighting journeyman licensure, NEC code familiarity, and panel upgrades",
    paragraphs: [
      "Electrical contractors hiring licensed journeymen or apprentices look immediately for state license registration tiers, NFPA 70 / NEC code mastery, commercial 3-phase switchgear troubleshooting, and clean OSHA-30 safety credentials.",
      "List exact conduit bending, PLC diagnostics, and low-voltage testing tools inside a single-column skills block.",
    ],
  },
  "resume-chef": {
    heading: "Quantifying kitchen brigade size, food-cost %, and menu turn volume",
    paragraphs: [
      "Hospitality groups evaluate culinary leaders by real operational metrics beyond dish artistry: tight food-cost percentages (26%–30%), nightly cover throughput, ServSafe certification compliance, and prep-kitchen labor control across brigades.",
      "Call out seasonal menu engineering wins and kitchen waste reductions directly in bullet leads.",
    ],
  },
  "resume-flight-attendant": {
    heading: "Centering FAA cabin safety, emergency drills, and multi-route poise",
    paragraphs: [
      "Airlines screen flight attendant applicants carefully on CPR/AED readiness, FAA cabin safety compliance, calm conflict de-escalation under pressure, international service etiquette, and spoken language fluency ratings.",
      "Display verified customer-facing hospitality volume and multi-timezone schedule flexibility clearly.",
    ],
  },
  "resume-dental-hygienist": {
    heading: "Emphasizing RDH licensure, periodontal charting, and radiographs",
    paragraphs: [
      "Private dental practices scan hygienist resumes first for active state RDH licenses, local anesthesia/nitrous certifications, Eaglesoft/Dentrix software familiarity, digital panoramic imaging speed, and high patient hygiene recall conversion.",
      "Place state license credentials and CPR certification right below your name header.",
    ],
  },
  "resume-physical-therapist": {
    heading: "Presenting DPT specialization, caseload volume, and outcome scores",
    paragraphs: [
      "Outpatient clinics and hospitals check active state PT licenses, Orthopedic (OCS) or Neuro specialty certifications, daily patient visit caseload targets, EMR documentation compliance (WebPT/Epic), and measurable mobility outcome improvements.",
      "Separate acute rehab experience cleanly from orthopedic sports therapy rotations.",
    ],
  },
  "resume-truck-driver": {
    heading: "Foregrounding CDL-A endorsements, clean MVR mileage, and DOT compliance",
    paragraphs: [
      "Fleet safety directors verify active Class A/B CDL credentials, Hazmat/Tanker/Doubles endorsements, consecutive safe accident-free mileage totals, ELD electronic logbook precision, and refrigerated or flatbed cargo tie-down experience in under five seconds.",
      "State regional vs OTR availability clearly at the top summary line.",
    ],
  },
  "resume-social-worker": {
    heading: "Documenting LCSW/LMSW credentials, caseload coordination, and advocacy",
    paragraphs: [
      "Healthcare systems and public agencies look first for state LMSW/LCSW license levels, crisis intervention protocols, multidisciplinary care-plan coordination, Medicaid/grant documentation compliance, and average active client caseload managed.",
      "Highlight trauma-informed care frameworks and bilingual community fluency where relevant.",
    ],
  },
  "resume-dentist": {
    heading: "Showcasing clinical procedure production, CAD/CAM skills, and licensure",
    paragraphs: [
      "Dental service organizations and associate practices assess DDS/DMD candidates by restorative, endodontic, implant, and CEREC CAD/CAM proficiency, average daily production throughput, DEA license standing, and warm chairside patient retention.",
      "Keep postgraduate AEGD/GPR residency training clearly separated from associate work.",
    ],
  },
  "resume-bank-teller": {
    heading: "Proving cash-drawer balancing accuracy and KYC cross-sell referrals",
    paragraphs: [
      "Retail banking branches prioritize trustworthy cash handling precision (e.g., 99.9%+ balanced drawer audits), BSA/AML compliance diligence, quick member transaction throughput, and warm referrals converting teller interactions into checking or loan opens.",
      "Mention core teller platform familiarity and notary public commissions cleanly.",
    ],
  },
  "resume-warehouse-associate": {
    heading: "Highlighting forklift certifications, pick-pack UPH speed, and safety",
    paragraphs: [
      "Fulfillment centers filter warehouse applications quickly on OSHA-certified sit-down/reach forklift operator tickets, RF scanner pick accuracy (99%+), units-per-hour (UPH) throughput targets, and consecutive injury-free safety records.",
      "Include shift flexibility and pallet-jack load security skills upfront.",
    ],
  },
  "resume-receptionist": {
    heading: "Highlighting multi-line phone triage, CRM scheduling, and client warmth",
    paragraphs: [
      "Front-desk coordinators stand out when quantifying multi-line switchboard volume, executive calendar coordination across Google Workspace or Outlook, visitor NDA check-in workflows, and office supply vendor coordination.",
      "Keep layout crisp and typo-free to reflect polished front-office professionalism.",
    ],
  },
  "resume-video-editor": {
    heading: "Linking visual pacing reels cleanly beside Premiere/Resolve speed metrics",
    paragraphs: [
      "Agencies and creator teams evaluate video editors by linking a concise 60-second portfolio reel cleanly above ATS-friendly bullet points covering Adobe Premiere/After Effects/DaVinci Resolve speed, retention watch-time lifts, and short-form vertical cutdowns.",
      "Mention color grading LUTs and audio loudness normalization compliance.",
    ],
  },
  "resume-network-administrator": {
    heading: "Listing Cisco/Fortinet routing uptime, VLAN security, and zero-trust ops",
    paragraphs: [
      "Infrastructure managers scan IT sysadmin resumes fast for CCNA/Network+ credentials, Cisco/Meraki switching and firewall rule audits, multi-site VPN reliability, Windows Active Directory/Entra ID administration, and measured reductions in network downtime tickets.",
      "Specify endpoint counts supported cleanly per organization.",
    ],
  },
  "resume-paralegal": {
    heading: "Emphasizing e-discovery tools, docketing precision, and brief drafting",
    paragraphs: [
      "Law firms and corporate legal departments look for ABA paralegal credentials, Relativity/Logikcull e-discovery experience, court ECF e-filing across federal/state dockets, witness deposition summaries, and high billable hour realization.",
      "Highlight practice specialty focus (corporate M&A, family, IP, or commercial litigation).",
    ],
  },
  "resume-recruiter": {
    heading: "Quantifying time-to-fill drops, full-cycle requisitions, and offer accepts",
    paragraphs: [
      "Talent leaders judge recruiters strictly on hiring funnel metrics: active requisitions closed simultaneously, days-to-fill benchmarks versus target, LinkedIn Recruiter InMail response rates, Boolean sourcing depth, and 90%+ offer acceptance rates.",
      "Mention ATS platforms owned cleanly (Greenhouse, Lever, Workday, iCIMS).",
    ],
  },
  "resume-executive": {
    heading: "Framing board-level P&L ownership, EBITDA expansion, and M&A turnarounds",
    paragraphs: [
      "VP and C-suite resumes replace tactical task lists cleanly with enterprise value creation: total P&L budget governed, ARR or EBITDA percentage expansion, multi-country org scaling, successful post-merger integrations, and board capital strategy wins.",
      "Open with a sharp 3-line Executive Mandate summary followed by quantified strategic highlights.",
    ],
  },
  "resume-nurse": {
    heading: "Displaying RN license compact status, unit acuity, and patient ratio wins",
    paragraphs: [
      "Hospital nurse recruiters check compact RN licensure, BLS/ACLS/PALS expiration dates, unit specialty experience (ICU, Med-Surg, Telemetry, ER), Epic charting fluency, and HCAHPS patient satisfaction metrics on first glance.",
      "Avoid abbreviating specialty clinical interventions obscurely across different hospital systems.",
    ],
  },
  "resume-sales": {
    heading: "Quantifying annual quota attainment, pipeline expansion, and deal cycle speed",
    paragraphs: [
      "Revenue leaders look immediately for hard sales results: quota % achieved quarter-over-quarter, net-new ARR closed, outbound pipeline created, average ACV size, and multi-threaded enterprise negotiations shortened.",
      "Use strong revenue verbs ('Closed', 'Expanded', 'Outperformed') tied cleanly to dollar metrics.",
    ],
  },
  "resume-ats-optimized": {
    heading: "Guaranteeing clean text parsing across Workday, Greenhouse, and Taleo",
    paragraphs: [
      "An ATS-optimized single-column layout strips away nested tables, icons inside section headings, and image-embedded skill bars that scramble legacy recruitment software—ensuring 100% of job titles, employment months, and domain keywords map into employer databases accurately.",
      "Match exact skill wording cleanly from the target role posting.",
    ],
  },
  "resume-software-engineer-v2": {
    heading: "Connecting distributed architecture decisions to latency and reliability wins",
    paragraphs: [
      "Senior engineering hiring panels look past raw language lists to evaluate system impact: API P95 latency reductions, cloud cost savings, automated test coverage gains, database query tuning, and cross-team RFC leadership.",
      "Group core languages cleanly separately from cloud infrastructure and observability stacks.",
    ],
  },
  "resume-graphic-designer-v2": {
    heading: "Balancing packaging, digital brand campaigns, and creative turnaround",
    paragraphs: [
      "Updated creative designer resumes showcase measurable marketing wins—higher CTR display ads, retail packaging shelf lifts, cohesive Figma design libraries—while preserving simple single-column text hierarchy that passes corporate HR screening software.",
      "Feature an easily clickable portfolio domain at top right.",
    ],
  },
  "resume-marketing-v2": {
    heading: "Highlighting full-funnel CAC/LTV wins across paid, email, and organic SEO",
    paragraphs: [
      "Modern growth marketers win VP Marketing interviews by connecting creative campaigns to revenue pipeline metrics: qualified MQL-to-SQL lifts, blended CAC efficiency drops, lifecycle retention email triggers, and organic non-branded search expansion.",
      "Name exact MarTech stack mastery (HubSpot, GA4, Marketo, Looker) clearly.",
    ],
  },
  "resume-sales-v2": {
    heading: "Separating President's Club awards, territory growth, and renewal NRR",
    paragraphs: [
      "Account executives and customer-growth reps spotlight repeatability fastest by displaying annual % quota consistency alongside President's Club honors, net dollar retention metrics, and strategic multi-year contract closes.",
      "Keep bullet structures tight (3–4 high-impact metrics per recent role).",
    ],
  },
  "resume-accountant-v2": {
    heading: "Detailing month-end close speed, GAAP compliance, and ERP migrations",
    paragraphs: [
      "Controllers and audit firms scan accountant resumes for CPA progress/licensure, days shaved off monthly GL close cycles, ASC 606 revenue recognition proficiency, external Big-4 audit readiness, and NetSuite/SAP/QuickBooks automation.",
      "Specify total asset or transaction volume reconciled cleanly.",
    ],
  },
  "resume-teacher-v2": {
    heading: "Showing student assessment growth, differentiated IEP inclusion, and EdTech",
    paragraphs: [
      "School principals look past general classroom supervision statements to inspect measurable standardized literacy/math gain averages, differentiated ELL/IEP curriculum accommodations, parent communication platforms, and extracurricular club leadership.",
      "Place state teaching credentials and subject endorsements clearly upfront.",
    ],
  },
  "resume-nurse-v2": {
    heading: "Formatting clinical unit rotations, nurse-to-patient ratios, and triage wins",
    paragraphs: [
      "Travel and permanent staff RN resumes pass automated healthcare screening cleanest when naming acute care facility bed capacity, nurse-to-patient staffing ratios handled, central-line/ventilator protocols, and Zero-Fall safety recognitions.",
      "Verify license state codes and ACLS renewals clearly.",
    ],
  },
  "resume-civil-engineer-v2": {
    heading: "Quantifying municipal infrastructure budgets, Civil 3D grading, and site permits",
    paragraphs: [
      "Heavy civil and municipal consulting teams evaluate engineering resumes by project construction value ($M), stormwater/hydrology permitting turnaround wins, DOT standard specification compliance, and EIT/PE licensure standing.",
      "Separate structural design calculations cleanly from construction resident observation.",
    ],
  },
  "resume-mechanical-engineer-v2": {
    heading: "Demonstrating SolidWorks assembly precision, FEA validation, and BOM savings",
    paragraphs: [
      "Manufacturing firms prioritize engineers who lower part production cost without sacrificing durability—showing BOM unit cost cuts, tolerance stack-up DFM optimization, ANSYS thermal modeling wins, and ISO 9001 prototyping cycles.",
      "Highlight hands-on CNC, injection molding, or sheet-metal tooling familiarity.",
    ],
  },
  "resume-hr-v2": {
    heading: "Highlighting employee retention lifts, HRIS rollouts, and compliance wins",
    paragraphs: [
      "CHROs and founders hire People-Ops professionals who prove measurable culture ROI: reduced 12-month voluntary attrition %, clean Workday/Rippling onboarding rollouts, multi-state wage/leave compliance audits, and manager calibration programs.",
      "Display SHRM-CP/SCP or PHR credentials visibly near your summary.",
    ],
  },
  "resume-customer-service-v2": {
    heading: "Spotlight CSAT scores, ticket resolution times, and NPS retention",
    paragraphs: [
      "Support directors scan representative resumes for concrete service efficiency: maintaining 95%+ CSAT across 60+ daily omnichannel tickets, slashing First Response Time metrics in Zendesk/Intercom, and de-escalating churn risks into loyal renewals.",
      "Include macro knowledge-base improvements authored proactively.",
    ],
  },
  "resume-student": {
    heading: "Putting relevant coursework, campus leadership, and projects above GPA",
    paragraphs: [
      "Undergraduate applicants stand out cleanly when framing rigorous semester capstone builds, lab assistantships, case competitions, and student org treasurer budgets with the exact same quantified metric style expected of full-time hires.",
      "Include target graduation month and summer internship availability neatly under Education.",
    ],
  },
  "resume-fresher-v2": {
    heading: "Translating academic builds, internships, and certifications into readiness",
    paragraphs: [
      "Recent graduates beat automated rejection filters by packing core technical stacks, final-year thesis prototypes, summer intern deliverables, and verified Coursera/AWS/Google credentials into crisp one-page structure with zero fluff.",
      "Keep high-school metrics off once university degrees near completion.",
    ],
  },
  "resume-mba": {
    heading: "Emphasizing strategic consulting case wins, summer internships, and ROI",
    paragraphs: [
      "MBA graduates transitioning into consulting, product management, or corporate strategy align best with traditional concise 1-page formats focusing sharply on pre-MBA career progression, summer associate impact metrics, and cross-functional club leadership.",
      "Highlight target functional domain cleanly in your headline summary.",
    ],
  },
  "resume-data-analyst-v2": {
    heading: "Connecting SQL/Python automation and BI dashboards directly to revenue",
    paragraphs: [
      "Analytics managers prefer analysts who explain business impact—for example automating manual weekly Excel reporting down to 5 minutes or identifying churn segments saving $400K ARR—rather than merely listing Tableau chart builds.",
      "Showcase SQL window functions, dbt modeling, and stakeholder experimentation cleanly.",
    ],
  },
  "resume-ui-ux-designer": {
    heading: "Highlighting checkout funnel lift, WCAG compliance, and Figma token scale",
    paragraphs: [
      "Product design leads read past visual mockup screenshots to measure problem-solving rigor: reducing onboarding drop-off through moderated user tests, shipping scalable WCAG AA Figma component tokens, and cutting engineering UI handoff rework.",
      "Include a live clickable case-study portfolio domain right in your contact line.",
    ],
  },
  "resume-project-manager-v2": {
    heading: "Tracking multi-workstream budget control, risk logs, and on-time launches",
    paragraphs: [
      "Enterprise PMOs value project leads who consistently bring cross-departmental builds home on time and within budget—highlighting total budget governed, vendor dependencies coordinated, Agile/Waterfall governance clarity, and PMP/PRINCE2 standing.",
      "Keep action bullets tightly focused on delivery velocity and risk avoidance.",
    ],
  },
  "resume-business-analyst-v2": {
    heading: "Bridging stakeholder BRD workshops, SQL checks, and clean UAT rollouts",
    paragraphs: [
      "Technical BAs command stronger packages by demonstrating end-to-end delivery control: translating messy finance or clinical workflows into clean BPMN process maps, JIRA acceptance criteria, SQL data validation checks, and smooth UAT sign-offs.",
      "Include IIBA CBAP or CCBA certifications visibly.",
    ],
  },
  "resume-professional-v2": {
    heading: "Refining mid-career resumes into focused two-page impact narratives",
    paragraphs: [
      "Experienced professionals with 8+ years of progression waste crucial above-the-fold real estate on early-career entry duties. Allocate 70% of resume space directly to the past 5–7 years of senior impact while summarizing earlier roles concisely.",
      "Lead every bullet with quantifiable ownership outcomes.",
    ],
  },
  "resume-federal": {
    heading: "Meeting USAJOBS GS-grade narrative depth, hours per week, and KSAs",
    paragraphs: [
      "Unlike 1-to-2 page private-sector resumes, US federal applications reviewed via USAJOBS require explicit weekly hours worked per job (e.g., 40 hrs/week), exact supervisor names/phones, GS-grade or salary equivalents, and full detailed Specialized Experience narratives aligning verbatim with vacancy announcements.",
      "Never trim federal resumes artificially down to one brief page at the cost of missing required KSA detail.",
    ],
  },
  "resume-entry-level": {
    heading: "Showcasing transferable reliability, technical certificates, and projects",
    paragraphs: [
      "Career starters convert entry-level interviews quickly when foregrounding quantifiable customer reliability from campus or retail jobs alongside verified role-specific tool certifications and portfolio exercises.",
      "Replace generic adjectives ('hardworking team player') cleanly with tangible task accomplishments.",
    ],
  },
  "resume-healthcare-ats": {
    heading: "Balancing clinical compliance credentials with clean hospital parser layout",
    paragraphs: [
      "Large hospital network ATS platforms (Workday, Taleo, iCIMS) parse specialized clinical terminology accurately only when NPI numbers, state nursing/allied licenses, Epic module certifications, and JCAHO quality wins sit inside simple standard text blocks.",
      "Avoid decorative graphics or two-column skill gauges that break healthcare screening engines.",
    ],
  },
  "resume-finance-ats": {
    heading: "Structuring institutional investment, audit, and regulatory metrics cleanly",
    paragraphs: [
      "Bulge-bracket banks, Big-4 firms, and Fortune 500 FP&A teams favor ultra-crisp linear ATS typography highlighting asset AUM/deal transaction volumes, SOX 404 internal controls, GAAP/IFRS reporting milestones, and CFA/CPA exam status clearly.",
      "Present dates and titles uniformly right-aligned across every experience block.",
    ],
  },
  "resume-marketing-ats": {
    heading: "Mapping growth experimentation, SEO lift, and CRM funnels for automated rankers",
    paragraphs: [
      "High-volume SaaS and consumer brand ATS rankers weight exact campaign platform keywords heavily alongside pipeline math—ensuring HubSpot, Salesforce, Paid Search, Meta Ads, Lifecycle Email, and SQL conversion metrics read cleanly in plain single-column bullets.",
      "Quantify budget managed cleanly beside ROAS/CAC results.",
    ],
  },
  "resume-ai-prompt-engineer": {
    heading: "Demonstrating structured eval benchmarks, RAG grounding, and latency cuts",
    paragraphs: [
      "Applied AI hiring teams filter out hobbyists immediately by examining systematic evaluation discipline: building golden 200+ sample test harnesses, driving hallucination rates down via retrieval chunking and JSON schema constraints, and optimizing token/cache latency costs cleanly in production.",
      "Link directly to public GitHub evaluations or benchmark notes.",
    ],
  },
  "resume-clinical-pharmacist": {
    heading: "Foregrounding PharmD PGY1/PGY2 residency, BCPS status, and stewardship",
    paragraphs: [
      "Hospital clinical coordinators verify PharmD residency training, Board Certified Pharmacotherapy Specialist (BCPS) credentials, antimicrobial stewardship rounds, vancomycin/warfarin kinetic dosing consults, and ADR safety interventions upfront.",
      "Include Epic Willow inpatient workflow familiarity cleanly.",
    ],
  },
  "resume-executive-chef": {
    heading: "Highlighting multi-outlet P&L leadership, culinary talent dev, and Zagat wins",
    paragraphs: [
      "Resort and multi-unit restaurant groups recruit Executive Chefs as culinary GMs—emphasizing multi-million food/beverage revenue accountability, supplier contract cost negotiations, executive sous-chef retention, health inspection 100s, and banquet/a-la-carte scale.",
      "Pair award recognitions cleanly with prime-cost % precision.",
    ],
  },
  "resume-civil-site-engineer": {
    heading: "Linking on-site rebar/concrete QA, RFI turnarounds, and contractor coordination",
    paragraphs: [
      "Heavy civil construction firms prioritize site engineers who keep multi-million pours moving without rework—spotlighting daily concrete slump/cylinder QA tests, subcontractor billing measurement books, AutoCAD Civil 3D as-built updates, and zero-LTI site safety supervision.",
      "Note major highway, bridge, metro, or commercial high-rise project footprints.",
    ],
  },
};
