import type { CapabilityStatus } from "./status";

/**
 * Content for the Ojji page. Statuses follow IMPLEMENTATION_STATUS.md and
 * docs/SELF_HOSTED_VOICE_ROADMAP.md in the Ojji repository (checked 25 December
 * 2026). Don't raise a status without evidence there.
 */

/* ------------------------------------------------ understanding */

/** Square brackets in `say` mark the words that carry the meaning. */
export type Heard = { say: string; en?: string; understood: [label: string, value: string][]; why: string };

/**
 * The `understood` values were produced by Ojji's own engine (`understand()` in
 * packages/conversation-engine) from these sentences as text, on 25 December
 * 2026. Re-run it before changing a sentence. "Evening" is stored as 6 pm.
 */
export const heard: Record<"kn" | "hi" | "en", Heard[]> = {
  kn: [
    { say: "[ಒಂದೂವರೆ ಲಕ್ಷ] ಬೇಕಿತ್ತು, ಮಗಳ [ಮದುವೆ] ಇದೆ", en: "I need one and a half lakh, it’s my daughter’s wedding", understood: [["Loan amount", "₹1,50,000"], ["Purpose", "Wedding"]], why: "“ಒಂದೂವರೆ” is one and a half." },
    { say: "ಐದು ಲಕ್ಷ [ಅಲ್ಲ], [ಹದಿನೈದು ಲಕ್ಷ] ಬೇಕಿತ್ತು", en: "Not five lakh, I need fifteen lakh", understood: [["Loan amount", "₹15,00,000"], ["Noted as", "A correction"]], why: "The customer changed the figure mid-sentence. The second one counts." },
    { say: "[ಈಗ ಆಗಲ್ಲ], [ನಾಳೆ ಸಂಜೆ] call ಮಾಡಿ", en: "Not possible now, call tomorrow evening", understood: [["Right now", "Busy"], ["Call back", "Tomorrow evening"]], why: "Not a refusal. The customer wants a better time." },
    { say: "[ಬಡ್ಡಿ ಜಾಸ್ತಿ ಆಯ್ತು], ಬೇರೆ ಬ್ಯಾಂಕ್ [10.5%] ಕೊಡ್ತಾ ಇದೆ", en: "The interest is too much, another bank is giving 10.5%", understood: [["Concern", "Rate is too high"], ["Other bank’s rate", "10.5%"]], why: "One sentence, two facts: an objection and a competing offer." },
  ],
  hi: [
    { say: "[डेढ़ लाख] चाहिए था, बेटी की [शादी] है", en: "I need one and a half lakh, it’s my daughter’s wedding", understood: [["Loan amount", "₹1,50,000"], ["Purpose", "Wedding"]], why: "“डेढ़” is one and a half, in a single word." },
    { say: "ढाई लाख... [नहीं नहीं], [साढ़े तीन लाख] चाहिए", en: "Two and a half lakh... no no, I need three and a half lakh", understood: [["Loan amount", "₹3,50,000"], ["Noted as", "A correction"]], why: "The customer changed the figure mid-sentence. The second one counts." },
    { say: "[अभी नहीं], [कल शाम] को फोन करना", en: "Not now, call me tomorrow evening", understood: [["Right now", "Busy"], ["Call back", "Tomorrow evening"]], why: "Not a refusal. The customer wants a better time." },
    { say: "[rate ज़्यादा है], दूसरा बैंक [10.5%] दे रहा है", en: "The rate is high, another bank is giving 10.5%", understood: [["Concern", "Rate is too high"], ["Other bank’s rate", "10.5%"]], why: "One sentence, two facts: an objection and a competing offer." },
  ],
  en: [
    { say: "I want [one and a half lakh], it’s for my daughter’s [wedding]", understood: [["Loan amount", "₹1,50,000"], ["Purpose", "Wedding"]], why: "Indian English counts in lakh and crore." },
    { say: "Five lakh, [no no], actually [fifteen lakh]", understood: [["Loan amount", "₹15,00,000"], ["Noted as", "A correction"]], why: "The customer changed the figure mid-sentence. The second one counts." },
    { say: "Not now yaar, [I’m driving]. Call me [tomorrow evening]", understood: [["Right now", "Busy"], ["Call back", "Tomorrow evening"]], why: "Not a refusal. The customer wants a better time." },
    { say: "Your [rate is too high], other bank is offering me [10.5%]", understood: [["Concern", "Rate is too high"], ["Other bank’s rate", "10.5%"]], why: "One sentence, two facts: an objection and a competing offer." },
  ],
};

/* ------------------------------------------------ conversational style */

export type StylePair = { conventional: string; ojji: string };
export type StyleExample = { code: "kn" | "hi" | "en"; name: string; native: string; pairs: StylePair[] };

export const styleExamples: StyleExample[] = [
  {
    code: "kn",
    name: "Kannada",
    native: "ಕನ್ನಡ",
    pairs: [
      { conventional: "ಕ್ಷಮಿಸಿ ಸರ್, ನಿಮ್ಮ payment status ಮತ್ತೊಮ್ಮೆ ಪರಿಶೀಲಿಸುತ್ತೇನೆ.", ojji: "ಒಂದು ನಿಮಿಷ ಸರ್, ಇನ್ನೊಂದು ಸಲ check ಮಾಡ್ತೀನಿ." },
      { conventional: "ನೀವು ಯಾವಾಗ ಪಾವತಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತದೆ?", ojji: "ಸರ್, ಯಾವಾಗ payment ಮಾಡೋಕೆ ಆಗುತ್ತೆ?" },
    ],
  },
  {
    code: "hi",
    name: "Hindi",
    native: "हिन्दी",
    pairs: [
      { conventional: "क्षमा कीजिए, मैं आपकी भुगतान स्थिति की पुनः जाँच करता हूँ।", ojji: "सॉरी सर, एक मिनट, payment status फिर से check करता हूँ।" },
      { conventional: "क्या आपने भुगतान कर दिया है?", ojji: "सर, payment हो गया आपका?" },
    ],
  },
  {
    code: "en",
    name: "English",
    native: "English",
    pairs: [
      { conventional: "Apologies for the inconvenience. Please allow me to verify your payment status.", ojji: "Sorry about that, sir. Give me a moment, I’ll check your payment." },
    ],
  },
];

/* ------------------------------------------------ core technology */

export type SpecimenId = "colloquial" | "switching" | "accent" | "context" | "tone" | "prosody" | "turns" | "stack" | "retention";
export type TechCapability = { id: SpecimenId; title: string; body: string; today: string; status: CapabilityStatus };
export type TechGroup = { title: string; body: string; items: TechCapability[] };

export const techGroups: TechGroup[] = [
  {
    title: "Understands how people talk",
    body: "Indian language speech recognition has to cope with mixed languages, regional words and loan terms, often in one sentence.",
    items: [
      { id: "colloquial", title: "Native conversational intelligence", body: "Colloquial language, regional vocabulary and everyday expressions, not textbook phrasing.", today: "Everyday mixed-language wording runs in simulation. Regional vocabulary is still to come.", status: "partial" },
      { id: "switching", title: "Multilingual code-switching", body: "Moves between Kannada, Hindi and English within one conversation, as customers do.", today: "Runs in simulation, along with Gujarati and Marathi.", status: "built" },
      { id: "context", title: "Contextual intelligence", body: "Follows banking terms, what was said earlier and what the customer is trying to do.", today: "Works for loan enquiries in simulation, including corrections and lakh and crore amounts.", status: "built" },
      { id: "accent", title: "Regional accent adaptation", body: "Support for the range of accents and speaking patterns within each language.", today: "Not built. It depends on our own speech models.", status: "planned" },
    ],
  },
  {
    title: "Responds like a good listener",
    body: "Timing and tone carry as much meaning as words. This is where most voice systems sound mechanical.",
    items: [
      { id: "turns", title: "Real-time conversation engine", body: "Streams speech, stops when interrupted, takes turns and keeps context.", today: "Built and tested with simulated speech. Not yet tested on live calls.", status: "unverified" },
      { id: "tone", title: "Acoustic tone recognition", body: "Picks up vocal cues that may point to frustration, confusion, hesitation or satisfaction.", today: "Not built. It would guide how Ojji responds, never a decision about a customer.", status: "planned" },
      { id: "prosody", title: "Expressive speech synthesis", body: "Natural rhythm, pronunciation, pitch, pauses, emphasis and intonation.", today: "Our own voice models are not built. The current engine connects to an external voice service.", status: "planned" },
    ],
  },
  {
    title: "Stays under your control",
    body: "Self-hosted voice AI matters most to the institutions that can’t send customer audio elsewhere.",
    items: [
      { id: "stack", title: "Independent AI infrastructure", body: "Self-hosted speech models, designed to reduce dependence on third-party APIs.", today: "The interfaces are in place. The models are not, so speech services are external today.", status: "planned" },
      { id: "retention", title: "Enterprise privacy", body: "Controlled infrastructure, secure processing and configurable data retention.", today: "Redaction, encrypted phone numbers and audit records are built. Configurable retention is planned.", status: "partial" },
    ],
  },
];

/* ------------------------------------------------ service conversation */

export type BehaviourId = "interruption" | "switching" | "context" | "empathy" | "payment" | "handover";
export type Behaviour = { id: BehaviourId; title: string; body: string; turns: number[]; today: string; status: CapabilityStatus };
export type ServiceTurn = { who: "ojji" | "customer"; text: string; en: string; cut?: boolean };

/** `turns` are positions in each conversation below. Both follow the same steps. */
export const behaviours: Behaviour[] = [
  { id: "interruption", title: "Customer interrupts", body: "Ojji stops mid-sentence and listens. It answers the interruption, not its own script.", turns: [2, 3, 4], today: "Tested with simulated speech", status: "unverified" },
  { id: "switching", title: "Languages mix", body: "Words like “payment”, “reminder” and “late fee” stay in English, because that is how both people say them.", turns: [1, 4, 7], today: "Runs in simulation", status: "built" },
  { id: "empathy", title: "Frustration is heard", body: "A short apology for the actual problem, then the one question that is still needed. No long script.", turns: [3, 4], today: "Tone recognition is not built", status: "planned" },
  { id: "payment", title: "Payment is checked", body: "The answer comes from the lender’s records. Ojji says what it can see and what is still missing.", turns: [5, 6], today: "Needs a loan-system link", status: "planned" },
  { id: "context", title: "Context is kept", body: "The customer said “UPI” and “yesterday” once. Ojji uses both later and never asks again.", turns: [1, 6, 10], today: "Built for loan enquiries", status: "partial" },
  { id: "handover", title: "A person takes over", body: "Ojji won’t guess about a late fee. It offers a person and passes the details on.", turns: [8, 9, 10], today: "Priority callback is built. Live transfer is planned", status: "partial" },
];

export type ServiceConversation = { code: "hi" | "kn"; name: string; native: string; turns: ServiceTurn[] };

/** Written by hand to show intended behaviour. Not engine output. Needs native-speaker review. */
export const serviceConversations: ServiceConversation[] = [
  {
    code: "kn",
    name: "Kannada and English",
    native: "ಕನ್ನಡ",
    turns: [
      { who: "ojji", text: "ನಮಸ್ಕಾರ, ನಾನು ಒಜ್ಜಿ, Sahyadri Demo Finance ನ AI voice assistant. ಹೇಳಿ, ಏನು help ಬೇಕಿತ್ತು?", en: "Hello, I’m Ojji, the AI voice assistant at Sahyadri Demo Finance. How can I help?" },
      { who: "customer", text: "ನಿನ್ನೇನೇ EMI ಕಟ್ಟಿದ್ದೀನಿ, UPI ಅಲ್ಲಿ. ಆದ್ರೂ reminder ಬರ್ತಾ ಇದೆ.", en: "I paid my EMI yesterday, by UPI. I’m still getting reminders." },
      { who: "ojji", text: "ಸರಿ, ಈಗ್ಲೇ ನೋಡ್ತೀನಿ. ನಿಮ್ಮ registered number ಅಲ್ಲಿ ಇರೋ", en: "Right, I’ll look now. On your registered number, the", cut: true },
      { who: "customer", text: "ಅಯ್ಯೋ, ಎರಡು ಸಲ ಹೇಳಿದ್ದೀನಿ! ಪ್ರತಿ ಸಲ ಅದೇ question ಕೇಳ್ತೀರ.", en: "I’ve already told you people twice! You ask the same question every time." },
      { who: "ojji", text: "ಸಾರಿ ಸರ್, ಎಲ್ಲಾ ಮತ್ತೆ ಹೇಳೋದು ಬೇಡ. Loan number ನ last four digits ಮಾತ್ರ ಹೇಳಿ.", en: "Sorry, sir. You don’t need to repeat it all. Just the last four digits of your loan number." },
      { who: "customer", text: "4721.", en: "4721." },
      { who: "ojji", text: "Thank you ಸರ್. ನಿನ್ನೆ ₹8,450 UPI payment ಆಗಿರೋದು ಕಾಣಿಸ್ತಾ ಇದೆ. ಆದ್ರೆ loan account ಅಲ್ಲಿ ಇನ್ನೂ update ಆಗಿಲ್ಲ.", en: "Thank you, sir. I can see yesterday’s UPI payment of ₹8,450. It hasn’t been updated in the loan account yet." },
      { who: "customer", text: "ಹಾಗಾದ್ರೆ late fee ಹಾಕ್ತೀರಾ?", en: "So will you charge a late fee?" },
      { who: "ojji", text: "ಅದನ್ನ servicing team ಅವರೇ confirm ಮಾಡ್ಬೇಕು ಸರ್, ಅಂದಾಜಲ್ಲಿ ಹೇಳೋದು ಸರಿ ಅಲ್ಲ. ಅವರ ಹತ್ರ ಮಾತಾಡ್ತೀರಾ?", en: "The servicing team has to confirm that, sir. It wouldn’t be right to guess. Would you like to speak to them?" },
      { who: "customer", text: "ಹೌದು, ಇವತ್ತೇ call ಮಾಡ್ಸಿ.", en: "Yes, have them call me today." },
      { who: "ojji", text: "ಆಯ್ತು ಸರ್, priority callback ಹಾಕಿದ್ದೀನಿ. UPI payment details ಅವರ ಹತ್ರ ಇರುತ್ತೆ, ನೀವು ಮತ್ತೆ ಹೇಳೋದು ಬೇಡ.", en: "Done, sir. I’ve requested a priority callback. They’ll have the UPI payment details, so you won’t need to repeat them." },
    ],
  },
  {
    code: "hi",
    name: "Hindi and English",
    native: "हिन्दी",
    turns: [
      { who: "ojji", text: "नमस्ते, मैं ओज्जी हूँ, Sahyadri Demo Finance की AI voice assistant। बताइए, क्या help चाहिए?", en: "Hello, I’m Ojji, the AI voice assistant at Sahyadri Demo Finance. How can I help?" },
      { who: "customer", text: "मेरी EMI कल ही pay हो गई थी, UPI से। फिर भी reminder आ रहा है।", en: "I paid my EMI yesterday, by UPI. I’m still getting reminders." },
      { who: "ojji", text: "अच्छा, अभी देख लेते हैं। आपके registered number पर जो", en: "Right, let’s look now. On your registered number, the", cut: true },
      { who: "customer", text: "अरे, दो बार बता चुका हूँ! हर बार वही सवाल पूछते हैं।", en: "I’ve already told you people twice! You ask the same question every time." },
      { who: "ojji", text: "सॉरी सर, सब कुछ दोबारा बताने की ज़रूरत नहीं है। बस loan number के last four digits बता दीजिए।", en: "Sorry, sir. You don’t need to repeat it all. Just the last four digits of your loan number." },
      { who: "customer", text: "4721.", en: "4721." },
      { who: "ojji", text: "Thank you सर। कल की ₹8,450 की UPI payment दिख रही है, लेकिन loan account में अभी update नहीं हुई है।", en: "Thank you, sir. I can see yesterday’s UPI payment of ₹8,450. It hasn’t been updated in the loan account yet." },
      { who: "customer", text: "तो क्या late fee लगेगी?", en: "So will there be a late fee?" },
      { who: "ojji", text: "ये servicing team ही confirm कर सकती है सर, अंदाज़े से बताना ठीक नहीं होगा। उनसे बात करना चाहेंगे?", en: "Only the servicing team can confirm that, sir. It wouldn’t be right to guess. Would you like to speak to them?" },
      { who: "customer", text: "हाँ, आज ही call करवा दीजिए।", en: "Yes, have them call me today." },
      { who: "ojji", text: "ठीक है सर, priority callback लग गया है। UPI payment की details उनके पास होंगी, आपको फिर से नहीं बताना पड़ेगा।", en: "Done, sir. A priority callback is booked. They’ll have the UPI payment details, so you won’t need to repeat them." },
    ],
  },
];

/* ------------------------------------------------ direction and uses */

export const engineeringDirection: { term: string; detail: string }[] = [
  { term: "Custom and fine-tuned models", detail: "Neural speech models trained for Indian languages and financial conversations." },
  { term: "Licensed speech data", detail: "Multilingual datasets we have the right to train on." },
  { term: "Cloud GPU training", detail: "Training capacity rented when it is needed, kept apart from the systems that handle calls." },
  { term: "Smaller, faster models", detail: "Quantisation and optimisation, so replies don’t wait on large hardware." },
  { term: "ARM-compatible inference", detail: "A wider choice of servers to run on, in the cloud or in your own data centre." },
  { term: "Modular, API-driven integration", detail: "Speech, conversation and banking tools that connect through defined interfaces." },
  { term: "Self-hosted deployment", detail: "An option to keep audio, transcripts and models inside your environment." },
];

export const useCases: { term: string; detail: string }[] = [
  { term: "Banking customer support", detail: "Answers to routine questions about accounts, cards and services, in the customer’s language." },
  { term: "Loan servicing", detail: "EMI dates, payment status and statement requests, checked against your loan system." },
  { term: "Responsible payment reminders", detail: "Polite reminders within consent, calling-hour and contact limits. Hardship goes to a person." },
  { term: "Customer onboarding", detail: "Explains the product, the documents needed and the next step." },
  { term: "Inbound and outbound assistance", detail: "One multilingual assistant for calls you receive and calls you make." },
  { term: "Complaint management", detail: "Records the complaint in the customer’s own words and routes it to the right team." },
  { term: "Support for your agents", detail: "Hands over with a summary, so the customer doesn’t have to start again." },
];
