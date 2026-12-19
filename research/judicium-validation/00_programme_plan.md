# JUDICIUM two-week validation programme

**Status:** DRAFT v0.1, 19 December 2026. No production code is written in this programme. The offline survey application is on hold. The citation checker stays inside JUDICIUM, as part of dimension D1 (evidential adequacy).

**Working positioning (to be tested, not assumed):** *JUDICIUM: Decision Assurance and Institutional Accountability. Evidence. Reasoning. Authority. Responsibility. Revision.*

## 1. What changed since the market report

1. **The gap is narrower than the report said, but differently than first thought.** Decision Lab (The Prompt Index) advertises claim extraction, a claim–source matrix with verbatim quotes, and an "unsupported claims" pass. The pages, read on 19 December 2026, show that the pass checks **the brief Decision Lab writes itself**, not the reasoning of an uploaded decision. Veeva's MLR tooling reportedly does similar work for pharma promotion. These capabilities are not JUDICIUM's differentiation (`07_source_verification_summary.md` §5).
2. **The candidate differentiation is downstream:** warrant continuity, institutional self-confirmation, responsibility–authority mismatch and exercisability of responsibility, and revisability. No product found advertises institutional self-confirmation, responsibility–authority mismatch or exercisability. Two 2026 arXiv papers (2607.01913, 2612.05774) already describe assumption grading, re-review conditions and authority–accountability matching, so the concepts are not new. Only their operationalisation and validation can be. Veeva reportedly covers a narrow pharma version of warrant continuity and change-triggered reconsideration.
3. **Documented human adjudication is table stakes.** Several products describe human review. It belongs in the product, but it is unlikely to differentiate.
4. **Regulatory timing is later than a sales pitch would suggest.** If secondary sources hold, AI Act deployer duties (Arts. 26–27) for Annex III systems apply from 2 December 2027. The FRIA template is still a draft. The new Norwegian Public Administration Act (LOV-2025-06-20-81) is enacted but not in force: § 99 leaves the date to the King. This is verified on Lovdata. The Official Journal text of the Omnibus is still unverified (`07_source_verification_summary.md` §5).

## 2. Four questions, kept separate

| Code | Question | Workstream | Main deliverable |
|---|---|---|---|
| **S** | Does the method find consequential weaknesses that general AI review misses? | B | Blinded comparative pilot (`01_preregistered_protocol.md`) |
| **T** | Can current models run it with traceable, stable output at acceptable cost? | B | Traceability, seeded-defect and stability checks (protocol §10–11) |
| **D** | Is any advantage in dimensions competitors don't cover? | A + B | Verified competitor matrix (`evidence/A1…`), arm G and optional Decision Lab arm |
| **W** | Will institutions commit time and money? | C | Five interviews (`05_commercial_interview_guide.md`) |
| — | What is the minimum useful functionality? | D | Clickable mock-up brief (`04_mockup_brief.md`), no production code |

The final decision combines them only through `06_go_no_go_decision_matrix.md`.

## 3. Day-by-day plan

Dates assume a start on Monday 4 January 2027 [CHECK: adjust to the actual start date; the Christmas period makes interviews unlikely before then].

| Day | Workstream A — competitive & source verification | Workstream B — scientific & technical | Workstream C — commercial | Workstream D — product |
|---|---|---|---|---|
| **1** | Open the blocked primary sources in a browser (A1 §7, A2 §5). Start the Decision Lab trial on two **development** cases only | Author reviews codebook definitions D2, D5, D6, D7. Recruit curator, adjudicators, human assessor(s). Curator starts candidate list | Send interview requests (5 + 1 reserve). Check Sikt/DPO requirement | — |
| **2** | Complete the competitor matrix with page-verified quotes. Check Diligent, Board Intelligence and Veeva demos | Run prompts C, G and J on the 3 development cases. Fix only format and clarity issues. Adjudicator calibration round 1 | Book interview slots for days 9–12 | Draft mock-up brief |
| **3** | Verify the EU and Norwegian legal texts (OJ, Lovdata). Resolve the national procurement threshold | Calibration round 2. Add worked examples to the codebook. **Freeze:** git commit and OSF registration. Fill model strings and cost limits | — | — |
| **4** | — | Curator finalises 15 cases, random draw, study copies, contamination probe | — | — |
| **5** | Decide whether Decision Lab runs as arm DL (terms of use) | Run all AI arms. Human assessor starts (≈ 4 cases/day). Run traceability script/check. Stopping check: ≥ 9 eligible cases | — | — |
| **6** | — | Human assessments continue. Repeat runs for the stability check. Reference extractor reads outcome documents | — | — |
| **7** | — | Masking and clustering (blind). Adjudication starts | — | Mock-up built in Figma or on paper |
| **8** | — | Adjudication continues. Interim futility look after 6 cases | — | — |
| **9** | — | Adjudication continues | Interviews 1–2 | Show the mock-up at the end of the interviews (Part 4) |
| **10** | — | Tie-breaker resolves disagreements | Interviews 3–4 | |
| **11** | — | Matching to reference weaknesses. FP/FN coding | Interview 5 (+ reserve) | |
| **12** | Final competitor matrix | **Data lock** (git hash). Unblind. Analysis | Code interviews; written follow-ups | Revise mock-up from feedback |
| **13** | — | Results report, including null results | W verdict | Minimum feature list |
| **14** | **Decision meeting:** complete `06_go_no_go_decision_matrix.md`. Record the decision and the reasons | | | |

**Realism note.** The critical path is recruiting the curator, assessors and adjudicators by day 3, and adjudication on days 7–11 (about 12–15 hours per adjudicator, estimated). If recruiting fails, run the study as a feasibility dry run (T criteria only). Don't use S or D results from an unblinded run for the investment decision (protocol §15).

## 4. Decisions needed from the author before day 3

1. Approve or correct the codebook definitions of D2, D5, D6 and D7.
2. Decide whether arm G is included. It is strongly recommended: without it, the framework's contribution can't be separated from the effect of any structured prompt.
3. Name the curator, the adjudicators and the human assessor(s), all independent of the author.
4. Choose the exact OpenAI and Anthropic models and fix the cost limit per case.
5. Approve the outreach to the five organisations and the disclosure wording.
6. Decide whether to buy Decision Lab access for the hands-on trial and arm DL. Send public documents only: no data policy was found.

## 5. Budget lines [estimates to fill]

| Item | Estimate |
|---|---|
| Adjudicator and assessor honoraria | [TO FILL] |
| API usage (7 arms × 15 cases + repeats + development) | [TO FILL after the development-case runs] |
| Decision Lab subscription (reportedly about $10–30 per month, unverified) | [CHECK] |
| OSF registration | Free |

## 6. What this programme cannot show

- General validity: 15 cases give effect estimates and reliability data, not proof.
- Long-run commercial demand: five interviews give signals, not market size.
- That the framework is philosophically correct: only that its operationalisation does or doesn't produce confirmed findings.
