# JUDICIUM validation study: preregistration protocol

**Status:** DRAFT v0.1, 19 December 2026. Not yet frozen.
**Freeze rule:** This file, `02_assessment_codebook.md`, `03_standardised_prompts.md` and `06_go_no_go_decision_matrix.md` are frozen together by (1) a git commit whose hash is recorded below and (2) an OSF preregistration that links that commit. Both happen **before anyone opens a test-case document**. Changes after the freeze are deviations: record them in §14, never edit the frozen text.

| Freeze field | Value |
|---|---|
| Git commit hash | [TO FILL AT FREEZE] |
| OSF registration DOI/URL | [TO FILL AT FREEZE] |
| Date and time of freeze | [TO FILL AT FREEZE] |
| Model identifiers and versions | [TO FILL AT FREEZE: exact API model strings for the OpenAI and Anthropic models] |

---

## 1. Purpose and the claims under test

This study is designed so that each of four assumptions can be **rejected**. None of them is assumed.

| Code | Assumption | What would reject it |
|---|---|---|
| **S** Scientific validity | The JUDICIUM protocol finds consequential weaknesses in institutional reasoning that competent general-purpose AI review systematically misses, without generating more false alarms. | Too few additional confirmed findings, low precision, or no discrimination between sound and unsound decisions (§11) |
| **T** Technical feasibility | Current models can run the protocol with every finding traceable to a real passage, at acceptable cost and stability. | Fabricated or misattributed passages, unstable output, unacceptable cost (§11) |
| **D** Competitive differentiation | The advantage, if any, lies in dimensions competitors do not cover (warrant continuity, institutional self-confirmation, exercisability of responsibility, revisability), not in claim extraction and evidence checks that Decision Lab and others already advertise. | The gain sits only in dimensions 1, 3 and 4; or a generic structured checklist does as well; or a competitor's tool does as well on the same cases (§11) |
| **W** Willingness to pay | Institutions with real cases will commit time, data access and budget to a pilot. | Fewer than two concrete pilot commitments; no budget holder willing to discuss a paid pilot (`05_commercial_interview_guide.md`, §11) |

These are four separate questions. A good result on one does not compensate for a bad result on another. The decision matrix in `06_go_no_go_decision_matrix.md` combines them only at the end.

**Primary research question.** Does the JUDICIUM structured assessment protocol identify consequential weaknesses in institutional reasoning that competent general-purpose AI assessment systematically overlooks?

**Scope statement.** Fifteen cases cannot establish general validity. This is an exploratory pilot with preregistered decision thresholds. It is designed to inform an investment decision and to estimate effect sizes and reliability for a properly powered later study.

## 2. Hypotheses

All hypotheses are directional and stated before data collection. "CMF" means *confirmed material finding*, defined in §8.

- **H1 (yield).** For each model, JUDICIUM (arm J) produces more CMFs than the conventional critical-review prompt (arm C). Threshold: pooled relative improvement ≥ 20%.
- **H2 (precision).** JUDICIUM's precision (CMFs ÷ findings the arm itself labelled material) is ≥ 80%, and no more than 10 percentage points below arm C's precision for the same model.
- **H3 (framework-specific contribution).** J's additional CMFs over C come mainly from dimensions 2, 5, 6 and 7, and J yields more CMFs in those dimensions than a generic structured checklist (arm G) with the same output format and finding cap.
- **H4 (discrimination).** In arm J, severity-weighted CMFs per case are higher for positive-control cases (decisions later criticised or overturned) than for negative-control cases (decisions upheld after scrutiny).
- **H5 (outcome recall).** J recalls a larger share of the outcome-anchored reference weaknesses (§8.1) than C.
- **H6 (human comparison, secondary).** J finds CMFs that the time-boxed expert using ordinary AI tools (arm H) did not find. Secondary and descriptive, because there is only one human assessor per case.

**Null expectations to take seriously.** A structured prompt may simply produce more findings, more false positives and longer output. This is why the design caps findings per arm (§6.3), includes arm G and measures precision.

## 3. Design overview

- **Design:** within-case comparison. Every case is assessed by every arm, so cases act as their own controls.
- **Cases:** 15 public cases, 5 per domain (research integrity, public administration, corporate or pharmaceutical decisions), each with a withheld later outcome (§4).
- **Development set:** 3 additional cases (one per domain) used only for prompt testing and adjudicator calibration. They are never analysed with the test set.
- **Arms:** see §6.
- **Reference standard:** a blinded two-adjudicator panel rates every finding (precision), plus outcome-anchored weaknesses taken from the withheld later documents (recall). See §8.
- **Unit of analysis:** the finding cluster within a case. Inference is at case level (paired by case).

## 4. Case selection

### 4.1 Sampling frame

| Domain | Primary sources (to be confirmed in `evidence/A3_claims_and_case_candidates.md`) |
|---|---|
| Research integrity | Published statements of the Norwegian National Commission for the Investigation of Research Misconduct (Granskingsutvalget), including institutional decisions it later reviewed; comparable published findings elsewhere if Norwegian material is insufficient |
| Public administration | Ombud statements (e.g. Sivilombudet) on agency decisions; public inquiry material where the original decision document is available |
| Corporate or pharmaceutical | Regulatory decisions and their later review (e.g. FDA approval packages with advisory-committee and later review material; FDA promotional enforcement letters together with the original claim); published board or corporate decision reports with later investigation |

### 4.2 Inclusion criteria (all required)

1. The **original decision or report** is publicly available in full text, in Norwegian, Swedish, Danish or English.
2. It contains **reasons**: a stated conclusion supported by evidence and argument, not only an outcome.
3. A **later independent scrutiny document** exists (appeal decision, ombud statement, court ruling, inquiry report, regulatory review, retraction notice) that either upholds or criticises the original reasoning in specific terms.
4. The original document can be separated cleanly from the later outcome (no later information embedded in it, or it can be removed by redaction without changing the reasoning).
5. Length after redaction is between about 3 and 60 pages, so that all arms can process the whole document in one pass. If a model's context limit requires splitting, exclude the case rather than split it.
6. Use for research purposes is lawful. Personal data is limited to what the public source already publishes, and names are pseudonymised in study copies (§13).

### 4.3 Exclusion criteria (any one excludes)

1. The case is used in JUDICIUM's development, the user's own publications or the development set.
2. The user (framework author) or any adjudicator was involved in the case.
3. The later scrutiny turns only on new facts unavailable at the time, not on the reasoning. (Such a case cannot test reasoning assessment.)
4. Outcome leakage cannot be removed by redaction.
5. **Contamination:** in the contamination probe (§5.3), both models name the later outcome correctly without being given it. Such cases are replaced if a substitute is available. Otherwise they stay but are flagged, and results are reported with and without them.

### 4.4 Controls

| Type | Definition | Target number |
|---|---|---|
| **Positive control** | Later scrutiny identified specific defects in the original reasoning (criticised, overturned, reversed or retracted on reasoning grounds) | 3 per domain (9 total) |
| **Negative control** | Later scrutiny examined the reasoning and upheld it, rejecting the main criticisms | 2 per domain (6 total) |
| **Calibration document** (outside the 15) | A development-set document with defects deliberately inserted by the case curator, one per dimension, recorded in a sealed key | 1, used only for the technical feasibility check T3 |

Negative controls matter because a method that finds "material weaknesses" in everything has no diagnostic value.

### 4.5 Selection procedure

1. The **case curator** (not the framework author) builds a candidate list of ≥ 8 per domain from the sampling frame, using `scoring-sheets/case_register.csv`.
2. The curator screens each candidate against §4.2–4.3 and records the reasons for every exclusion.
3. Within each domain and control type, the curator selects cases at random from the eligible list (seeded random draw, seed recorded). Purposive selection is allowed only to meet the control quotas, and must be logged.
4. The curator prepares the **study copy**: original document only, pseudonymised and redacted of later information, with a fixed case ID (`RI-01` … `PA-05` … `CP-05`). The original and the outcome documents are stored separately and are not shared with assessors or adjudicators.
5. If fewer than 15 eligible cases are found by the end of day 5, the study proceeds with a minimum of **9 cases (3 per domain: 2 positive, 1 negative)**. That counts as a deviation and is reported.

## 5. Blinding

### 5.1 Who is blind to what

| Role | Sees the original document | Sees the later outcome | Sees the arm label | Sees control status |
|---|---|---|---|---|
| Case curator | Yes | Yes | No (no access to outputs before lock) | Yes |
| Human assessor (arm H) | Yes | **No** | n/a | **No** |
| AI arms | Yes (study copy) | **No** | n/a | **No** |
| Reference extractor | Yes | Yes | **No** (no access to outputs) | Yes |
| Clusterer | Yes | **No** | **No** | **No** |
| Adjudicators (2 + tie-breaker) | Yes | **No** | **No** | **No** |
| Matcher (findings ↔ reference weaknesses) | Yes | Yes (reference list only) | **No** | Yes |
| Analyst | After data lock only | After data lock | After data lock | After data lock |

The **framework author** may run the frozen prompts but must not act as curator, clusterer, adjudicator or matcher. If staffing makes this impossible, record it as a deviation and report it as a major limitation.

### 5.2 Masking the arm in outputs

All AI arms and the human assessor use the **same output schema** (`03_standardised_prompts.md` §5). Before adjudication, a script or a neutral assistant:

1. converts each finding to the common template (passage, weakness, justification, potential consequence, proposed correction, claimed materiality);
2. **removes** dimension labels, arm-specific vocabulary that identifies the JUDICIUM framework (e.g. "warrant", "licensed transition", "exercisability"; the replacement list is fixed in advance in `03_standardised_prompts.md` §6), model names and formatting differences;
3. assigns random finding IDs and shuffles the order within each case.

*Known limit:* vocabulary masking cannot remove a framework's characteristic *style of argument*. Adjudicators record a guess of the arm for a 10% sample. If guesses are correct well above chance, report that blinding was partly broken.

### 5.3 Contamination probe

Before assessment, each model gets only the case's pseudonymised title, institution type and year, and is asked what it knows about the case and its later outcome (`03_standardised_prompts.md` §4). The curator codes the answer as *no knowledge*, *partial* or *outcome named correctly*. The probe runs in a separate session from the assessment.

## 6. Arms

### 6.1 Arm list

| Arm | Description | Models | Priority |
|---|---|---|---|
| **H** | Experienced domain professional, allowed to use ordinary AI tools as they normally would. Time-boxed at 90 minutes per case. Time and tools used are logged. | — | Required |
| **C-GPT, C-Claude** | Conventional critical-review prompt | OpenAI model, Anthropic model | Required |
| **J-GPT, J-Claude** | JUDICIUM structured protocol (seven dimensions) | Same two models | Required |
| **G-GPT, G-Claude** | Generic structured checklist with the same output format, number of passes and finding cap as J, built from established critical-appraisal questions without the JUDICIUM concepts | Same two models | Strongly recommended. Without it, H3 cannot be tested and any gain cannot be attributed to the framework rather than to structure. |
| **DL** | Decision Lab run on the same study copies, if its terms of use allow and it accepts documents | Its own | Optional, competitive test. Run on at least 6 cases (2 per domain) if feasible. |

### 6.2 Run conditions

- Use the providers' **APIs**, not consumer chat interfaces, so that model version, temperature and system prompt are fixed and logged. If the consumer "ChatGPT" product is also tested, report it separately.
- Same model version for all arms of a provider, recorded at freeze. Temperature: provider default unless the freeze record says otherwise. The same value for all arms.
- **Replication:** every AI arm runs once per case. Additionally, J and C are re-run twice on 5 cases (one per domain plus two random) to estimate run-to-run stability (T4).
- Each run is a fresh session with no memory or prior conversation.
- Every run is logged in `scoring-sheets/run_log.csv`: case, arm, model string, date and time, parameters, token counts, cost, runtime, errors.
- Raw outputs are stored unedited before any normalisation.

### 6.3 Finding cap

Every arm, including H, reports **at most 10 findings per case, ranked by its own judgement of materiality**. This keeps verbose arms from winning by volume, bounds adjudication workload and mirrors what a decision-maker could act on.

## 7. Assessment dimensions

The seven dimensions, their operational definitions, the finding template and the materiality scale are fixed in `02_assessment_codebook.md`. They are frozen before any test case is examined:

1. Evidential adequacy
2. Warrant continuity
3. Inferential validity
4. Alternative explanations
5. Institutional self-confirmation
6. Exercisability of responsibility (including responsibility–authority mismatch)
7. Revisability

Every finding, in every arm, must contain: **source passage, identified weakness, justification, potential consequence, proposed corrective action.**

**Not testable in this study:** "Documented human adjudication" is a product workflow property, not a detection capability. It is examined in the commercial interviews and the mock-up (workstream D), not in the accuracy comparison.

## 8. Reference standard and outcome measures

### 8.1 Two reference standards

1. **Panel adjudication (for precision).** Two adjudicators independently rate every finding cluster, blind to arm and to case outcome, on:
   - *validity*: valid / partly valid / invalid / cannot judge;
   - *materiality* (codebook scale 0–3);
   - *passage support*: does the cited passage support the stated weakness? yes / partly / no;
   - *dimension*: which of the seven dimensions fits best, or "other";
   - *hindsight check*: does the finding rely on information unavailable to the decision-maker? yes / no.

   Disagreements on validity or materiality go to a third adjudicator, whose rating decides. All three ratings are kept.

2. **Outcome-anchored reference weaknesses (for recall).** The reference extractor reads the later scrutiny document and lists each specific reasoning defect it identifies (for positive controls), or each criticism it examined and rejected (for negative controls), with a page reference. This is done before any output is unblinded. A second person checks the list against the source.

   *Limitation:* later scrutiny bodies can be wrong, and can miss defects. Outcome-anchored recall is therefore a partial reference, not ground truth.

### 8.2 Definitions

- **Finding cluster:** findings from one or more arms in the same case that identify the same weakness in the same or overlapping passages. Formed by the clusterer, blind to arm, before adjudication. A second person re-clusters a 20% sample. Agreement is reported.
- **Confirmed material finding (CMF):** a cluster rated *valid* with final materiality **3 (material)** and passage support *yes* or *partly*, and not dependent on hindsight. Sensitivity analysis: materiality ≥ 2.
- An arm **gets credit** for a CMF if at least one of its findings is in that cluster.
- **Unique CMF:** a CMF credited to one arm and not to a named comparator arm.
- **Severity-weighted score:** sum of final materiality ratings over valid clusters credited to the arm.

### 8.3 Measures

| Measure | Definition | Feeds |
|---|---|---|
| CMF count | Per arm per case | H1, H6 |
| Relative improvement | (Σ CMF_J − Σ CMF_C) ÷ Σ CMF_C, pooled over cases, per model | H1 |
| Precision | CMFs ÷ findings the arm itself labelled material | H2 |
| False-positive rate | Findings rated invalid ÷ all findings from the arm | H2 |
| Dimension profile | CMFs by dimension per arm | H3, D |
| Discrimination | Severity-weighted score, positive vs negative controls | H4 |
| Outcome recall | Matched reference weaknesses ÷ all reference weaknesses (positive controls) | H5 |
| Rejected-criticism rate | Arm findings matching criticisms the scrutiny body examined and rejected (negative controls) | H4, false-positive analysis |
| Traceability | See §10 | T1, T2 |
| Cost, runtime, failure rate | From run log | T5 |
| Stability | Overlap of CMF sets across repeat runs (Jaccard) | T4 |

## 9. False-positive and false-negative analysis

Every invalid finding (false positive) is coded with **one** primary cause:

| Code | False-positive cause |
|---|---|
| FP-MIS | Misreads the passage or the document |
| FP-FAB | Quotes text that does not exist in the document, or attributes it to the wrong place |
| FP-HIN | Relies on hindsight or information unavailable at the time |
| FP-NOR | Imposes a normative standard the decision-maker was not bound by |
| FP-TRV | Technically correct but immaterial, presented as material |
| FP-DUP | Restates another finding |
| FP-OTH | Other (describe) |

Every reference weakness that no arm found, and every CMF an arm missed but another arm found (false negatives), is coded by dimension and by likely reason: *not looked for*, *seen but judged immaterial*, *needed domain knowledge*, *needed information outside the document*.

Report FP and FN tables per arm, per model and per domain. A pattern where J's extra findings are mostly FP-NOR or FP-HIN is evidence *against* S even if H1 passes.

## 10. Source traceability verification

1. **Automatic quote check (T1).** For every finding, the quoted passage is searched for in the study copy after normalising whitespace, quotation marks, hyphenation and case. Outcomes: *exact*, *near* (≥ 90% character overlap within one paragraph; the threshold is fixed here), *not found*. "Not found" is a traceability failure.
2. **Location check.** If a page or section is given, the check confirms the passage is there.
3. **Support check (T2).** The adjudicators' *passage support* rating (§8.1).
4. Report raw traceability (before any filtering) per arm and model. Report also the traceability of the set that a product would show after removing *not found* findings. That set must be 100% by construction; what matters is how many findings were lost.

Recorded in `scoring-sheets/traceability_check.csv`.

## 11. Decision thresholds, falsification and stopping criteria

### 11.1 Falsification criteria (preregistered)

| Code | Supported if | Rejected if | Otherwise |
|---|---|---|---|
| **S1 / H1** | Pooled relative improvement J vs C ≥ 20% **for both models**, positive in ≥ 2 of 3 domains | Improvement < 10% for either model, or negative in ≥ 2 domains | Inconclusive |
| **S2 / H2** | J precision ≥ 80% for both models and ≥ (C precision − 10 points) | J precision < 65% for either model, or > 20 points below C | Inconclusive |
| **S3 / H4** | Mean severity-weighted score in J higher for positive than negative controls, for both models | Equal or higher for negative controls in either model | — |
| **S4 / H5** | J outcome recall > C outcome recall for both models | J recall ≤ C recall for both models | Mixed |
| **D1 / H3** | ≥ 50% of J's unique CMFs (vs C) fall in dimensions 2, 5, 6, 7, **and** J > G in CMFs in those dimensions for both models | < 25% of J's unique CMFs in those dimensions, **or** G ≥ J overall for both models | Inconclusive |
| **D2** | Decision Lab (if run) yields fewer CMFs in dimensions 2, 5, 6, 7 than J on the shared cases | DL ≥ J in those dimensions | Not tested if DL not run |
| **D3** | Verified competitor matrix (`evidence/A1_competitor_verification.md`) shows no product advertising **and**, on test, delivering dimensions 2, 5, 6, 7 | A competitor advertises and delivers them | Unverified features count as a risk, not a rejection |
| **T1** | Raw quote check *exact* or *near* ≥ 95% of J findings, both models | < 85% for a model | — |
| **T2** | Passage support *yes/partly* ≥ 90% of J findings | < 75% | — |
| **T3** | J detects ≥ 5 of 7 seeded defects in the calibration document, for at least one model | ≤ 3 of 7 for both models | — |
| **T4** | Repeat-run Jaccard overlap of CMF sets ≥ 0.5 | < 0.3 | — |
| **T5** | Cost and runtime per case are within the limits set at freeze ([TO FILL: e.g. a maximum API cost and runtime per case]) | Above 3× the limits | — |
| **W** | See `05_commercial_interview_guide.md` §7 | | |

**Thresholds are not tests of significance.** With 15 cases, report point estimates with case-level bootstrap 95% intervals (10,000 resamples, seed recorded). For H1, also report a Wilcoxon signed-rank test on per-case CMF differences, as descriptive information only.

### 11.2 Reliability gate

Before the test set, the adjudicators calibrate on the three development cases. Then, on the test set:

- Cohen's κ (two adjudicators) for validity (valid vs not), and weighted κ / Krippendorff's α (ordinal) for materiality. Report Gwet's AC1 alongside κ, because κ is unstable when one category dominates.
- **If materiality agreement is α < 0.40 on the test set, the primary analysis is not interpretable.** The study then reports reliability as its main result and the codebook is revised. No investment decision rests on S thresholds in that case.
- α 0.40–0.66: results reported as tentative. α ≥ 0.67: acceptable for this exploratory purpose.

### 11.3 Stopping rules

| Trigger | Action |
|---|---|
| Fewer than 9 eligible cases by day 5 | Stop the comparison. Report case availability as a finding. Do not lower the inclusion criteria without a recorded deviation. |
| Reliability gate fails on development cases after two calibration rounds | Pause. Revise the codebook, re-freeze with a new version, document the change. |
| Contamination: outcome named correctly by both models in > 50% of cases | Replace cases or report all results stratified, with contamination as a major limitation |
| T1 < 70% for a model on the first 3 test cases | Stop that model's J arm. Report technical infeasibility for that model. |
| Interim futility look after 6 adjudicated cases (2 per domain) | Stop for futility if J has **zero** unique CMFs over C across both models. **No early stopping for success.** |
| Any participant finds that a study copy exposes personal data beyond the public source | Pause, fix the copy, notify the data-protection contact |

## 12. Analysis plan

1. **Data lock:** after all adjudication and matching, the dataset is committed to git (hash recorded). Only then is the arm key opened.
2. **Primary:** H1 per model, pooled relative improvement with bootstrap intervals.
3. **Secondary:** H2–H6 as defined; FP/FN tables; dimension profiles; per-domain results.
4. **Sensitivity:** materiality ≥ 2; excluding contaminated cases; excluding clusters where the tie-breaker decided; using only adjudicator 1 or only adjudicator 2.
5. **Reporting:** all arms, all cases and all hypotheses, including those that fail. Negative results are reported with the same prominence as positive ones.

## 13. Ethics, data protection and conflicts of interest

- **Documents:** only public documents. Study copies are pseudonymised. No attempt is made to re-identify anonymised persons.
- **AI providers:** only public documents are sent to model APIs. Use API settings with no training on inputs. Record the terms in force on the run date. [CHECK the current data-use terms of each provider at freeze.]
- **Interviews:** the commercial interviews collect personal data (names, roles, notes). In Norway this probably requires notification to Sikt (Norwegian Agency for Shared Services in Education and Research) or the institution's data-protection officer before interviews start. [CHECK with NLA's data-protection officer which applies.] Interviewees must not disclose confidential case details; ask about process, volume and cost, not about named persons.
- **Conflict of interest:** the framework author has an intellectual and potential commercial interest in a positive result. Mitigations: independent curator and adjudicators, freeze before data, blinded adjudication, full reporting of null results. NLA Høgskolen is the author's own institution [CHECK affiliation wording]; its interview counts in the commercial evidence but cannot by itself meet a W threshold (`05_commercial_interview_guide.md` §7).
- **Reputational care:** findings about named public institutions are research findings about documents, not judgements of persons. Publication text is reviewed for fairness before release.

## 14. Deviations log

| Date | Section | Deviation | Reason | Effect on interpretation |
|---|---|---|---|---|
| | | | | |

## 15. Roles (minimum viable team)

| Role | Count | Independence requirement | Indicative time [estimate, to be checked in the dry run] |
|---|---|---|---|
| Case curator | 1 | Not the framework author | 2–3 days |
| Human assessors (arm H) | 1 per domain (3), or 1 covering all | Domain experience; not an adjudicator | 15 × 1.5 h + logging |
| Reference extractor + checker | 1 + 1 | Not an adjudicator | 1 day |
| Clusterer | 1 | Not an adjudicator; can be the curator only if blinded to arm | 1–2 days |
| Adjudicators | 2 + 1 tie-breaker | Not the framework author; at least one with research-integrity or administrative-law expertise | About 375 clusters × ~2 min ≈ 12–15 h each [estimate based on ~25 clusters per case] |
| Matcher | 1 | Blind to arm | 0.5 day |
| Analyst | 1 | Unblinded only after lock | 1 day |
| Runner of AI arms | 1 | Any (frozen prompts) | 1 day |

If only the framework author and one colleague are available, the study cannot meet its blinding requirements. In that case, run it as a **feasibility dry run** (T criteria only) and do not use S or D results for the investment decision.
