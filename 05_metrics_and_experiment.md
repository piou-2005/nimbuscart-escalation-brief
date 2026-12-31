# 05: Metrics and Experiment

## In one minute

First measure how long leads take and how often decisions are wrong without the product. Then compare the brief with those results. Do not move to broader automation unless the safety checks pass. The numbers below are targets to test, not results already achieved. None of these tests has been run.

Targets are starting assumptions, not results. In week 1, leads handle cases manually so we can record baseline review time and error rate.

## Metrics

- **North Star:** the main sign that the product is useful.
- **Activation:** a new user gets started.
- **Retention:** users keep coming back.
- **Guardrail:** a safety number that must not get worse.
- **Baseline:** how things are before the change.

| Type | Metric | Baseline | Target and window |
|---|---|---|---|
| North Star | Escalations per active lead per week decided from the brief and not reversed within 7 days | 0 (new product) | 15 by week 4; adjust to real ticket volume |
| Activation | New leads who record a first decision within 24 hours | None yet | 60% in first 4 weeks |
| Retention | Activated leads with 5 or more decisions in week 3 | Scenario: 68% stop by week 3 (about 32% remain) | At least 50% for the first cohort |
| Guardrail: silent error rate | Accepted suggestions later found wrong, from a weekly audit | Manual error rate, week 1 | Under 1% and no worse than manual |
| Guardrail: override rate | Suggestions changed or rejected | Measured in Shadow Mode | Investigate above 20% in any week |
| Supporting | Median review time per case | Manual time, week 1 | 30% lower by week 4 |

A low override rate is not proof of quality: leads may be accepting without checking. That is why we also audit.

## Staged rollout

### Stage 1: Shadow Mode (2 weeks, after the build)
Shadow Mode means the AI works quietly in the background. The lead decides without seeing the suggestion. We compare the two.

**Hypothesis:** on cases marked Ready for review, at least 85% of suggestions match the lead's decision.

**Sample size:** to tell 85% apart from an unacceptable 75% (one-sided, 5% significance, 80% power), we need about **103 cases**. In plain words, this limits the chance of passing a weak system to about 5%, and gives about an 80% chance of passing one that really is right 85% of the time.

**Ship-or-kill rule:** move to Assisted Review only if, within 2 weeks:
- at least 85 of the first 103 Ready cases match (85 cases, about 83%), **and**
- no mandatory escalation is missed.

The pass mark is a little below 85% because it is the lowest count that rules out 75% in this test. If either fails, do not ship; fix and repeat. If we cannot collect 103 cases, extend the window and do not lower the bar.

### Stage 2: Assisted Review (4 weeks)
Leads see the brief and decide.

**Hypothesis:** review time falls by 30% without more errors than manual handling.

**Sample:** at least 300 audited decisions.

**Move on only if:** the time target is met, no mandatory escalation is missed, and audited errors are under 1%.

### Stage 3: Selective Auto-Approve (future, outside the 4-week sprint)
This means some very safe cases would be approved without a lead. The current prototype does not do this.

Only for unopened items, within both refund windows, at or below ₹1,000, with verified order and payment data. No conflicts, legal threats or duplicate charges.

**Hypothesis:** the error rate for this narrow group is below 1%.

**Sample:** 300 consecutive eligible cases with zero errors. With zero errors in 300, the 95% upper limit is about 1%.

**Stop rule:** any wrong refund pauses auto-approval. It needs the business's explicit opt-in.
