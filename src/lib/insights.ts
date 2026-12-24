export type Block = { h?: string; p: string };
export type Insight = { slug: string; title: string; metaTitle: string; description: string; published: string; topic: string; blocks: Block[] };

/** Articles come from our own engineering work. No outside statistics without a source. */
export const insights: Insight[] = [
  {
    slug: "sampling-recovery-calls",
    title: "What you miss when you review a sample of recovery calls",
    metaTitle: "Recovery Call Monitoring: What Sampling Misses | Winfin",
    description: "Why random sampling is a weak way to find rare conduct problems in recovery calls, shown with simple arithmetic, and what a better review looks like.",
    published: "2026-12-24",
    topic: "Recovery",
    blocks: [
      { p: "Most recovery teams that review calls review a sample. It sounds reasonable. The trouble is that sampling is good at measuring common things and poor at finding rare ones, and serious misconduct is, with luck, rare." },
      { h: "The arithmetic", p: "Take an imaginary month of 10,000 calls, of which 20 contain a threat. Review 2% at random and you hear 200 calls. On average, 0.4 of the 20 will be among them. In about two months out of three, the sample contains none at all, and the report says everything is fine." },
      { h: "The report isn’t wrong, it’s answering another question", p: "A clean sample tells you that threats are not common. It doesn’t tell you there were none, and it can’t tell you which borrower was affected. When that borrower complains, the review offers no help in finding the call." },
      { h: "Looking everywhere, listening selectively", p: "The alternative is to read every call by machine and have people listen only where something was marked. This moves the effort. Reviewers stop hunting and start judging. It also creates a new duty, because the marking will sometimes be wrong in both directions." },
      { h: "Keep the sample", p: "So don’t retire random sampling. Use a small sample of unmarked calls to learn what the software misses, and count how many flags reviewers dismiss to learn how often it over-reacts. Those two numbers say more about a tool than any demonstration." },
      { p: "The figures above are an illustration, not customer data. Try them with your own volumes." },
    ],
  },
  {
    slug: "language-models-and-loan-figures",
    title: "Why we don’t let a language model calculate an EMI",
    metaTitle: "AI Voice Agents in Lending: Keep the Maths in Code | Winfin",
    description: "How Vaani separates wording from figures: calculators for EMI, rules for the call and a policy check on each sentence before a customer hears it.",
    published: "2026-12-24",
    topic: "Lending",
    blocks: [
      { p: "A language model can produce a loan instalment that looks right. In a loan call, looking right is the problem. The customer can’t tell a good figure from a confident guess, and nor can the person listening to the recording later." },
      { h: "Split the sentence", p: "When Vaani says “the EMI would be around 21,993 rupees a month”, three different parts of the system are at work. A calculator produced the number from the amount, rate and term. The product’s settings supplied the rate. Only the words around them could have come from a model, and by default even those are an approved template." },
      { h: "Check the output, not the intention", p: "Instructions to a model are requests, not guarantees. So each sentence is checked after it is written and before it is spoken. If it quotes a rate outside the product’s range, promises approval or asks for an OTP, it is blocked and replaced with safe wording. The block is recorded." },
      { h: "Say how sure you are", p: "Vaani stores where each fact came from: said by the customer, calculated, or preliminary. A loan officer reading the summary can see that the income figure is a claim and the EMI is a calculation. Without that label, everything on the screen looks equally true." },
      { h: "What this doesn’t solve", p: "Speech recognition can still mishear “fifteen” as “fifty”. A correct calculation on a wrong amount is still wrong. That is why corrections are kept with their history, why the figure is called indicative, and why a person makes the next call." },
    ],
  },
  {
    slug: "what-a-hash-chain-proves",
    title: "What a tamper-evident log proves, and what it doesn’t",
    metaTitle: "Audit Logs in Financial AI: What a Hash Chain Proves | Winfin",
    description: "A plain-language guide to hash-chained audit logs for risk and compliance teams: what they detect, where they fall short and what to ask a vendor.",
    published: "2026-12-24",
    topic: "Trust",
    blocks: [
      { p: "Vendors like the phrase “immutable audit trail”. It is worth knowing what sits behind it, because the useful version is more modest than the slogan." },
      { h: "How it works", p: "Each event in the log is run through a function that produces a short fingerprint. The next event includes that fingerprint before its own is calculated. Change one old event and every fingerprint after it stops matching. That is how Vaani’s call records are built, with the database also refusing edits and deletions." },
      { h: "What it proves", p: "If the chain verifies, the events haven’t been altered, removed or reordered since they were sealed, unless someone rebuilt the entire chain. That covers accidents, quiet edits and most ordinary tampering." },
      { h: "What it doesn’t", p: "It doesn’t prove that the events were true when written. It doesn’t show that something which should have been logged was. And a person with full control of the database and the code could, in principle, recalculate every fingerprint from the start." },
      { h: "Closing the gap", p: "The usual answer is to store the latest fingerprint somewhere the same administrator can’t reach, such as a separate account or a regular export to the customer. Vaani supports export today. Automatic external anchoring is not built." },
      { h: "Three questions to ask", p: "Who could rewrite the whole log? Where is the evidence that they didn’t? And can we verify it ourselves, without the vendor’s help? A good answer to the third matters most." },
    ],
  },
];
