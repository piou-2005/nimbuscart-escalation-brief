# 01: User Research

## In one minute

I looked at five survey answers about how people use AI for support. Only one person matched my target user exactly, so these are early clues, not proof. All five said they check AI answers. Three described drafts that got a policy wrong or used an old one. So I chose to design a **brief** (a one-screen case summary) that shows the evidence and leaves the decision to a person.

**Persona (the user I am designing for):** Customer Support Team Leads who handle refund and escalation tickets

## What I wanted to understand

Where do support teams already use AI, how much do they check its work, and what would make them rely on it for refunds and escalations?

## Who answered

This research uses 5 structured survey responses collected on 30 December 2026: 3 through a Google Form shared with working professionals on LinkedIn, and 2 through SurveySwap. SurveySwap [showed 6 qualified responses](assets/surveyswap_results.png). I judged that only 2 felt genuine enough to use and left out the other 4. This was my own judgment. I did not run interviews. This is **short of the 15 responses the assignment asks for**.

| ID | Source | Role (self-reported) | Experience |
|---|---|---|---|
| G1 | Google Forms | Support Team Lead/Manager, other work | More than 3 years |
| G2 | Google Forms | Support Team Lead/Manager, refunds or escalations | More than 3 years |
| G3 | Google Forms | Customer Support Executive | More than 3 years |
| S1 | SurveySwap | Customer Support Executive | 1–3 years |
| S2 | SurveySwap | Other | Less than 1 year |

Only G2 matches my target user exactly. The others give useful background. They do not show what refund and escalation leads do.

## What they told me

All 5 use AI now.

| | Google Forms (3) | SurveySwap (2) |
|---|---|---|
| Use a general chatbot | 2 | 2 |
| Use a company's own tool / Zendesk AI | 1 / 0 | 0 / 1 |
| Use AI to write replies | 2 | 2 |
| Use AI to summarise tickets or chats | 3 | 0 |
| Use AI to suggest refunds or replacements | 1 | 1 |
| Prefer to do refund suggestions without AI | 2 | 1 |
| Prefer to do escalation suggestions without AI | 2 | 1 |
| "I check every one, but still save time" | 3 | 2 |

Before acting on their last AI answer, all 5 either searched for the information themselves or checked order, payment or ticket history.

## Notes from each response

Quotes are exactly as written.

**G1.** Answered "Never" to having seen a wrong or unclear answer. The frustration was about bots that don't resolve things:

> "I would rely on AI more if it actually had the authority to process routine refunds without forcing me through endless loops. Right now, bots often repeat generic policy links instead of looking at my specific order details. I need to know that if a case is complex, the AI will immediately recognize its limits and transfer me to a human with the full chat history attached so I don't have to repeat myself."

Parts of this read like a customer's point of view, so I treat it with some caution. G1 also ticked both "Suggesting escalations" and "None of these" for tasks done without AI.

**G2.** On wrong answers: "During hallucinations". On what would help: "More guardrails". Both are too short to tell me what happened or which guardrails are needed.

**G3.**

> "AI once suggested a reply that sounded confident but didn’t match the current delivery policy. I checked the ticket and our policy information, rewrote the reply with the correct details, and sent that instead."

> "I’d rely on AI more if it used clear, up-to-date policies and gave a brief explanation for its suggestions. For refunds or escalations, I’d still want to review the customer’s history and make the final decision myself."

The second quote is an excerpt. G3's answer went on to recommend SurveySwap to me for finding respondents and wished me luck. I left that out because it is not about support work.

**S1.** An AI draft offered a full refund after the 30-day window, when the company's policy allowed only store credit. S1 caught it, rewrote the reply and flagged the template to a team lead.

> "Right now, double-checking its work takes almost as long as writing the reply myself."

S1 asked for "clear citations showing which rule the AI os using" and automatic escalation for cases outside standard refund guidelines.

**S2.**

> "The AI gave an outdated policy detail when drafting a reply. I checked the official docs myself, corrected the response, and sent the accurate version."

S2 asked for "Clearer policy rules, higher accuracy, and human approval before issuing refunds or escalations."

## Patterns and pain points

These are the things I noticed across the answers.

- **Wrong policy was the clearest problem.** G3, S1 and S2 each described a draft with a policy mistake. A well-written answer is not enough if the rule behind it is wrong.
- **Checking is part of the job.** All five said they check every answer. S1 says checking takes almost as long as writing.
- **Money and escalations need a person.** An escalation is a case passed to someone more senior. Several prefer to handle these without AI, and G3 and S2 want the final say or approval to stay human.
- **Some routine work could go further.** G1 wants routine refunds processed, with complex cases handed over with full history.

## What I learned from the responses

**1. I assumed automation would cut human involvement in refunds, with people needed mainly for high-value or complex cases.** The answers made me question this. All 5 check every AI answer, and G3 wants to make the final refund decision. G1's wish for automated routine refunds shows it isn't the same for everyone.
**Change in direction:** I will design for faster checking and clear approval, not automatic refunds.

**2. I assumed support staff would use AI mainly for writing and summarising, not for decisions involving money.** The answers only partly questioned this. Writing (4 of 5) and summarising (3 of 5) were common, but 2 of 5 also use AI to suggest refunds or replacements.
**Change in direction:** refund suggestions need a visible policy source. Suggesting and approving a refund should be separate steps.

## What this means for the product

**What I chose:** a review screen that shows the recommendation, the exact policy and its date, and the relevant order history together. It should say when it isn't sure and leave approval to a person.

**What is still uncertain:** whether this screen actually makes checking faster. I have not tested that.

## Limitations

- 5 responses, short of the required 15, and only 1 exact persona match.
- Answers are self-reported and roles are unverified.
- Some open answers are very short.
- The survey doesn't show why use drops by Week 3.

**Next step (not done yet):** follow up with refund and escalation leads about what checking involves and which cases they would let AI handle.
