# 03: Product Strategy and PRD

A **PRD** (product requirements document) explains what to build and why.

## In one minute

When a refund or escalation reaches a Team Lead, the prototype puts the request, evidence, policy, and next decision together. It says what is missing or conflicting, and the human lead makes and records the decision. My goal is to make checking easier without asking people to trust a confident answer blindly.

## Product in one line

An **escalation brief**: a refund or escalation reaches the Team Lead as one screen with the facts, the policy and the decision needed. The lead decides.

## How this addresses the Week-3 trust drop

The assignment scenario says 68% of beta customers stop using the copilot by Week 3, for three reasons. My idea is that the brief can rebuild trust, not only save time.

| Cause | Our response | Priority |
|---|---|---|
| Users don't know when to check | Status and blockers show what is unverified and why | Primary |
| One confident mistake breaks trust | No suggestion on conflicting rules; sources shown; lead decides | Primary |
| Value comes too slowly | Sample ticket gives a useful brief in under 2 minutes | Supporting |

## Focus

**Target segment:** Customer Support Team Leads who handle refund and escalation tickets in mid-sized teams.

**Job to be done** (what the user is trying to achieve): When a case is escalated to me, help me understand it and decide without reading and checking everything from scratch.

## Why this problem

| What we saw | Source |
|---|---|
| All 5 respondents check every AI answer (and say it still saves time) | Part A |
| 3 described drafts that didn't match current policy; 1 said checking takes almost as long as writing | Part A |
| Fin pointed to the 30-day window without resolving a 7-day rule | Part B |
| Notion AI carried one case into the next message in one test | Part B |

**Hypothesis** (an idea I still need to test): the biggest cost for a lead is rebuilding the case: thread, order, payment, policy and promises already made. A brief that shows these with sources should cut review time without asking the lead to trust the AI blindly.

This is not yet proven. Only 1 of 5 respondents matched the persona, and none was observed handling an escalation.

**Directions not chosen:** a more accurate AI model still cannot settle two policies that disagree. Also, auto-approving routine refunds (which one respondent wanted) risks mistakes that can't be undone.

## Sprint scope: 1 AI Engineer, 1 Full-Stack Engineer, 4 weeks

This is the plan for a first real version. The current NimbusCart demo is simpler: its AI output is mocked (written in advance), its data is made up, and it saves only in the browser. It has no live AI or payment connection.

### 1. Escalation brief
- **Shows:** what the customer wants, verified facts versus claims, promises already made, the exact policy line with its date, and the decision needed. Each fact links to its source.
- **Why:** policy mismatches in Part A; unresolved conflict in Part B.
- **Simple version:** pasted tickets, sample order and payment records, and policies entered as text. The AI extracts and drafts. A person confirms policy rules once during setup.
- **Not included:** document syncing or live integrations.

### 2. Review status and blockers
- **Shows:** **Ready for review**, **Needs information** or **Blocked**, with the reason. No confidence percentages.
- **Why:** a lead needs to know what to check. A score such as Fin's quality review doesn't show whether the policy is right.
- **Simple version:** fixed checks on confirmed rules for missing facts, conflicting policies, unchecked payments and escalation triggers.
- **Not included:** checks for every support topic. Version one covers refunds and escalations.

### 3. Decide and record
- **Does:** approve, change, reject or ask for information, with a reason for changes and a timestamped log.
- **Why:** some respondents want the final refund decision to stay human.
- **Simple version:** one lead role and a single decision step. Approval is recorded only; no money moves.
- **Not included:** multi-level approvals.

**Together:** read the brief, clear the blocker, decide.

**Four-week plan:** week 1, policy setup and sample data; week 2, brief with sources; week 3, checks and decisions; week 4, testing with leads and fixes.

**First-use target:** a new lead sees a useful brief from a sample ticket in under 2 minutes.

## Anti-roadmap

These are things I am choosing **not** to build yet.

| Not building | Why it's tempting | Why not now | Instead |
|---|---|---|---|
| Auto-approval of refunds | Biggest time saving | Irreversible errors; little evidence | Fast review of clear cases |
| Helpdesk and payment integrations | No copy and paste | Too much effort for two engineers | Pasted tickets and sample records |
| Customer-facing chatbot | Visible automation | Different user and problem | Draft reply for staff |
| Automatic learning from overrides | Gets better on its own | A wrong override could spread | Policy owner reviews the log |

## AI failure matrix

This table shows what should happen when things go wrong. **Microcopy** is the short text on screen. A **fallback** is what happens next. A **feedback signal** is what we record to learn from it.

The rule behind every row: if the product isn't sure, it says why and what to do next.

| Situation | UX pattern (what the product does) | Microcopy (what the lead sees) | Fallback (what happens next) | Feedback signal (what we track) |
|---|---|---|---|---|
| **Not sure:** "defective" item, but no policy covers it | Gives no suggestion | "I couldn't find a rule for defective items. Please decide manually or ask the policy owner." | Lead decides and writes why | Which cases have no rule |
| **Unclear message:** "It doesn't work. Refund my money." | Lists what is missing | "I need the order ID, delivery date and what isn't working." | Case waits for the details | What is usually missing |
| **Policies disagree:** 7 days vs 30 days | Shows both rules | "These policies disagree: 7 days vs 30 days. I can't recommend a decision." | Ask the policy owner, or lead picks a rule and writes why | How often, and time to fix |
| **Lead disagrees** with the suggestion | Asks why | "Your decision is saved. Why did you change the suggestion?" | Lead's decision stands | How often and why |
| **Big or irreversible:** ₹18,000, double charge, legal threat | Asks for checks, then a second confirmation | "Check payment records before approving. This records approval only. It does not send money." | Waits until checks are done | Approvals, reversals, waiting time |
| **Slow:** more than 8 seconds | Shows the ticket first | "This is taking longer than usual. You can review the ticket while I finish, or continue manually." | At 30 seconds, offer retry or manual review | Load time and timeouts |
| **Data missing:** no payment record | Marks the claim as unchecked | "Payment record not available. I haven't verified the double charge." | No approval until someone checks and notes it | Which data is missing |

## Risks and open questions

- **Wrong rule extraction** would make every check wrong, so rules need human confirmation.
- **A brief can leave something out.** The full ticket stays one click away.
- **Faster review is untested.** Compare review time and decision errors with manual handling on the same cases.
- **Still to learn:** what leads actually check, and where the time goes.
