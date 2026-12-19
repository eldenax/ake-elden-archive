# A1 — Competitor verification for JUDICIUM

Workstream A (competitive verification), first pass. Compiled 19 December 2026.

## 1. Method and limits (read first)

- **Goal.** Check whether Decision Lab (The Prompt Index) and other products already advertise JUDICIUM's six downstream capabilities: (a) warrant continuity across successive decisions, (b) institutional self-confirmation, (c) responsibility–authority mismatch, (d) exercisability of responsibility, (e) explicit conditions requiring reconsideration/revisability, (f) documented human adjudication of each finding.
- **Tools.** Direct page fetches (WebFetch, and curl through the session proxy) and web search (search-engine result summaries).
- **The main limit.** The session's network blocked every vendor page tried (see §2). **No primary page was read in this session.** Everything below comes from search-result summaries. A search summary is written by the search tool. It may paraphrase, and text in quotation marks may or may not be verbatim page text. Every product claim below is therefore tagged **[UNVERIFIED: search snippet only]**, and quotation marks mark text that the search summary presented as a quotation, not text checked on the page.
- **Vendor claim vs demonstrated capability.** No independent test, benchmark or validation of any product in this file was found. Every capability listed is, at best, a **vendor marketing claim seen through a search summary**.
- **Absence.** "No mention found" means the searches run here did not surface it. It is not evidence that the product lacks the capability. Following the session rules, after the first blocked hosts no further vendor hosts were probed.
- **Search queries run** (WebSearch, 19 Dec 2026): `"Decision Lab" thepromptindex`; `thepromptindex Decision Lab claim-source matrix assumptions gaps risks unsupported conclusions export`; `"Decision Lab" "Prompt Index" evidence-to-decision brief verbatim quotes privacy model`; `The Prompt Index founder operator company`; `thepromptindex upgrade Basic Pro price Decision Lab analyses per month`; `Diligent "AI Board Member" capabilities…`; `Cloverpop decision record fields…`; `Veeva PromoMats AI claim substantiation MLR…`; `Veeva "Falcon MLR" agentic review…`; `TrueStandard "AI Red Team"…`; `truestandard.ai red team plan argument`; `DeskTheory "pressure-test" decisions with AI workflow`; `decision assurance software AI audit reasoning…`; `AI tool audit report reasoning "unsupported conclusions"…`; `"decision defensibility" AI tool…`; `AI tool detects circular reasoning institution relies on its own prior findings…`; `Kialo Argdown Rationale argument mapping AI features 2026…`; `software "responsibility" "authority" mismatch accountability…`; `Cardinal AI Systems "Decision Evidence Assessment"`; `AI tool critique board paper reasoning assumptions…`; `AI review research misconduct investigation report reasoning tool…`; `Board Intelligence Lucia AI board paper review…`.

## 2. Access log

| URL | Method | Result |
|---|---|---|
| https://www.thepromptindex.com/decision-lab/ | WebFetch | **[BLOCKED: host refused]** (DNS not resolvable in session = host not allowed) |
| https://www.thepromptindex.com/decision-lab/ | curl via proxy | **[BLOCKED: host refused]** proxy HTTP 403 "network settings don't allow this host" |
| https://thepromptindex.com/decision-lab/ | curl via proxy | **[BLOCKED: host refused]** proxy HTTP 403 |
| https://truestandard.ai/ai-red-team | WebFetch | **[BLOCKED: host refused]** |
| https://desktheory.com/workflows/pressure-test-decisions-with-ai | WebFetch | **[BLOCKED: host refused]** |
| https://www.diligent.com/en-au/solutions/boards-and-governance | WebFetch | **[BLOCKED: host refused]** |
| https://www.cloverpop.com/ | WebFetch | **[BLOCKED: host refused]** |
| thepromptindex.com/upgrade.php, /about, /legal.html; veeva.com; boardintelligence.com; arxiv.org; kialo.com; argdown.org | — | **Not attempted** (session guidance: stop probing hosts after repeated blocks). Seen only as search results. |

To unblock: the session's network allowlist would need `www.thepromptindex.com`, `thepromptindex.com`, `www.veeva.com`, `www.boardintelligence.com`, `www.diligent.com`, `www.cloverpop.com`, `truestandard.ai`, `desktheory.com`, `arxiv.org`. Alternatively a human reads them in a browser (§7).

## 3. Decision Lab — The Prompt Index

Primary page: https://www.thepromptindex.com/decision-lab/ — **[BLOCKED: host refused]**. Search result title: "Decision Lab — AI Evidence-to-Decision Brief Generator".

### 3.1 What it advertises — all [UNVERIFIED: search snippet only]

| Feature asked about | What the search summaries attribute to the vendor page | Status |
|---|---|---|
| Claim extraction | Extracts claims "with verbatim source quotes"; "Every factual claim is pulled out and traced to a verbatim quote from your documents" | Vendor claim, snippet only |
| Traceability to exact source passages | Builds a "claim–source matrix"; each claim "traced to a source passage" | Vendor claim, snippet only |
| Assumptions / gaps / risks | "flags gaps, assumptions, and risks" | Vendor claim, snippet only |
| Unsupported conclusions | "a verification pass that flags overstated or unsupported claims" / "flags anything overstated" | Vendor claim, snippet only. Note: this may check the *brief Decision Lab itself drafts* against the sources ("drafts a brief and checks it"), not the user's own document's reasoning. Must be checked hands-on. |
| Exportable reports | Exports "as PDF and DOCX" | Vendor claim, snippet only |
| Input / grounding | Reads "PDFs, reports, notes and transcripts"; "grounded strictly in your own uploaded documents and does not pull from the open web" | Vendor claim, snippet only |

*Inference:* the product's direction is **document → cited decision brief** (synthesis for a decision-maker), whereas JUDICIUM's direction is **decision/report → audit of its reasoning**. The feature lists overlap; the job may differ. Only a hands-on trial can settle this.

### 3.2 Operator, pricing, form, data, validation, launch — all [UNVERIFIED: search snippet only]

- **Operator.** Search summary of https://www.thepromptindex.com/about and https://www.thepromptindex.com/legal.html: The Prompt Index is run by "Stephen"; legal page names the owner as Stephen James Smith (Steve Smith), operating "as a sole trader under the trading name The Prompt Index". The site is mainly a prompt library plus ~25 AI tools (https://www.thepromptindex.com/ai-toolbox.php). *Inference:* a sole-trader side tool, not an enterprise vendor with procurement, DPA or SLA apparatus. Confirm in browser.
- **Pricing.** **[CONFLICT]** One search summary says Decision Lab is on the Basic and Pro plans, with a (possibly outdated) pricing page listing "8 Analyses/Month" Basic and "25 Analyses/Month" Pro. A second search on https://www.thepromptindex.com/upgrade.php found Basic $9.99/month and Pro $29.99/month but did **not** tie analysis counts to Decision Lab (it tied them to another tool, SignalScope). Treat both as unverified.
- **Product vs prompt/GPT wrapper.** **[NOT FOUND]** No statement on the underlying model or architecture surfaced. *Inference:* a hosted web tool on a prompt-library site, likely built on a third-party LLM API; not confirmed.
- **Data handling.** **[NOT FOUND]** No privacy, retention or training-use statement for Decision Lab surfaced. (A "Decisions Lab" privacy policy at decisionslab.io belongs to an unrelated company, Almita Limited — do not conflate.)
- **Validation evidence.** **[NOT FOUND]** No accuracy study, benchmark or independent review found.
- **Launch date.** **[NOT FOUND]**.
- **Name collisions to avoid:** The Decision Lab (thedecisionlab.com, behavioural-science consultancy), pymc-labs/decision-lab (GitHub agent harness), Decisions Lab (decisionslab.io), a Skool community "Decision Lab". None is the competitor in question.

### 3.3 JUDICIUM capabilities (a)–(f) at Decision Lab

| Capability | Status | Basis |
|---|---|---|
| (a) Warrant continuity across successive decisions | **Unclear** — no mention in any snippet | Page not read |
| (b) Institutional self-confirmation | **Unclear** — no mention | Page not read |
| (c) Responsibility–authority mismatch | **Unclear** — no mention | Page not read |
| (d) Exercisability of responsibility | **Unclear** — no mention | Page not read |
| (e) Conditions requiring reconsideration | **Unclear** — no mention | Page not read |
| (f) Documented human adjudication per finding | **Unclear** — no mention | Page not read |

"Unclear" here, not "No mention": the page could not be read, so absence from search summaries is weak evidence.

## 4. Other products checked

All entries [UNVERIFIED: search snippet only] unless stated.

### 4.1 Diligent — AI Board Member (announced Elevate, April 2026)
Sources (search results only): https://www.cpapracticeadvisor.com/2026/04/23/diligent-debuts-ai-board-member-agentic-grc-workforce-at-elevate-2026/182155/ ; https://finance.yahoo.com/sectors/technology/articles/diligent-unveils-ai-board-member-130000642.html ; https://www.accountingtoday.com/list/diligent-touts-ai-board-member-and-agentic-grc-workforce
- Summaries describe: "instant recall of relevant board materials with expert perspectives", "peer benchmarking, market context, and scenario analysis"; one report says it can help boards "uncover blind spots before major decisions"; joins meetings to "take minutes, assign action items and follow up"; converts board materials into "structured risk items" in a risk register. GA "expected in the fall" 2026; early-access pilots.
- **Does it critique a paper's reasoning?** Still **unconfirmed**. "Uncover blind spots" is the closest phrase; nothing about tracing conclusions to evidence or flagging unsupported inferences surfaced.
- (a)–(e): no mention found. (f): minutes record "decision attribution" (per the earlier market report, also unverified) — that records *who decided*, not *who adjudicated an AI finding*. → Unclear.

### 4.2 Board Intelligence — Lucia / Report Writer
Sources (search results only): https://www.boardintelligence.com/lucia ; https://www.boardintelligence.com/en-us/ai ; https://www.boardintelligence.com/blog/how-to-stress-test-the-assumptions-in-a-board-paper-before-the-meeting
- *Not in the original brief; surfaced in search and arguably closer to JUDICIUM's board use case than Diligent.* Summaries: Lucia "has evolved into our new Report Writer as a Microsoft Add-In"; "Candid analysis… analyzing the degree of candor in your paper"; tells writers when they have "paid more attention to the opportunities than the risks, forgotten to answer key questions, or gotten stuck on backward-looking information"; "every AI output is labelled as a starting point and requires human review before adoption"; "don't use your data for training purposes". A blog post covers using AI to "stress-test the financial assumptions" in a pack.
- *Inference:* this is an **author-side writing-quality coach** for board papers, not an evaluator-side audit of whether conclusions are warranted. Still, it occupies the buyer relationship (company secretaries, boards).
- Claim extraction / traceability: no mention. Unsupported conclusions: Unclear (feedback on missing answers/one-sidedness is adjacent). (a)–(e): no mention. (f): general "requires human review" — not per-finding adjudication → Unclear.

### 4.3 Cloverpop
Sources: https://www.cloverpop.com/ **[BLOCKED]**; commentary only via https://yespress.io/cloverpop (search result).
- Commentary describes noting "the owner, alternatives, assumptions and expected result, then setting a date to return", and a "Decision Bank" recording "rationale, evidence and outcomes". The official field schema was **[NOT FOUND]**.
- *Inference:* if accurate, Cloverpop's "date to return" is a **calendar review prompt**, which partially overlaps (e) but is not the same as stating the *conditions* (evidence changes) that would require reconsideration. It records the decision; it does not audit the reasoning.
- (e): Unclear (partial). Others: no mention.

### 4.4 Veeva PromoMats / Falcon MLR (pharma medical-legal-regulatory review)
Sources (search results only): https://www.veeva.com/products/veeva-falcon-mlr/ ; https://www.veeva.com/blog/reduce-manual-mlr-labor-by-up-to-70-with-agentic-mlr/ ; https://intuitionlabs.ai/articles/automated-compliance-promomats-anchors (third party)
- Summaries: PromoMats links each promotional claim to its supporting reference; reviewer "clicks a claim, lands on the exact passage of the study that supports it" (third-party guide); "Auto-Update Anchors"; when a source changes, teams can "identify materials that use the affected claim and send them for review". Falcon MLR "directly reads source documents like Prescribing Information, SmPC, and clinical references to verify claims and propose reference links", flags risks with evidence, routes "back to PromoMats for final approval", "human experts retain strategic oversight". The 70% figure is "projected… within five years"; "Falcon-Only" autonomous review is aspirational. No independent validation found.
- **Most important nuance for JUDICIUM:** the "if a source changes, find every material using that claim and re-review" mechanism is a **narrow, domain-specific form of (a)/(e)** — claim-level substantiation reuse and change-triggered re-review. It does not test whether evidence for one claim is stretched to license a *materially different* claim, but it is the closest existing operationalisation found.
- Claim extraction: Advertised (snippet). Traceability: Advertised (snippet). Unsupported conclusions: Advertised for promo claims ("when a statement goes too far" suggests an approved claim). (a): Unclear/partial. (e): Unclear/partial (source-change triggers re-review). (f): MLR workflow has formal human approval, but per-finding sign-off for AI flags is not specified → Unclear. (b)–(d): no mention.

### 4.5 TrueStandard "AI Red Team"
- Primary page **[BLOCKED]**. Two searches returned **[NOT FOUND]**: nothing about TrueStandard or "four models attack your plan" surfaced. The earlier market report cited https://truestandard.ai/ai-red-team; that citation cannot be confirmed this session. *Do not rely on it until a human opens the page.*
- Closest found: Suprmind "Red Team Mode" (multi-model; aimed at adversarial testing of AI systems and plans) — https://suprmind.ai/hub/insights/ai-red-teaming-platform.md (search result only). Not further checked.
- All cells: Not checked / Unclear.

### 4.6 DeskTheory pressure-test workflow
- Primary page **[BLOCKED]**; search **[NOT FOUND]**. Earlier report's citation cannot be confirmed.
- Closest found (search results only): Agensi "Decision Pressure Test" skill for Claude Code/Codex — "exposing assumptions, alternatives, reversibility, blast radius, and blocking evidence before commitment" (https://www.agensi.io/skills/decision-pressure-test); similar free prompts/skills (skillsmp.com, thesolocreators.com). *Inference:* confirms the bare critique is a commodity prompt. Reversibility is adjacent to (e).

### 4.7 Argument mapping: Kialo, Argdown, Rationale
Sources (search results only): https://en.wikipedia.org/wiki/Kialo ; https://huggingface.co/blog/ggbetz/argunauts-intro ; https://chrome.google.com/webstore/detail/rationale/bndnccdbfffebclojcbfehijeacpdbme/reviews ; https://dailynous.com/2026/08/17/two-argument-mapping-tools-guest-post/
- Kialo: pro/con debate trees; no 2026 AI feature announcements found. Argdown: open-source argument-map syntax; research LLMs ("Argunauts") trained to produce Argdown — a research artefact, not a product. Rationale: Chrome listing advertises "Identify assumptions" and "Evaluate evidence", manual, no AI claimed there.
- *Inference:* these are manual method tools. They can *represent* any of (a)–(f) if a human builds it, but none operationalises them.
- Claim extraction: Not advertised (manual). Others: Not advertised / no mention.

### 4.8 Research and 2026 near-neighbours (not products)
All search results only; none read.
- **Traceable, machine-checkable RACI for AI lifecycle** — https://arxiv.org/pdf/2612.05774 . Summary: reviewers can test "whether the authority implied by an 'A' assignment matches the decisions a role is expected to answer for", while the paper "does not establish that assigned roles have the authority or resources to act". → Closest academic operationalisation of **(c)**; also points at (d).
- **TechTarget** (https://www.techtarget.com/ai/tip/Who-should-claim-AI-leadership-in-the-enterprise): nominal "in the loop" status offers little protection "if that person lacks time, evidence, or authority to intervene" — the **(d)** concept stated in trade press, not a product.
- **"Escaping the Agreement Trap: Defensibility Signals…"** — https://arxiv.org/pdf/2604.20972 (already in earlier report).
- **Cardinal Decision Evidence Assessment v1.1 (Aug 2026)** — https://www.cardinalaisystems.com/cardinal-decision-evidence-assessment-v1.1.pdf . Summary: asks whether a person's "acceptance, modification, or override of the AI output is recorded with its rationale", a test carrying "disproportionate weight". → Concept of **(f)** as an assessment criterion. A follow-up search for the company returned **[NOT FOUND]**; summary text reportedly garbled. Verify existence before citing.
- **ai-safety-eval-audit-toolkit** (GitHub pilot spec) — https://github.com/chudinwachukwu/ai-safety-eval-audit-toolkit . Second reviewer reconstructs a decision from a structured record "to challenge an unsupported conclusion before sign-off". → Small proposal, relevant to (f) and to JUDICIUM's validation design.
- **RAudit** (arXiv 2601.23133, blind auditing of LLM reasoning incl. circular reasoning) — about model reasoning traces, not institutional decisions. Searches for a tool detecting **(b)** institutional self-confirmation returned **[NOT FOUND]**.
- **Regulatory hook (unverified):** Colorado SB 26-189 (May 2026) reportedly gives consumers a right to "meaningful human review and reconsideration" of adverse automated decisions — relevant to (e)/(f) demand. Verify against the official statute (Workstream A, regulatory sub-task).

## 5. Verified competitor matrix

Legend: **Adv†** = advertised per vendor/third-party text as summarised by search, **not read on the page** [UNVERIFIED: search snippet only]; **Partial†** = a narrower related mechanism advertised (snippet); **Not adv.** = product is manual/the feature is outside its stated scope (snippet); **Unclear** = no mention found, page not read; **Not checked** = no usable information this session. No cell is "Advertised" on the basis of a page actually read, because none could be read.

| Competitor | Claim extraction | Source traceability | Unsupported conclusions | (a) Warrant continuity | (b) Institutional self-confirmation | (c) Resp.–authority mismatch | (d) Exercisability | (e) Reconsideration conditions | (f) Per-finding human adjudication |
|---|---|---|---|---|---|---|---|---|---|
| Decision Lab (The Prompt Index) | Adv† "pulled out and traced to a verbatim quote" | Adv† "claim–source matrix" | Adv† "flags overstated or unsupported claims" (possibly of its own brief) | Unclear | Unclear | Unclear | Unclear | Unclear | Unclear |
| Diligent AI Board Member | Unclear | Unclear | Unclear ("uncover blind spots") | Unclear | Unclear | Unclear | Unclear | Unclear | Unclear (records decision attribution, not finding adjudication) |
| Board Intelligence Report Writer (Lucia) | Unclear | Unclear | Partial† (one-sidedness, unanswered questions) | Unclear | Unclear | Unclear | Unclear | Unclear | Partial† ("requires human review before adoption", not per finding) |
| Cloverpop | Not adv. (decision log) | Unclear | Unclear | Unclear | Unclear | Unclear | Unclear | Partial† ("date to return", commentary only) | Unclear |
| Veeva PromoMats / Falcon MLR | Adv† ("lists claims") | Adv† ("exact passage of the study") | Adv† (promo claims that go "too far") | Partial† (re-review of materials when a source changes) | Unclear | Unclear | Unclear | Partial† (source-change triggers re-review) | Partial† (final approval in PromoMats; per-flag sign-off unspecified) |
| TrueStandard AI Red Team | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked |
| DeskTheory pressure-test | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked | Not checked |
| Agensi Decision Pressure Test (skill) | Unclear | Unclear | Unclear | Unclear | Unclear | Unclear | Unclear | Partial† ("reversibility") | Unclear |
| Kialo / Argdown / Rationale | Not adv. (manual) | Not adv. | Not adv. (manual evaluation) | Not adv. | Not adv. | Not adv. | Not adv. | Not adv. | Not adv. |

## 6. What this means for differentiation

- *Inference:* The coordinator's finding stands and is reinforced: **claim extraction, passage-level traceability and "unsupported claim" flagging are now advertised by a cheap sole-trader tool (Decision Lab) and by the pharma incumbent (Veeva)**. These three columns cannot be JUDICIUM's differentiation.
- *Inference:* In what could be searched, **no product advertises (b) institutional self-confirmation, (c) responsibility–authority mismatch or (d) exercisability of responsibility.** These exist as *concepts* in academic and trade writing (arXiv 2612.05774; TechTarget), which supports that they are meaningful, and means JUDICIUM cannot claim the concepts are new — only their operationalisation in a review tool. This is the weakest-evidenced conclusion here, because no vendor page was read.
- *Inference:* **(a) and (e) are partly occupied in pharma.** Veeva's "source changes → re-review every material using the claim" is a working, domain-specific version of change-triggered reconsideration and claim-level evidence reuse. JUDICIUM's version must be stated precisely: detecting evidence validated for claim X being used to license a *materially different* claim Y, across *successive decisions* — not just tracking which materials cite which reference.
- *Inference:* **(f) is a governance norm, not a moat.** Board Intelligence, Veeva and the Cardinal assessment criterion all speak of human review. JUDICIUM's form (named reviewer accepts/rejects *each finding*, with rationale) is more granular, but it is easy to copy; treat it as table stakes.
- *Inference:* The **job** may be the bigger differentiator than the feature list: Decision Lab turns documents *into* a decision brief; Board Intelligence helps authors *write* papers; Veeva checks *promotional* claims. None found audits an institution's *finished decision or report* (misconduct finding, administrative decision) as an independent assessor. This needs confirming in a hands-on trial before it is used in positioning.
- Nothing here is evidence that JUDICIUM's (a)–(e) detections *work*. That is Workstream B's question.

## 7. What a human must check in a browser or hands-on

1. **Open https://www.thepromptindex.com/decision-lab/** and copy verbatim: feature list, plan gating, model/provider, data retention/training statement, any launch date or changelog. Save a dated PDF/screenshot.
2. **Open https://www.thepromptindex.com/upgrade.php, /about, /legal.html** — resolve the pricing conflict (8/25 analyses vs SignalScope counts) and confirm the sole-trader operator.
3. **Hands-on Decision Lab trial** (Basic/Pro, ~$10–30): upload two public cases from the JUDICIUM pilot pool (e.g. one Granskingsutvalget statement, one public-administration decision) — *use public documents only, no confidential material, given no data policy was found.* Record: does it audit the *uploaded document's* conclusions, or only check its own brief? Does it output anything resembling (a)–(f)? Export the PDF/DOCX and keep it as evidence. Ideally run it as a fifth arm in the Workstream B blinded comparison.
4. **Diligent AI Board Member**: request demo/docs; ask specifically whether it evaluates whether a board paper's conclusions follow from its evidence, and whether findings carry reviewer sign-off.
5. **Board Intelligence Report Writer**: demo; check whether it can be pointed at someone else's finished paper (evaluator use) and what "Candid" scoring measures.
6. **Veeva Falcon MLR**: read https://www.veeva.com/products/veeva-falcon-mlr/ and the July 2026 PDF https://www.veeva.com/wp-content/uploads/2026/07/Modernize-MLR-with-AI.pdf; confirm GA status, per-flag human approval, and how source-change re-review works.
7. **Cloverpop**: confirm decision-record fields (assumptions, revisit date/conditions, owner vs approver).
8. **TrueStandard and DeskTheory**: open https://truestandard.ai/ai-red-team and https://desktheory.com/workflows/pressure-test-decisions-with-ai — both were cited in the earlier market report but could **not** be found by search this session; confirm they exist before keeping them in any document.
9. **arXiv 2612.05774** (RACI/authority) and the **Cardinal Decision Evidence Assessment** PDF: confirm they exist and say what the summaries claim; both bear directly on (c), (d), (f) and on JUDICIUM's novelty claims.
10. **Additional search the session could not do well:** legal-tech argument analysers (e.g. brief-analysis tools), model-risk-management review tools, and government decision-review/ombudsman tooling — searching for (b) self-confirmation and (d) exercisability specifically.
