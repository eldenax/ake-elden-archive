# Go/no-go investment decision matrix (days 13–14)

**Status:** DRAFT v0.1, 19 December 2026. Freezes with the protocol.
**Rule:** the matrix is completed from the locked data. Each of the four questions gets its own verdict first. The combined decision follows the rules in §3, not a weighted score.

## 1. Criteria by question

### S — Scientific validity

| Criterion | Threshold (Go) | Source |
|---|---|---|
| S1 Additional confirmed material findings, J vs C | ≥ 20% relative improvement, both models | Protocol §11.1 |
| S2 Precision of J's material findings | ≥ 80%, both models; not > 10 points below C | Protocol §11.1 |
| S3 Discrimination | Higher severity-weighted score for positive than negative controls, both models | Protocol §11.1 |
| S4 Outcome recall | J > C, both models | Protocol §11.1 |
| Reliability gate | Materiality α ≥ 0.40 (≥ 0.67 preferred) | Protocol §11.2 |

S verdict: **Pass** if S1, S2 and S3 pass and the reliability gate is met. **Fail** if any of S1–S3 meets its rejection criterion or the gate fails. Otherwise **Inconclusive**.

### T — Technical feasibility

| Criterion | Threshold (Go) |
|---|---|
| T1 Raw quote traceability (exact or near) | ≥ 95% of J findings |
| T1b Traceability of displayed findings after automatic filtering | 100% (by construction; report how many findings were dropped) |
| T2 Passage support | ≥ 90% yes/partly |
| T3 Seeded-defect detection | ≥ 5 of 7 for at least one model |
| T4 Stability | Jaccard ≥ 0.5 |
| T5 Cost and runtime | Within the limits fixed at freeze |

T verdict: **Pass** if all pass for at least one model. **Fail** if T1 or T2 fails for both models.

### D — Competitive differentiation

| Criterion | Threshold (Go) |
|---|---|
| D1 Where the gain lies | ≥ 50% of J's unique CMFs in dimensions 2, 5, 6, 7, **and** J > G in those dimensions |
| D2 Against Decision Lab (if tested) | DL < J in dimensions 2, 5, 6, 7 on shared cases |
| D3 Market check | No verified competitor advertises and delivers dimensions 2, 5, 6, 7 |

D verdict: **Pass** if D1 and D3 pass (and D2 where tested). **Fail** if D1 meets its rejection criterion, or a competitor demonstrably matches J in those dimensions.

### W — Willingness to pay

| Criterion | Threshold (Go) |
|---|---|
| W1 Institutions willing to pilot (commitment ≥ 3) | ≥ 2, one not affiliated with the author |
| W2 Paid-pilot discussion with budget holder (commitment ≥ 4) | ≥ 1 |
| W3 Problem frequency and current spend | Per `05_commercial_interview_guide.md` §7 |

W verdict: **Pass** if W1 and W2 pass. **Fail** if W1 = 0 external institutions. Otherwise **Not yet**.

## 2. Verdict sheet

| Question | Verdict (Pass / Fail / Inconclusive / Not yet) | Key numbers | Notes |
|---|---|---|---|
| S | | | |
| T | | | |
| D | | | |
| W | | | |

## 3. Combined decision rules

| S | T | D | W | Decision |
|---|---|---|---|---|
| Pass | Pass | Pass | Pass | **GO**: build a minimal browser prototype for paid pilots; prepare the publication; apply for funding |
| Pass | Pass | Pass | Not yet / Fail | **RESEARCH GO, PRODUCT HOLD**: publish, seek research funding, repeat the commercial test with a different buyer segment |
| Pass | Pass | Fail | any | **PIVOT**: the method works, but the advantage is in what competitors already do. Consider integrating with or licensing to existing tools; do not build a standalone product |
| Pass | Fail | any | any | **HOLD**: the method works but can't yet be delivered reliably. Revisit when models improve; publish the method as a human protocol |
| Inconclusive | any | any | any | **EXTEND**: run a larger, properly powered study (sample size from this pilot's effect estimates) before any build |
| Fail | any | any | any | **STOP PRODUCT**: publish the negative result; keep the framework as an academic contribution |
| any | any | any | any, with reliability gate failed | **REVISE METHOD**: the codebook can't be applied consistently. Fix that first |

## 4. Things the matrix does not decide

- Whether the framework is philosophically correct. The study tests whether its operationalisation finds confirmed weaknesses, not whether its theory is true.
- Pricing, legal positioning and liability. A short legal opinion is needed before the first paid contract (`evidence/A2_regulatory_verification.md`).
- General scientific validity. Fifteen cases give effect estimates and reliability data, not generalisable proof.
