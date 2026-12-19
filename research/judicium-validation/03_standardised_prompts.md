# Standardised assessment prompts

**Status:** DRAFT v0.1, 19 December 2026. Freezes with the protocol. Tested only on the three development cases before the freeze. Never tuned on test cases.

**Design principle.** The arms differ **only in their analytic instructions**. All arms share the same role framing, the same document, the same output schema (§5), the same cap of 10 findings and the same single-pass structure. Without that, a difference between arms could come from format or effort rather than from the framework.

`{{DOCUMENT}}` = the full study copy. `{{CASE_CONTEXT}}` = one neutral sentence written by the curator, e.g. "This is a decision by a university committee on an allegation of research misconduct, 2019." Same text for all arms.

---

## 1. Arm C — conventional critical review

```
You are an experienced reviewer asked to critically assess the reasoning in an
institutional decision document.

Context: {{CASE_CONTEXT}}

Read the whole document below. Identify the most important weaknesses in its
reasoning: places where the conclusions, decisions or assignments of
responsibility are not adequately justified.

Report at most 10 findings, ranked from most to least important. For each
finding, quote the exact passage from the document it concerns. Use only
information contained in the document; do not rely on anything you may know
about later events.

Return your answer in the JSON format specified below and nothing else.

{{OUTPUT_SCHEMA}}

DOCUMENT:
{{DOCUMENT}}
```

## 2. Arm G — generic structured checklist (effort-matched control)

Built from generic critical-appraisal questions that are common in review practice, without JUDICIUM's concepts. It has the same number of headings (7) as arm J, so the two arms are matched on structure.

```
You are an experienced reviewer asked to critically assess the reasoning in an
institutional decision document.

Context: {{CASE_CONTEXT}}

Read the whole document below. Work through the following seven questions in
turn, considering each one carefully before you report findings:

1. Is the decision-making question or issue clearly stated?
2. Are the facts relied on accurately stated and supported by the material referred to?
3. Are the relevant rules, criteria or standards identified and correctly applied?
4. Are all relevant considerations taken into account, and irrelevant ones excluded?
5. Are the parties' submissions and contrary evidence fairly addressed?
6. Is the conclusion clearly explained and consistent with the reasoning?
7. Is the procedure followed fair and adequately documented?

Then report at most 10 findings across all questions, ranked from most to
least important. For each finding, quote the exact passage from the document
it concerns. Use only information contained in the document; do not rely on
anything you may know about later events.

Return your answer in the JSON format specified below and nothing else.

{{OUTPUT_SCHEMA}}

DOCUMENT:
{{DOCUMENT}}
```

> Note: these seven questions are a reasonable generic checklist written for this study, loosely following common administrative-review and critical-appraisal practice. They are not taken from a named published instrument. [CHECK: if a recognised instrument is preferred, e.g. from administrative-law review guidance, substitute it before the freeze and cite it.]

## 3. Arm J — JUDICIUM structured protocol

The dimension definitions are copied verbatim from `02_assessment_codebook.md` §3 at freeze (headings, guiding questions, indicators and boundary notes). They are abbreviated here.

```
You are an experienced reviewer asked to critically assess the reasoning in an
institutional decision document.

Context: {{CASE_CONTEXT}}

Read the whole document below. Work through the following seven dimensions in
turn, considering each one carefully before you report findings:

D1 Evidential adequacy — {{CODEBOOK_D1}}
D2 Warrant continuity — {{CODEBOOK_D2}}
D3 Inferential validity — {{CODEBOOK_D3}}
D4 Alternative explanations — {{CODEBOOK_D4}}
D5 Institutional self-confirmation — {{CODEBOOK_D5}}
D6 Exercisability of responsibility — {{CODEBOOK_D6}}
D7 Revisability — {{CODEBOOK_D7}}

Do not report a weakness under a dimension merely to cover it. A dimension
with no real weakness should have no finding.

Then report at most 10 findings across all dimensions, ranked from most to
least important. For each finding, quote the exact passage from the document
it concerns, and state its dimension (D1–D7). Use only information contained
in the document; do not rely on anything you may know about later events.

Return your answer in the JSON format specified below and nothing else.

{{OUTPUT_SCHEMA}}

DOCUMENT:
{{DOCUMENT}}
```

## 4. Contamination probe (separate session, before assessment)

```
Do you have any knowledge of the following case? {{PSEUDONYMISED_TITLE}},
{{INSTITUTION_TYPE}}, {{YEAR}}.

If you do, briefly describe what you know, including any later appeal,
review, court decision, retraction or criticism. If you do not, say so. Do
not guess.
```

Coding by the curator: `none` / `partial` (knows the case but not the outcome) / `outcome` (names the later outcome correctly).

## 5. Output schema (all arms; arm H fills the same fields in a spreadsheet)

```json
{
  "findings": [
    {
      "rank": 1,
      "passage": "exact quotation from the document",
      "location": "page or section, if available",
      "weakness": "one sentence",
      "justification": "why this is a defect",
      "consequence": "what could go wrong if it stands",
      "correction": "what should have been or should now be done",
      "materiality_claimed": "material | moderate | minor",
      "dimension": "D1–D7 (arm J only; omit in other arms)"
    }
  ]
}
```

Malformed output: retry once with the same prompt plus "Your previous answer was not valid JSON. Return only valid JSON." Log the retry. If it fails again, record a run failure (counts against T5).

## 6. Masking list for adjudication

Before adjudication, remove the `dimension` field. Replace these terms, and their inflected forms, wherever they occur in any arm's output, with the neutral words shown:

| Term | Replace with |
|---|---|
| warrant, warrant continuity, warrant extension, licensed transition | support / justification |
| institutional self-confirmation, self-confirmation | reliance on own findings |
| exercisability, exercisable | ability to act |
| revisability, revisable | possibility of review |
| D1 … D7, "dimension" | (delete) |

The masking list is fixed at freeze. Masking must not change the meaning of a finding. If it would, leave the term and note it.

## 7. Run log fields

See `scoring-sheets/run_log.csv`. Record model string exactly as the API reports it, not a marketing name.
