import type { ProductId } from "./products";

export type Industry = {
  slug: string;
  name: string;
  title: string;
  metaTitle: string;
  description: string;
  outcome: string;
  lede: string;
  problems: [title: string, body: string][];
  uses: { product: Exclude<ProductId, "oppuna">; body: string }[];
  workflow: { title: string; steps: string[] };
  integration: string;
  evaluate: string[];
  pilot: string;
};

export const industries: Industry[] = [
  {
    slug: "banks",
    name: "Banks",
    title: "Oversight that reaches every partner and every call.",
    metaTitle: "AI Banking Software for Recovery Oversight and Lending | Winfin",
    description: "AI banking software from Winfin for recovery-call oversight, multilingual loan conversations and controlled operations. Designed to sit beside core systems.",
    outcome: "Oversee partner agencies from evidence, not samples.",
    lede: "Banks answer for conduct they often can’t see directly. We design for that: evidence first, a person deciding, and no replacement of your core systems.",
    problems: [
      ["Conduct is spread across agencies", "Recordings sit in each partner’s system, so a complaint begins with a search for the right file."],
      ["Sampling leaves gaps", "Quality teams can listen to a small share of calls. What happens on the rest is rarely known."],
      ["New tools meet long reviews", "Anything that touches customer data has to pass security, risk and procurement checks."],
    ],
    uses: [
      { product: "saakshi", body: "Review partner-agency recordings against your own conduct policy, and investigate complaints by loan reference." },
      { product: "vaani", body: "Hold consent-checked loan conversations in five languages, with a record of every step." },
      { product: "nexus", body: "Coordinate vendor due diligence, service levels and exceptions alongside your existing systems." },
    ],
    workflow: { title: "A borrower complaint, investigated", steps: ["Complaint arrives with a loan reference", "Saakshi finds the recorded calls on that loan", "A reviewer checks the marked passage and audio", "The decision joins the complaint file", "The agency receives the finding and evidence"] },
    integration: "A first pilot can run on exported recordings, with no connection to core banking. Later connections would use APIs or secure file transfer, agreed with your technology and security teams.",
    evaluate: ["Time from complaint to the right recording", "Share of flags that reviewers confirm", "Consistency between two reviewers on the same call", "Transcript quality in your main languages"],
    pilot: "One portfolio or partner agency, a fixed sample of recordings, and your own reviewers.",
  },
  {
    slug: "nbfcs",
    name: "NBFCs",
    title: "Grow lending without losing sight of conduct.",
    metaTitle: "NBFC Software Solutions for Lending and Recovery | Winfin",
    description: "NBFC software solutions for loan conversations, recovery-call monitoring and operations. Start with one workflow and keep your current loan systems.",
    outcome: "Add volume while keeping calls and costs under control.",
    lede: "Fast-growing lenders feel the strain at both ends: reaching customers in their language, and recovering dues the right way.",
    problems: [
      ["Customers prefer their own language", "Sales teams rarely cover every language at every hour, so good enquiries go cold."],
      ["Follow-up depends on individuals", "Leads, callbacks and promises live in personal lists and spreadsheets."],
      ["Recovery review comes last", "Teams are busy collecting, and conduct is checked after a complaint."],
    ],
    uses: [
      { product: "vaani", body: "Explain products, collect the basics and book a callback in Hindi, Kannada, Gujarati, Marathi or English." },
      { product: "saakshi", body: "Review in-house and agency recovery calls through one process." },
      { product: "nexus", body: "Bring leads, field verification, vendors and branch targets into one operating view." },
    ],
    workflow: { title: "An enquiry, handed over properly", steps: ["Consent, opt-out and calling hours are checked", "Vaani says it is an AI and asks about the loan", "Calculators work out an indicative EMI", "The customer chooses a callback time", "A loan specialist calls with the details in hand"] },
    integration: "Start with a contact list that carries consent evidence, and exported call outcomes. Links to your CRM and loan system are planned, and would be scoped with you.",
    evaluate: ["Calls that end in a booked callback", "Accuracy of the details collected", "How often customers ask for a person", "Opt-outs handled on the first request"],
    pilot: "One loan product, one or two languages, and test numbers you approve before any customer is called.",
  },
  {
    slug: "credit-cooperatives",
    name: "Credit cooperatives",
    title: "Modern operations, sized for a society.",
    metaTitle: "Software for Credit Cooperatives and Societies | Winfin",
    description: "Planned operations software for credit cooperatives: member requests, committee tasks, vendors and reporting, introduced one workflow at a time.",
    outcome: "Give committees and staff one place for work and records.",
    lede: "Cooperatives run on member trust and small teams. Software should reduce paperwork without asking you to replace the ledger.",
    problems: [
      ["Records in many places", "Member requests, approvals and vendor papers move between registers, files and messages."],
      ["Committee decisions are hard to trace", "Months later, it takes effort to show what was approved, by whom and why."],
      ["Enterprise systems don’t fit", "Large platforms assume budgets and teams that a society doesn’t have."],
    ],
    uses: [
      { product: "nexus", body: "Member registration, committee tasks, vendors and reports, chosen one at a time." },
      { product: "vaani", body: "Loan explanations for members in their own language, with staff making every decision." },
      { product: "saakshi", body: "Review of recovery calls, if your society or its agency records them." },
    ],
    workflow: { title: "A member loan request, tracked", steps: ["Staff register the request and documents", "Missing papers are listed for the member", "The request goes to the right committee", "The decision and reason are recorded", "Staff see the next step and its deadline"] },
    integration: "Nexus is designed to work with exports from your current accounting software. Ledger functions are outside the first scope, and would need separate validation.",
    evaluate: ["Time from request to committee decision", "Requests returned for missing documents", "Ease of finding a past decision", "Staff time spent on reports"],
    pilot: "Nexus is at the design stage. A few societies can help define the first workflow before it is built.",
  },
  {
    slug: "collection-agencies",
    name: "Collection agencies",
    title: "Know what your agents say before your client asks.",
    metaTitle: "Recovery Call Monitoring for Collection Agencies | Winfin",
    description: "Collection intelligence software for agencies: recovery call monitoring, evidence for client queries and coaching built on real passages.",
    outcome: "Answer client questions with the recording in hand.",
    lede: "Your clients judge you on results and conduct. Saakshi is being developed so you can check your own calls, coach from real examples and respond with evidence.",
    problems: [
      ["Listening doesn’t scale", "A quality lead can play only so many recordings in a day."],
      ["Client queries interrupt the day", "Each one starts a hunt through dialler exports."],
      ["Coaching relies on memory", "Without the exact passage, feedback becomes a matter of opinion."],
    ],
    uses: [
      { product: "saakshi", body: "Search calls, go straight to the marked passages, and record a decision your client can follow." },
      { product: "nexus", body: "Agency contracts, service levels and reporting, planned for later." },
    ],
    workflow: { title: "A week of quality review", steps: ["Upload the week’s recordings", "Saakshi transcribes them and marks passages to check", "The quality lead confirms or dismisses each flag", "Team leads coach from confirmed examples", "Reviewed findings are exported for the client"] },
    integration: "The proposed pilot uses bulk upload from your dialler’s export. Automatic import is planned, and depends on the calling system you use.",
    evaluate: ["Calls reviewed per quality lead", "Share of flags confirmed after listening", "Time to answer a client query", "Usefulness of examples in coaching"],
    pilot: "One team or client portfolio, Hindi and English calls, plus one regional language you choose.",
  },
  {
    slug: "technology-partners",
    name: "Financial technology partners",
    title: "Bring evidence and voice into the tools lenders already use.",
    metaTitle: "Partner Integrations for Lending Technology | Winfin",
    description: "For dialler, telephony, loan-system and collections software providers exploring integrations with Saakshi, Vaani or Winfin Nexus.",
    outcome: "Offer review and voice capabilities to your customers.",
    lede: "If you provide telephony, a dialler, a loan system or collections software, your customers’ data already flows through you. We’d like to design the connection together.",
    problems: [
      ["Recordings stay where they are made", "Customers export files by hand to review them elsewhere."],
      ["AI add-ons lack controls", "Financial customers ask for audit records and human review, which take time to build."],
      ["Every integration is a one-off", "Without agreed events and identifiers, each project starts again."],
    ],
    uses: [
      { product: "saakshi", body: "Import recordings and metadata, and return reviewed findings to your interface." },
      { product: "vaani", body: "Add provider adapters for speech, telephony or language models." },
      { product: "nexus", body: "Help shape the connector approach for loan and accounting systems." },
    ],
    workflow: { title: "From recording to finding, across two systems", steps: ["Your platform publishes a completed recording", "Saakshi imports it with the loan reference", "A reviewer decides on the marked passages", "The finding returns to the same account", "Both systems keep the shared reference"] },
    integration: "No partner integration is live today. Vaani already has adapter interfaces for speech, language-model and telephony providers. Saakshi’s import interface is planned.",
    evaluate: ["Completeness of recording metadata", "Reliability of matching calls to accounts", "Effort to connect a second customer", "Security review findings"],
    pilot: "A shared technical scoping session, then a test connection using synthetic data only.",
  },
];
