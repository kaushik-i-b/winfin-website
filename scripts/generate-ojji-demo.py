"""Runs everyday customer sentences through Ojji's real conversation engine and
writes the dialogue shown on the website, including what the engine took from
each sentence. No figure or Ojji line is written by hand.

Run from a checkout of the Ojji repository (set up with `uv sync`):
    uv run python <website>/scripts/generate-ojji-demo.py <website>/src/lib/demo/ojji.ts

The customers' lines, their English and the short tips are written here.
"""
import asyncio
import json
import sys

sys.path.insert(0, ".")
from tests import conftest  # noqa: E402
from winfin_conversation.nlu import understand  # noqa: E402

CALLS = [
    ("hi", "hi-IN", "personal_loan", "Sunita Sharma", [
        ("हाँ बोलिए, पर जल्दी।", "Yes, go on, but quickly."),
        ("बेटी की शादी है, ढाई लाख... नहीं नहीं, साढ़े तीन लाख चाहिए।", "It’s my daughter’s wedding. Two and a half lakh... no no, I need three and a half lakh.", "The customer changed the figure mid-sentence. The second one counts."),
        ("job करती हूँ, private company में।", "I have a job, in a private company."),
        ("महीने का पचास हज़ार हाथ में आ जाता है।", "I get fifty thousand a month in hand."),
        ("हाँ, scooty की किस्त जाती है, तीन हज़ार।", "Yes, there’s an instalment on my scooty, three thousand.", "“किस्त” is an EMI."),
        ("rate तो ज़्यादा है, दूसरा बैंक 10.25% दे रहा है।", "The rate is high, another bank is giving 10.25%.", "One line, two facts: an objection and a competing offer."),
        ("चलो ठीक है, कल शाम को फोन करवा दो।", "All right then, have someone call me tomorrow evening."),
    ]),
    ("kn", "kn-IN", "personal_loan", "Ramesh Gowda", [
        ("ಹೇಳಿ, ಬೇಗ ಹೇಳಿ.", "Tell me, quickly."),
        ("ಮಗಳ ಮದುವೆ ಇದೆ, ಐದು ಲಕ್ಷ... ಅಲ್ಲ ಅಲ್ಲ, ಹತ್ತು ಲಕ್ಷ ಬೇಕಿತ್ತು.", "It’s my daughter’s wedding. Five lakh... no no, I need ten lakh.", "The customer changed the figure mid-sentence. The second one counts."),
        ("IT company ಲ್ಲಿ ಕೆಲಸ ಮಾಡ್ತೀನಿ.", "I work in an IT company."),
        ("ತಿಂಗಳಿಗೆ ಎಂಬತ್ತು ಸಾವಿರ ಕೈಗೆ ಬರುತ್ತೆ.", "I get eighty thousand a month in hand."),
        ("ಹೌದು, bike ಕಂತು ಇದೆ, ನಾಲ್ಕು ಸಾವಿರ.", "Yes, there’s a bike instalment, four thousand.", "“ಕಂತು” is an EMI."),
        ("ಬಡ್ಡಿ ಜಾಸ್ತಿ ಆಯ್ತು, ಬೇರೆ ಬ್ಯಾಂಕ್ 10.25% ಕೊಡ್ತಾ ಇದೆ.", "The interest is too much, another bank is giving 10.25%.", "One line, two facts: an objection and a competing offer."),
        ("ಸರಿ ಬಿಡಿ, ನಾಳೆ ಸಂಜೆ call ಮಾಡ್ಸಿ.", "All right, have someone call tomorrow evening."),
    ]),
    ("gu", "gu-IN", "msme_loan", "Hitesh Patel", [
        ("હા બોલો, જલ્દી.", "Yes, tell me, quickly."),
        ("દુકાન માટે મશીનરી લેવી છે, પંદર લાખ નહીં, વીસ લાખ જોઈએ.", "I want machinery for my shop. Not fifteen lakh, I need twenty lakh.", "The customer changed the figure mid-sentence. The second one counts."),
        ("મહિને દોઢ લાખ કમાણી થાય છે.", "I earn one and a half lakh a month.", "“દોઢ” is one and a half."),
        ("ગાડીનો હપ્તો ચાલુ છે, પંદર હજાર.", "There’s a vehicle instalment running, fifteen thousand.", "“હપ્તો” is an EMI."),
        ("વ્યાજ બહુ વધારે છે, બીજી બેંક 11% આપે છે.", "The interest is very high, another bank is giving 11%.", "One line, two facts: an objection and a competing offer."),
        ("ઠીક છે, કાલે સાંજે ફોન કરાવો.", "Okay, have someone call tomorrow evening."),
    ]),
    ("mr", "mr-IN", "balance_transfer", "Sneha Kulkarni", [
        ("हो बोला, पटकन सांगा.", "Yes, go on, tell me quickly."),
        ("घराचं loan चालू आहे, अजून तीस लाख बाकी आहे, rate 9.6 टक्के.", "My home loan is running, thirty lakh is still left, rate 9.6 percent.", "One line, two facts: the balance left and the current rate."),
        ("मी नोकरी करते, bank मध्ये.", "I have a job, in a bank."),
        ("पगार महिन्याला दीड लाख येतो.", "My salary is one and a half lakh a month.", "“दीड” is one and a half."),
        ("चालेल, उद्या संध्याकाळी फोन करा.", "That works, call tomorrow evening."),
    ]),
    ("en", "en-IN", "home_loan", "Arjun Mehta", [
        ("Yes yes, tell me, but quickly.", ""),
        ("Sixty lakh, no no, actually seventy five lakh, for a flat in Thane.", "", "The customer changed the figure mid-sentence. The second one counts."),
        ("Job only, pharma company.", ""),
        ("In hand I get around 1.8 lakh.", ""),
        ("One car EMI is there, 18 thousand.", ""),
        ("Your rate is too high yaar, other bank is offering 8.2%.", "", "One line, two facts: an objection and a competing offer."),
        ("Okay fine, ask someone to call me tomorrow evening.", ""),
    ]),
]


LABELS = {"hi": ("Hindi", "हिन्दी"), "kn": ("Kannada", "ಕನ್ನಡ"), "gu": ("Gujarati", "ગુજરાતી"), "mr": ("Marathi", "मराठी"), "en": ("English", "English")}
PRODUCTS = {"personal_loan": "Personal loan", "msme_loan": "MSME loan", "balance_transfer": "Home loan transfer", "home_loan": "Home loan"}
WORDS = {"wedding": "Wedding", "business_expansion": "Business", "home_purchase": "Home", "salaried": "Salaried", "self_employed": "Self-employed",
         "preliminarily_eligible": "Broadly met", "needs_review": "Needs a specialist"}


def inr(n):
    s = str(int(n))
    head, tail = s[:-3], s[-3:]
    parts = []
    while head:
        parts.insert(0, head[-2:])
        head = head[:-2]
    return "₹" + ",".join([*parts, tail])


def when(iso):
    hour = int(str(iso)[11:13])
    return f"Tomorrow, {hour - 12 if hour > 12 else hour} {'pm' if hour >= 12 else 'am'}"


FIELDS = {"loan_amount": ("Loan amount", inr), "outstanding_amount": ("Balance left", inr), "current_rate": ("Current rate", lambda v: f"{v:g}%"),
          "loan_purpose": ("Purpose", WORDS.get), "employment_type": ("Work", WORDS.get), "monthly_income": ("Monthly income", inr),
          "existing_emi": ("Existing EMI", inr), "competitor_rate": ("Other bank’s rate", lambda v: f"{v:g}%"), "callback_preference": ("Call back", when)}
SUMMARY = [("loan_amount", "Loan amount", inr, "Said by customer"), ("outstanding_amount", "Balance left", inr, "Said by customer"),
           ("monthly_income", "Monthly income", inr, "Said by customer"), ("existing_emi", "Existing EMI", inr, "Said by customer"),
           ("indicative_emi", "Indicative EMI", inr, "Calculated"), ("preliminary_eligibility", "Product criteria", WORDS.get, "Preliminary"),
           ("callback_preference", "Callback", when, "Requested")]


def ojji(replies, note=None):
    turn = {"who": "ojji", "text": " ".join(r.text for r in replies)}
    english = " ".join(r.translation for r in replies if r.translation)
    if english and english != turn["text"]:
        turn["en"] = english
    if note:
        turn["note"] = note
    return turn


async def run(make):
    out = []
    for code, lang, product, name, lines in CALLS:
        h = make(product, lang, name)
        turns = [ojji(await h.open(), "AI disclosure, fixed wording")]
        for text, english, *tip in lines:
            before = {k: v.value for k, v in h.state.fields.items()}
            asked = h.state.awaiting
            nlu = understand(text, awaiting=asked, now=h.engine.now())
            replies = await h.say(text)
            now = {k: v.value for k, v in h.state.fields.items()}
            got = []
            if "rate_too_high" in nlu.intents:
                got.append(("Concern", "Rate is too high"))
            got += [(label, show(now[k])) for k, (label, show) in FIELDS.items() if k in now and before.get(k) != now[k]]
            if any(e.is_correction for e in nlu.extractions):
                got.append(("Noted as", "A correction"))
            turn = {"who": "customer", "text": text}
            if got:
                turn["understood"] = got
            if english:
                turn["en"] = english
            if tip:
                turn["tip"] = tip[0]
            turns.append(turn)
            note = ("EMI from the calculator" if "indicative_emi" in now and "indicative_emi" not in before
                    else "No matching rate invented" if "competitor_rate" in now and "competitor_rate" not in before
                    else "Callback handed to a person" if h.state.ended else None)
            turns.append(ojji(replies, note))
        assert h.state.end_reason == "callback_scheduled", (code, h.state.end_reason)
        final = {k: v.value for k, v in h.state.fields.items()}
        out.append({"code": code, "name": LABELS[code][0], "native": LABELS[code][1], "product": PRODUCTS[product], "turns": turns,
                    "facts": [(label, show(final[k]), source) for k, label, show, source in SUMMARY if k in final]})
    header = """/**
 * Generated by scripts/generate-ojji-demo.py. Don't edit by hand.
 *
 * We wrote the customers' lines. Everything Ojji says, and every value in
 * `understood` and `facts`, came from Ojji's own conversation engine, given
 * those lines as text. Customers and lenders are fictional. English lines for
 * Ojji are the engine's own. A native-speaker review is still outstanding.
 */
export type OjjiTurn = { who: "ojji" | "customer"; text: string; en?: string; note?: string; understood?: [label: string, value: string][]; tip?: string };
export type OjjiConversation = { code: string; name: string; native: string; product: string; turns: OjjiTurn[]; facts: [label: string, value: string, source: string][] };

export const conversations: OjjiConversation[] = """
    with open(sys.argv[1], "w", encoding="utf8") as f:
        f.write(header + json.dumps(out, ensure_ascii=False, indent=2) + ";\n")


if __name__ == "__main__":
    asyncio.run(run(conftest.Harness))
