# Experiment design | purchase contact reduction

**Hypothesis:** Improving transaction clarity and dispute-status transparency reduces the percentage of eligible customers who initiate at least one purchase-related support contact.

| Component | Proposed design |
|---|---|
| Population | Eligible credit card customers, eligibility rules to be defined with product and compliance teams |
| Randomization | customer-level 1:1, analysis by assigned group (intention to treat) |
| Control | Existing experience |
| Treatment | Enhanced transaction information and dispute-tracking experience |
| Primary outcome | Unique assigned customers with ≥1 purchase-related support contact / total assigned |
| Observation | 30 days per assigned customer |
| Null / alternative | Equal contact proportions / difference in contact proportions (two-sided test) |
| Planning assumptions | baseline 10%; target 9%; significance 5%; power 80% |
| Approximate required n | 13,493 per group; 26,986 total (original Excel approximation) |

Specify guardrail thresholds before launch: satisfaction, repeat contacts, handling time, dispute completion, other contact categories and regulatory compliance. Validate baseline and attrition before final sizing; check sample ratio mismatch, event tagging, exclusions, duplicate events and equal opportunity to observe outcomes. Reserve decision for end of prespecified observation period.

### Simulation in original Excel model

For illustration only: 14,000 assigned per group, 1,400 control and 1,260 treatment contact events; rates 10% and 9%, absolute change −1 pp / relative reduction 10%. Pooled z ≈ 2.85 in control-minus-treatment direction, p ≈ 0.00433. The simulated primary metric passes; no actual deployment or observed outcome is implied. No real guardrails have been tested.

### Decision rule
Recommend expanded rollout evaluation only when the prespecified target and statistical criteria are met, guardrails are acceptable, and validated cost/benefit assumptions support investment. A reduction in reported contacts must not come from blocking access to dispute resolution or discouraging complaints.
