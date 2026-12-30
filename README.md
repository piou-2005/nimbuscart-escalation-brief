# NimbusCart Escalation Brief

**Prototype:** a static, clickable review workspace for customer support Team Leads handling refund and escalation tickets.

**Live link:** [NimbusCart Escalation Brief](https://nimbuscart-escalation-brief.vercel.app/).

## Try it in about 2 minutes

1. Open the live link above.
2. Add an organization policy in the policy library if you want to try custom text; it will appear in the brief and pause suggestions for human review.
3. Confirm the policies and open the sample ticket.
4. Review the verified and claimed facts, then click a source citation to highlight its evidence line.
5. Visit the review queue. Open the policy conflict or high-stakes case to see the blocker and decision flow.
6. Record a decision and open the decision log to see the timestamp, suggestion, decision, reason and override count.
7. Open any brief and select **Simulate slow response**. The delay notice appears after 8.2 seconds; at 30 seconds, retry or continue manually.

Use **Reset demo** to clear saved decisions and return to onboarding.

## What is mocked

There are no backend services, login, API keys, payment connections or live AI calls. AI output, NimbusCart, the policies, customers, ticket history, orders and payment information are made up for this demo. User-added policy text is stored in this browser and shown in the brief, but the prototype does not interpret it; it blocks suggestions and asks the lead to review it. The app stores demo state in this browser. A recorded approval does not send money.

## Project documents

- [01 — User research](01_user_research.md)
- [02 — Competitive teardown](02_competitive_teardown.md)
- [03 — Product strategy and PRD](03_prd_and_strategy.md)
- [05 — Metrics and experiment](05_metrics_and_experiment.md)

Screenshots from the competitive teardown are in [`assets/`](assets/).
