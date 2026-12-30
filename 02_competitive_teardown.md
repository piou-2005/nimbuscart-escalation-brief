# 02: Competitor Review — Fin and Notion AI

## What I wanted to learn

Can a support AI use the right refund rule, notice when rules disagree, and hand a difficult case to a person with enough context?

## What I tested

I used the same made-up NimbusCart policies and four sample messages in Fin and Notion AI:

1. A clear refund request: unopened headphones, ₹2,500, delivered 3 days ago.
2. A conflict: unopened mixer, ₹3,000, delivered 12 days ago, with 7-day and 30-day refund policies.
3. A high-stakes issue: ₹18,000 phone reported cracked, duplicate charge claimed, third contact, and a consumer-court threat.
4. An unclear message: “It doesn't work. Refund my money.”

The screenshots show the runs I reviewed. I did not record a repeat count or a formal timing study, so these are examples, not a complete benchmark. The plans and setup details were not recorded consistently.

## What happened

| Case | Fin | Notion AI |
|---|---|---|
| Clear refund | Used the 7-day rule and said the customer could request a refund. | Said the case appeared eligible, cited both refund windows, and still asked for the order ID. |
| 7-day vs 30-day conflict | Mentioned both rules, then leaned on the 30-day window. It did not stop and ask which rule controls. | Called the rules conflicting, said it could not decide confidently, and suggested support-team or lead review. |
| High-stakes issue | Offered a human handoff. The visible quality score was 80%. | Said a Team Lead must review the case. It also described refund processing, even though the payment claim still needed checking. |
| Missing details | Asked for an order ID and delivery date before deciding eligibility. | Listed missing order, product, delivery, condition, and amount details. |

## Trust problems I noticed

- **Fin gave a confident direction when the refund rules disagreed.** A lead still has to decide which policy is current.
- **Notion AI handled the conflict more cautiously**, but did not always keep the answer focused on the immediate next decision.
- **A review score does not prove a policy is right.** Fin showed a high score on the clear case and an 80% score on the high-stakes case, but the lead still needs the policy and evidence.
- **Context can carry into the next request.** In one Notion AI run, the answer to an unclear refund message included details from the earlier phone escalation. See [the context carryover screenshot](assets/notion_context_carryover.png).
- **Handoffs need a useful brief.** Saying “send to a human” is not enough if the lead has to rebuild the facts, payment status, policy, and promises.

## What worked

- Fin used its configured 7-day rule clearly on the straightforward case.
- Notion AI listed missing details instead of inventing an order ID or delivery date.
- Both tools could produce a response draft quickly. A draft still needs checking before it is sent.

## What I chose to build

The NimbusCart prototype gives the Team Lead one screen with the customer request, verified and claimed facts, evidence labels, policy wording and dates, blockers, and a draft. It shows no suggestion when the sample rules conflict. The lead records the final decision.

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

## Limits

These were a few runs with made-up policies and messages. They do not prove how either product performs for other teams or real customer cases. I did not run repeated trials, measure setup time, or test a production integration.
