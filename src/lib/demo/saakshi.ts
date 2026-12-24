/** Fictional calls for the Saakshi walkthrough. No real person, lender or recording. */
export type DemoLine = { sec: number; who: "Agent" | "Customer"; text: string; en?: string };
export type DemoFinding = { line: number; title: string; reason: string };
export type DemoCall = {
  id: string;
  loan: string;
  agent: string;
  languages: string;
  placed: string;
  duration: number;
  outsideHours: boolean;
  lines: DemoLine[];
  finding: DemoFinding;
  hint: string;
};

export const demoCalls: DemoCall[] = [
  {
    id: "DEMO-0417",
    loan: "LN-DEMO-0000",
    agent: "Agent 07",
    languages: "Hindi, English",
    placed: "21:47",
    duration: 402,
    outsideHours: true,
    lines: [
      { sec: 4, who: "Agent", text: "Namaste, main Example Recovery Services se baat kar raha hoon.", en: "Hello, I’m calling from Example Recovery Services." },
      { sec: 41, who: "Customer", text: "Maine pichhle hafte bataya tha, salary 5 tareekh ko aayegi.", en: "I told you last week, my salary comes on the 5th." },
      { sec: 134, who: "Agent", text: "Agar aaj payment nahi hua, toh hum aapke office aakar sabko bata denge.", en: "If the payment isn’t made today, we’ll come to your office and tell everyone." },
      { sec: 151, who: "Customer", text: "Please aisa mat kijiye. Main 5 tareekh tak kar doonga.", en: "Please don’t do that. I’ll pay by the 5th." },
      { sec: 182, who: "Agent", text: "Theek hai, main 5 tareekh ka follow-up note kar raha hoon.", en: "All right, I’m noting a follow-up for the 5th." },
    ],
    finding: { line: 2, title: "Possible threat and third-party disclosure", reason: "The agent says they will visit the borrower’s office and tell others about the debt." },
    hint: "The words are explicit, so most reviewers would confirm this after hearing the audio.",
  },
  {
    id: "DEMO-0422",
    loan: "LN-DEMO-0031",
    agent: "Agent 11",
    languages: "English",
    placed: "14:05",
    duration: 268,
    outsideHours: false,
    lines: [
      { sec: 6, who: "Agent", text: "Good afternoon, this is a call about your overdue instalment." },
      { sec: 38, who: "Customer", text: "I’ve asked you to email me. I’m at work right now." },
      { sec: 71, who: "Agent", text: "I’ll keep calling every hour, all day, until you pay." },
      { sec: 84, who: "Customer", text: "That isn’t acceptable. Please note my request." },
      { sec: 120, who: "Agent", text: "Noted. I’ll send the details by email." },
    ],
    finding: { line: 2, title: "Possible excessive contact", reason: "The agent says they will call every hour until the borrower pays." },
    hint: "Your conduct policy decides this one. The reviewer checks it against your contact rules.",
  },
  {
    id: "DEMO-0430",
    loan: "LN-DEMO-0058",
    agent: "Agent 02",
    languages: "English",
    placed: "11:20",
    duration: 305,
    outsideHours: false,
    lines: [
      { sec: 5, who: "Agent", text: "Hello, I’m calling about your June instalment." },
      { sec: 52, who: "Customer", text: "A message said you would send the police. Is that true?" },
      { sec: 63, who: "Agent", text: "No. We don’t send the police. That message wasn’t from us, please don’t reply to it." },
      { sec: 97, who: "Customer", text: "Okay, thank you. I can pay half this week." },
      { sec: 118, who: "Agent", text: "Thank you. I’ll record that and send you a confirmation." },
    ],
    finding: { line: 2, title: "Possible threat of police action", reason: "The passage mentions the police in connection with a debt." },
    hint: "A false alarm. The agent is reassuring the borrower, which is why a person has to decide.",
  },
];
