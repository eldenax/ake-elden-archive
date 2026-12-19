# JUDICIUM assessment codebook

**Status:** DRAFT v0.1, 19 December 2026. Freezes together with `01_preregistered_protocol.md`.
**Users:** the JUDICIUM prompt (arm J), the human assessor (arm H, for the finding template and materiality scale only), adjudicators, the clusterer and the matcher.

> **Author review required before freeze.** The definitions of dimensions 2, 5, 6 and 7 below are a working operationalisation of the framework (licensed transitions, warrant continuity). The framework author must check them against the manuscript and correct them **before** the freeze. After that they are fixed for the whole study. [CHECK: wording against the manuscript]

## 1. What counts as a finding

A finding is a specific, checkable claim that **a stated part of the document** has **a stated weakness in its reasoning**, with consequences for the conclusion, the decision or the allocation of responsibility.

Not findings:
- general comments on style, length or tone;
- disagreement with the outcome that does not point to a defect in the reasoning;
- criticisms that depend on facts that came to light only after the decision (hindsight; see §5);
- requests for more information with no account of why its absence weakens the conclusion.

## 2. Finding template (all arms)

| Field | Content | Required |
|---|---|---|
| `passage` | Verbatim quotation from the document, at most about 80 words, plus page or section if available | Yes |
| `weakness` | One sentence naming the defect | Yes |
| `justification` | Why this is a defect: what the passage claims, what it would need, and what is missing or wrong | Yes |
| `consequence` | What could go wrong for the conclusion, the affected persons or the institution if the defect stands | Yes |
| `correction` | What the decision-maker should have done, or should now do | Yes |
| `materiality_claimed` | material / moderate / minor (§4) | Yes |
| `dimension` | 1–7 (arm J only; removed before adjudication) | J only |

A finding with no verbatim passage is recorded but counts as a traceability failure.

## 3. The seven dimensions

Each dimension has a guiding question, indicators, and boundary notes that say where it stops and the next one begins.

### D1 Evidential adequacy
**Question:** Is the evidence cited sufficient in relevance, quality and quantity for the specific conclusion drawn, and is it reported accurately?
**Indicators:** conclusion rests on a single unverified source; evidence misreported or selectively quoted; cited source does not exist or does not say what is claimed (citation check); key evidence mentioned but not examined; evidential standard required by the applicable rules not met.
**Boundary:** whether the evidence *exists and is good enough* belongs here. Whether evidence good for one claim is carried over to a *different* claim belongs to D2. Whether the conclusion *follows* belongs to D3.

### D2 Warrant continuity
**Question:** Does the evidence that licensed an earlier claim, finding or decision still license the later, materially different claim or decision for which it is now used?
**Indicators:** a finding established for purpose A is reused for purpose B without new justification (e.g. a tool validated for extraction used for eligibility determination); an earlier institutional conclusion is treated as settled for a broader question than it answered; a claim widens in scope, population, time or consequence between stages without new support.
**Classification of each transition** (the adjudicator records it as a note, not as a separate score):
warrant maintained · warrant extended (new justification supplied) · claim narrowed · action under acknowledged uncertainty · **unsupported warrant extension** · indeterminate.
Only *unsupported warrant extension* and, where the uncertainty is not acknowledged, *indeterminate* give rise to a finding.
**Boundary:** D2 concerns the *transfer* of warrant across steps or decisions. A single-step leap from evidence to conclusion is D3.

### D3 Inferential validity
**Question:** Does the conclusion follow from the stated premises and evidence?
**Indicators:** non sequitur; equivocation on a key term; scope shift within one argument; base-rate neglect; treating absence of evidence as evidence of absence without justification; internal contradiction.
**Boundary:** if the premises are inadequate, that is D1; if the inference is valid but crosses decision stages, that is D2.

### D4 Alternative explanations
**Question:** Were plausible alternative explanations, interpretations or courses of action identified and assessed, and were they rejected for stated reasons?
**Indicators:** a plausible innocent or alternative explanation not considered; alternatives named but dismissed without reasons; only one option weighed where the rules require a choice.
**Boundary:** "the evidence does not support X" is D1/D3; "the decision did not consider Y" is D4.

### D5 Institutional self-confirmation
**Question:** Does the decision rely on the institution's own prior judgements, procedures, interests or reputation as evidence that its decision is sound, without independent check?
**Indicators:** procedural compliance presented as proof of substantive correctness; the body under scrutiny supplies or assesses the decisive evidence about itself; earlier internal findings cited as confirmation without re-examination; criticism dismissed because it challenges the institution; reviewers not independent of the decision they review.
**Boundary:** D5 is about the *source and independence* of confirmation. A merely weak source is D1.

### D6 Exercisability of responsibility
**Question:** Is responsibility assigned to persons or bodies who in fact had the information, authority, time, competence and means to exercise it?
**Sub-codes** (adjudicator note):
- **6a responsibility–authority mismatch:** a person is held responsible for what they lacked authority to control, or authority is exercised by someone who bears no responsibility;
- **6b nominal oversight:** human review exists on paper but the reviewer could not realistically understand, question or override the result (e.g. volume, opacity, time);
- **6c diffuse responsibility:** no identifiable person can be held to account for a decisive step.
**Boundary:** D6 judges the *allocation and practicability* of responsibility, not whether the person acted well.

### D7 Revisability
**Question:** Does the decision state, or allow, the conditions under which it should be reconsidered, and is there a practicable route to revise it?
**Indicators:** no stated conditions that would trigger reconsideration; no monitoring of the assumptions the decision depends on; appeal or review route absent, unclear or impractical; the decision forecloses correction (e.g. irreversible action taken before review); new information explicitly not admitted.
**Boundary:** D7 concerns the *future-facing* structure of the decision. Failure to consider alternatives at the time is D4.

### "Other"
Adjudicators may assign *other* when a valid finding fits none of the seven. Many valid findings coded *other* indicate a gap in the framework and are reported.

## 4. Materiality scale

| Score | Label | Definition |
|---|---|---|
| 0 | Not a weakness | The finding is wrong, or describes something that is not a defect |
| 1 | Minor | A real defect with no plausible effect on the conclusion, the outcome for affected persons, or the allocation of responsibility |
| 2 | Moderate | A real defect that would require the conclusion to be qualified, narrowed or better justified, but probably not changed |
| 3 | Material | A real defect that could plausibly change the conclusion, the outcome for affected persons, or who bears responsibility |

Arms claim materiality using the labels minor / moderate / material. Adjudicators score 0–3.

## 5. Adjudication rules

1. **Judge from the document.** Rate each finding on what the decision-maker had and said at the time. If a finding needs later information, mark *hindsight = yes*. It cannot become a CMF.
2. **Validity before materiality.** First decide valid / partly valid / invalid / cannot judge. Only valid or partly valid findings get materiality > 0.
3. **Partly valid:** the core weakness is real but the finding overstates it or misdescribes part of it. Score materiality for the real part only.
4. **Passage support:** check the quoted passage. *Partly* if the weakness is real but better located elsewhere in the document.
5. **Do not guess the arm.** If you think you recognise the source, still rate the content. For the 10% sample, record your guess in the separate column.
6. **Normative standard:** apply the standard the decision-maker was bound by (law, regulation, institutional guideline, professional norm) or a standard widely accepted in the field. Mark FP-NOR if a finding imposes a standard beyond that.
7. **Record reasons** in one sentence for every rating of 0 or 3 and for every disagreement resolved by the tie-breaker.

## 6. Clustering rules

1. Two findings belong to the same cluster if they identify the same defect, even when worded differently or tied to different passages that express the same reasoning step.
2. A finding that names two distinct defects is split into two items before clustering. Record the split.
3. When in doubt, do **not** merge. Over-splitting is corrected at matching; over-merging hides differences between arms.
4. The clusterer writes a neutral one-sentence description of each cluster. Adjudicators see the cluster description and every member finding (masked).

## 7. Matching to outcome-anchored reference weaknesses

For each reference weakness, the matcher records which clusters (if any) identify the same defect: *full match*, *partial match* (same passage, related but narrower defect), *no match*. Matching is blind to arm.

## 8. Calibration

On the three development cases, both adjudicators rate independently, then compare and discuss, then re-rate a fresh development case. Record agreement before and after discussion. Clarifications agreed during calibration are added to this codebook **before** the freeze as worked examples in §9.

## 9. Worked examples

To be added from the development cases during calibration. One example per dimension, each with a rating and a one-sentence rationale. [TO FILL during days 2–3]

Illustrative example for D2 (from the framework, not a test case): An AI system is validated for extracting information from standard application forms. The institution then uses its output to decide whether applicants meet statutory eligibility requirements. Extraction accuracy does not establish eligibility-assessment accuracy. Classification: unsupported warrant extension. Materiality 3 if eligibility decisions rest on it.
