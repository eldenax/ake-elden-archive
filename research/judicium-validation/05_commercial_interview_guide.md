# Commercial discovery interview guide (workstream C)

**Status:** DRAFT v0.1, 19 December 2026.
**Purpose:** find out whether institutions have the problem, how often, what it costs them now, who decides purchases, and whether anyone will commit to a pilot. The interviews test **W (willingness to pay)** and give secondary evidence on **D (differentiation)**. They do not test whether JUDICIUM works.

**Rule of the guide:** ask about what people have done, not what they would like. "Would you use this?" produces polite yeses and no evidence. Do not show or describe JUDICIUM until Part 4.

## 1. Target interviewees

| Organisation | Role to reach | Note |
|---|---|---|
| NLA Høgskolen | Research administration | Author's own institution [CHECK affiliation]: counts as evidence but cannot alone meet a W threshold (§7) |
| University of Bergen | Research-integrity administration / redelighetsutvalg secretariat | |
| University of Oslo | Research-ethics administration | |
| NTNU | Research-integrity administration | |
| Deloitte Nordic | AI governance and assurance | Potential channel, buyer **and** competitor. Ask about client demand and their own review practice; don't disclose the method in detail. Note the public reports of AI-generated errors in Deloitte government reports (`evidence/A3_claims_and_case_candidates.md`): don't raise them as a sales argument in the interview. |

Add at least **one** outside Norway or outside academia (e.g. a public-sector legal unit, a publisher integrity lead), if time allows, so the sample isn't only one buyer type.

**Legal context for research-integrity offices** (from `evidence/A2_regulatory_verification.md`, still unverified against Lovdata): under the Norwegian Research Ethics Act, institutions handle suspected misconduct cases first, and Granskingsutvalget acts as appeal body. [CHECK section numbers against Lovdata before citing.]

## 2. Before the interview

- Notify Sikt or the data-protection officer if needed (`01_preregistered_protocol.md` §13). Get consent for notes, and separately for any recording or verbatim quotes.
- Tell the interviewee in advance: 30–40 minutes; about how they handle assessments of decisions and reports; no confidential case details needed.
- Prepare a one-line description of the interviewer's role. Disclose that you are exploring a possible tool and have a research and potential commercial interest.

## 3. Interview script

### Part 1 — Their work (5 min)
1. What is your role, and what kinds of cases or decisions cross your desk?
2. Roughly how many such cases did your unit handle in the last 12 months? (Ask for an order of magnitude, not exact numbers.)

### Part 2 — The last real case (15 min)
3. Think of the most recent case where someone had to judge whether a conclusion, finding or decision was adequately justified. Without naming anyone, walk me through what happened.
4. Who did the assessment? How long did it take, in working hours, and over how many weeks?
5. What did you check? What did you find hard to check?
6. Was anything missed or challenged afterwards (appeal, complaint, media, a later review)? What happened?
7. Where in that process was responsibility hard to place, or was someone responsible without being able to act?
8. When the decision was made, did anyone write down when it should be reconsidered?

### Part 3 — Current solutions and money (10 min)
9. What tools, templates, external experts or services do you use now for this? What do they cost, roughly?
10. Have you looked for, tried or bought any tool to help with this, including AI tools? What happened?
11. Do staff use ChatGPT, Copilot, Claude or similar for this work today, officially or not? What's the policy?
12. If you wanted to buy a tool or service for this, who would decide, from which budget, and what procurement route applies? Below which amount can you decide without a tender?

### Part 4 — Reaction to the concept (5–10 min)
Only now give a neutral one-paragraph description: a method and tool that produces traceable findings on evidence, inference, alternatives, reliance on the institution's own earlier findings, whether responsibility could in practice be exercised, and conditions for reconsideration, each finding linked to a passage and signed off by a named reviewer.
13. Which part of that, if any, would have changed the case you described? Which part would you not need?
14. What would it have to show before you trusted it?
15. What would make it impossible to use here (data protection, AI policy, procurement, independence)?

### Part 5 — Commitment (5 min)
16. We are running a small pilot in [month]. Would your unit take part by giving a reviewer 2–3 hours and one past case, anonymised as you see fit?
17. If the pilot worked, would you be willing to discuss a paid pilot with the person who holds the budget? Who is that?
18. Who else should I talk to?

Close: confirm what was agreed, by when and by whom, in writing within 24 hours.

## 4. Things not to do

- Don't pitch before Part 4.
- Don't ask hypothetical willingness-to-pay questions ("How much would you pay?"). Ask about present spending and the decision route.
- Don't treat compliments, interest or "send me more information" as commitment.
- Don't ask for confidential case files.

## 5. After the interview

Fill one row of `scoring-sheets/interview_coding.csv` within 24 hours. Keep verbatim quotes only with consent.

## 6. Commitment scale

| Level | Meaning | Counts as |
|---|---|---|
| 0 | No interest, or a polite brush-off | — |
| 1 | Interest expressed; "send information" | Nothing |
| 2 | Agrees to a follow-up meeting with a date | Weak signal |
| 3 | **Pilot commitment:** names a reviewer, agrees to give time and one case, and gives a date | "Willing to pilot" |
| 4 | **Budget-holder meeting:** introduces or schedules a meeting with the budget holder to discuss a paid pilot | "Paid-pilot discussion" |
| 5 | Written intent or a purchase order for a paid pilot | Strong |

## 7. W thresholds (preregistered)

| Criterion | Go | Stop |
|---|---|---|
| Institutions at commitment level ≥ 3 | ≥ 2, at least one **not** affiliated with the author | 0, or only the author's own institution |
| Institutions at level ≥ 4 | ≥ 1 | 0 by day 14 counts as *not yet*, not as rejection, if a meeting is scheduled within 30 days |
| Problem frequency | Median ≥ [TO FILL at freeze, e.g. 5] relevant cases per year per unit | Median < [TO FILL] |
| Current spend | At least one unit can name current spending (staff hours or external fees) on the problem | No unit can |

With five interviews, these thresholds are signals, not estimates of market size.
