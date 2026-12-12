// Original worked example. Figures and test thresholds are illustrative,
// not vendor prices, legal advice or a guarantee of model performance.
const paragraph = (text: string) => ({ type: "paragraph", content: [{ type: "text", text }] });
const section = (title: string, text: string) => [
  { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: title }] },
  paragraph(text),
];

export const aiConsultingSowTemplates = [{
  id: "ai-consulting-statement-of-work",
  slug: "ai-consulting-statement-of-work",
  title: "AI Consulting Statement of Work Template",
  description: "Scope an enterprise GenAI pilot with deliverables, a test dataset, measurable acceptance criteria, data access rules, a budget and handover responsibilities.",
  isPremium: false,
  categorySlug: "proposals",
  categoryName: "Proposals",
  content: {
    title: "AI Consulting Statement of Work",
    fields: ["companyName", "clientName", "projectName", "sowReference", "projectObjective", "projectScope", "scopeExclusions", "dataRequirements", "modelConfiguration", "evaluationPlan", "humanReview", "projectMilestones", "projectBudget", "clientResponsibilities", "changeControl", "handoverPlan", "acceptanceProcess"],
    layout: {
      header: "AI CONSULTING STATEMENT OF WORK",
      footer: "Illustrative project scope. Confirm commercial and legal terms in the parties' agreement before approval.",
    },
    styles: { primaryColor: "#2563eb", secondaryColor: "#1e3a8a", layoutVariant: 3, headingStyle: 0 },
    editorState: {
      type: "doc",
      content: [
        { type: "heading", attrs: { level: 1 }, content: [{ type: "text", text: "AI Consulting Statement of Work" }] },
        paragraph("{{projectName}} | Reference: {{sowReference}}"),
        paragraph("Prepared by {{companyName}} for {{clientName}}. Draft for project review; not an executed agreement."),
        ...section("1. Objective and baseline", "{{projectObjective}}"),
        ...section("2. Included work and deliverables", "{{projectScope}}"),
        ...section("3. Exclusions", "{{scopeExclusions}}"),
        ...section("4. Data access and handling", "{{dataRequirements}}"),
        ...section("5. Model and environment", "{{modelConfiguration}}"),
        ...section("6. Evaluation and acceptance targets", "{{evaluationPlan}}"),
        ...section("7. Human review and release limits", "{{humanReview}}"),
        ...section("8. Milestones", "{{projectMilestones}}"),
        ...section("9. Fees and operating costs", "{{projectBudget}}"),
        ...section("10. Client responsibilities", "{{clientResponsibilities}}"),
        ...section("11. Changes and failed evaluations", "{{changeControl}}"),
        ...section("12. Handover and support", "{{handoverPlan}}"),
        ...section("13. Acceptance and approval", "{{acceptanceProcess}}"),
        paragraph("Client project owner: __________________  Date: __________"),
        paragraph("Supplier project owner: ________________  Date: __________"),
      ],
    },
  },
}];

export const AI_CONSULTING_SOW_DEFAULTS: Record<string, string> = {
  companyName: "Northstar Automation Studio",
  clientName: "Cedar Support Operations",
  projectName: "Internal support knowledge assistant pilot",
  sowReference: "SOW-AI-001 / Draft v1 / 6-week pilot",
  projectObjective: "Test whether a read-only assistant can help 10 support agents find approved answers faster. Measure current lookup time on 50 representative tickets in week 1; agree the improvement target after recording this baseline.",
  projectScope: "Connect one approved knowledge repository, build a retrieval-based answer preview with source links, and provide a versioned evaluation set, results report and operator runbook. Deliver to staging for 10 named pilot users. Each output remains a draft for an agent to review.",
  scopeExclusions: "No autonomous customer messages, refunds, account changes, production rollout, model training, new document authoring or integration with additional repositories. Multilingual evaluation and ongoing support are separate scopes.",
  dataRequirements: "Client supplies an approved, redacted source snapshot and access permissions by week 1. Preserve document-level permissions in retrieval. Record permitted providers, hosting region, retention and training-use settings before upload. Limit pilot logs to necessary fields and delete test copies within 30 days of handover, subject to the agreed retention policy.",
  modelConfiguration: "Record provider, model/version, prompt version, retrieval settings and deployment region in an appendix approved before testing. Use the client's sandbox and separate production credentials. Re-evaluate any model or prompt change against the agreed test set before release.",
  evaluationPlan: "Illustrative targets to negotiate: on 200 held-out, client-approved answerable questions, at least 190 answers must be supported by the cited source under a written reviewer rubric. Test 40 separate unanswerable/adversarial cases for refusal and data leakage; any confirmed access-control failure blocks release. Measure p95 response time at or below 4 seconds under the agreed 10-session workload. Record failures and reviewer disagreements; these targets are not promised results.",
  humanReview: "Agents verify citations and edit answers before use. Uncertain or unsupported answers must refer the question to a person. The client release owner approves access and rollout; the pilot cannot send external messages or execute business actions.",
  projectMilestones: "Weeks 1-2: scope, data inventory and evaluation rubric approved. Weeks 3-4: staging assistant and test report delivered. Weeks 5-6: client review, one agreed remediation cycle, final results and handover. Access or review delays require a revised schedule agreed by both project owners.",
  projectBudget: "Illustrative fixed fees: discovery $3,000 + prototype $6,000 + evaluation/handover $3,000 = $12,000. Invoice on written milestone acceptance; payment due in 14 days. Taxes are excluded. Client pays provider usage directly, with a $300 pilot usage cap and written approval required before increasing it. These are sample figures, not a market-rate estimate.",
  clientResponsibilities: "Name a project owner and two domain reviewers; provide authorized source data and sandbox access; approve the evaluation rubric; complete milestone reviews within five business days. The supplier reports delivery progress and blockers weekly.",
  changeControl: "Record requested changes, cost, schedule and evaluation impact before work starts. Both owners approve changes in writing. If the pilot misses targets after the agreed remediation cycle, document the result and choose a revised scope or a stop decision; production release is not automatic.",
  handoverPlan: "Deliver project code, prompts, configuration, dataset references, test results and the runbook. Identify pre-existing components and third-party licenses separately, with ownership/use rights agreed in the services agreement. Provide a five-business-day handover Q&A window; agree any ongoing monitoring or support separately. Revoke temporary supplier access after handover.",
  acceptanceProcess: "The named client owner reviews each delivery against its checklist within five business days and records acceptance or specific deficiencies. Silence is not acceptance. Link this scope to the applicable services agreement; confirm confidentiality, ownership, liability, payment and termination terms with the parties' advisers before signing.",
};
