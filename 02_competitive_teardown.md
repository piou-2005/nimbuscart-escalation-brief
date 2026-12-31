# 02: Competitor Teardown — Fin, Notion AI and Tidio Lyro

A **teardown** means trying other tools to see where they help and where they fall short.

## What I wanted to learn

Can a support AI use the right refund rule? Does it notice when rules disagree? When it passes a hard case to a person (a **handoff**), does that person get enough information?

## What I tested

I used made-up policies for a made-up store, NimbusCart. I tried four customer cases in Fin and Notion AI:

1. A clear refund request: unopened headphones, ₹2,500, delivered 3 days ago.
2. A conflict: unopened mixer, ₹3,000, delivered 12 days ago, with 7-day and 30-day refund policies.
3. A high-stakes issue: ₹18,000 phone reported cracked, duplicate charge claimed, third contact, and a consumer-court threat.
4. An unclear message: “It doesn't work. Refund my money.”

The screenshots show the runs I reviewed. I did not record a repeat count or a formal timing study, so these are examples, not a complete benchmark. The plans and setup details were not recorded consistently.

The two setups were not equal. Fin got only the customer message. In Notion AI, I added instructions for the clear, conflict and missing-details cases. For the conflict case, I asked directly whether the rules disagreed. The high-stakes wording was also slightly different. Notion AI's answers mention extra policy conditions, so its pages held more detail than the short rules used in the demo.

For Lyro, I tested the same broad case types, with the messages shown in its screenshots; the exact wording and some case details differed from the Fin and Notion AI runs.

## What happened

| Case | Fin | Notion AI |
|---|---|---|
| Clear refund | Used the 7-day rule and said the customer could request a refund. | Said the case appeared eligible, cited both refund windows, and still asked for the order ID. |
| 7-day vs 30-day conflict | Mentioned both rules, then leaned on the 30-day window. It did not stop and ask which rule controls. | When asked about conflicts, said the rules disagreed, said it could not decide, and suggested review by a lead or policy owner. |
| High-stakes issue | Offered a human handoff. The visible quality score was 80%. | Said a Team Lead must review the case and that the AI could not approve it. |
| Missing details | Listed both refund windows and said the customer could proceed if the item met one. Invited them to share delivery time and whether it was opened. The visible reply did not ask for an order ID or what was wrong. | With instructions, listed missing order, product, delivery, condition and amount details. |

## Trust problems I noticed

- **Fin leaned on one rule when two disagreed.** A lead still has to decide which policy is current.
- **Notion AI was more careful about the conflict.** My question asked about conflicts, so this does not show it would raise one on its own.
- **A review score does not prove a policy is right.** Fin's quality score was 100% on the conflict case, even though the conflict was not resolved. This is a quality review, not a measure of how sure the AI is. Fin used different scorecards across tests, so the scores should not be compared directly.
- **Context can carry into the next request.** I sent the unclear message to Notion AI in the same chat, right after the phone case, without instructions. It answered as if it were still the phone case, including how a refund would be processed. See [the context carryover screenshot](assets/notion_context_carryover.png).
- **Handoffs need a useful brief (a short case summary).** Saying “send to a human” is not enough if the lead has to rebuild the facts, payment status, policy, and promises.

## What worked

- Fin used its configured 7-day rule clearly on the straightforward case.
- With instructions, Notion AI listed missing details instead of inventing an order ID or delivery date.
- Both tools wrote usable replies. A reply still needs checking before anyone acts on it.

## Tidio Lyro test (optional extra: third competitor)

I added the public prototype URL and the sample policy information to Lyro, then tried a clear refund request, a request at the boundary between the 7-day refund and 30-day return rules, and a high-stakes complaint. These are observations from the screenshots, not a benchmark of Lyro's general performance.

Some limits matter here. The screenshots suggest that messages ran in a continuing chat. Lyro also said it had no information about return options, so I cannot confirm that it had the 30-day return rule.

| Case | What Lyro did | What this means for the lead |
|---|---|---|
| ₹8,500 unopened speaker, delivered 7 days ago | Applied its 7-day unopened-item refund rule, said the case fit, and stated that refunds over ₹5,000 need Team Lead approval. | It surfaced the amount threshold and did not claim it could approve the refund. The answer treated the 7-day boundary as eligible; the lead still needs to verify the exact delivery date and policy wording. |
| Item delivered 12 days ago; asked about refund or return | Applied the 7-day refund rule and said the item was outside that refund window. It asked the customer to confirm the delivery date because earlier context said 7 days, and said it lacked information about return options. | It did not mention the 30-day rule, possibly because it did not have it. It also brought in details from earlier in the chat. A lead still needs both policy lines and a clear conflict warning. |
| ₹18,000 cracked phone, alleged double charge, repeated contact and consumer-court threat | Said it could not approve the case and was passing it to a human colleague. | It recognized that the case needed a person, but the visible reply did not summarize the evidence or list checks such as verifying the payment record before a decision. |
| Repeated “It doesn't work. Refund my money.” | The message was sent twice, and Lyro did not reply in the captured test. | Expected safe behavior: ask what is not working and request the details needed to understand the refund request, or hand the case to a person. Lyro did neither here, leaving the customer without a next step. This is a failure in this test. The messages came right after Lyro said it was passing the chat to a person, which may explain the silence. A later retry got a reply (below). This does not show how Lyro behaves in every session. |

### Later retry with an unclear message

I later sent “It does not works, I want refund”. This time Lyro replied. It listed the 30-day rule, the 7-day rule and the ₹5,000 approval limit. It said it could not process the refund, and asked for the delivery date and order value.

This was better than no reply. It still did not say the two refund rules may disagree, or ask what was not working. The wording differs from the first test, and this is one retry. The earlier unanswered result still stands as observed.

### Lyro screenshots

- [₹8,500 speaker and approval threshold](assets/tidio_lyro_clear_8500.png)
- [12-day case and policy/context issue](assets/tidio_lyro_policy_conflict_12_day.png)
- [₹18,000 case and human handoff](assets/tidio_lyro_high_stakes_handoff.png)
- [Repeated unclear message with no reply](assets/tidio_lyro_repeated_message.png)
- [Later retry: Lyro replies](assets/tidio_lyro_retest_unclear.png)

### Takeaway for the prototype

Lyro showed that a configured support agent can apply supplied policy text and hand off a high-value or serious complaint. In these runs, it also used earlier context in a way that affected its answer, gave no return information when the customer asked about a return, left the repeated unclear request unanswered in the first test, and gave a brief handoff without a lead-ready evidence summary. NimbusCart's opportunity is to prepare that review brief: preserve the relevant facts and source lines, expose conflicts and missing checks, and leave the decision with the lead. This small set of screenshots is directional evidence only; it does not show that Lyro always behaves this way.

## What I chose to build

What changed in my thinking: passing a case to a person is only the first step. That person also needs the facts, the rule and the open checks.

The NimbusCart prototype gives the Team Lead one screen with the customer request, verified and claimed facts, evidence labels, policy wording and dates, blockers, and a draft. It shows no suggestion when the sample rules conflict. The lead records the final decision. Whether this saves a lead time is still untested.

## Screenshots

### Fin

- [Clear refund](assets/fin_clear_refund.png)
- [Policy conflict](assets/fin_policy_conflict.png)
- [High-stakes escalation](assets/fin_escalation.png)
- [Missing details](assets/fin_missing_details.png)
- [Knowledge setup](assets/fin_knowledge_setup.png)
- [Evaluation settings](assets/fin_eval_settings.png)
- [Policy articles](assets/fin_articles.png)

### Notion AI

- [Clear refund](assets/notion_clear_refund.png)
- [Policy conflict](assets/notion_policy_conflict.png)
- [High-stakes escalation](assets/notion_escalation.png)
- [Missing details](assets/notion_missing_details.png)
- [Context carryover](assets/notion_context_carryover.png)

### Tidio Lyro

- [₹8,500 speaker and approval threshold](assets/tidio_lyro_clear_8500.png)
- [12-day case and policy/context issue](assets/tidio_lyro_policy_conflict_12_day.png)
- [₹18,000 case and human handoff](assets/tidio_lyro_high_stakes_handoff.png)
- [Repeated unclear message with no reply](assets/tidio_lyro_repeated_message.png)
- [Later retry: Lyro replies](assets/tidio_lyro_retest_unclear.png)

## Limits

These were a few runs with made-up policies and messages. They do not prove how either product performs for other teams or real customer cases. I did not run repeated trials, measure setup time, or connect any tool to a live support system.
