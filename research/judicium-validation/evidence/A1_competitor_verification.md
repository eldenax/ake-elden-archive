# A1 — Competitor verification for JUDICIUM

Workstream A (competitive verification), first pass. Compiled 19 December 2026.

## 1. Method and limits (read first)

- **Goal.** Check whether Decision Lab (The Prompt Index) and other products already advertise JUDICIUM's six downstream capabilities: (a) warrant continuity across successive decisions, (b) institutional self-confirmation, (c) responsibility–authority mismatch, (d) exercisability of responsibility, (e) explicit conditions requiring reconsideration/revisability, (f) documented human adjudication of each finding.
- **Tools.** Direct page fetches (WebFetch, and curl through the session proxy) and web search (search-engine result summaries).
- **Update, 19 Dec 2026 (later the same day):** the network was opened for thepromptindex.com and arxiv.org, and the Decision Lab pages and arXiv 2607.01913 / 2612.05774 were then read directly. Those results are in **§8** and supersede the snippet-based Decision Lab entries in §3 and the Decision Lab row in §5. Everything else in this file (other vendors) remains snippet-only.
- **The main limit (first pass).** The session's network blocked every vendor page tried (see §2). **No primary page was read in the first pass.** Everything below comes from search-result summaries. A search summary is written by the search tool. It may paraphrase, and text in quotation marks may or may not be verbatim page text. Every product claim below is therefore tagged **[UNVERIFIED: search snippet only]**, and quotation marks mark text that the search summary presented as a quotation, not text checked on the page.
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

*Second pass (§8):* www.thepromptindex.com (/decision-lab/, /upgrade.php, /about, /legal.html, /privacypolicy.html, /ai-transparency.html, /terms.html) and arxiv.org / export.arxiv.org were fetched with curl, HTTP 200 for each. The other vendor hosts above were not retried.

To unblock: the session's network allowlist would need `www.thepromptindex.com`, `thepromptindex.com`, `www.veeva.com`, `www.boardintelligence.com`, `www.diligent.com`, `www.cloverpop.com`, `truestandard.ai`, `desktheory.com`, `arxiv.org`. Alternatively a human reads them in a browser (§7).

## 3. Decision Lab — The Prompt Index

Primary page: https://www.thepromptindex.com/decision-lab/ — **[BLOCKED: host refused]** in the first pass; **read on 19 Dec 2026, see §8**, which supersedes §3.1–§3.3. Search result title: "Decision Lab — AI Evidence-to-Decision Brief Generator".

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

Legend: **Adv†** = advertised per vendor/third-party text as summarised by search, **not read on the page** [UNVERIFIED: search snippet only]; **Partial†** = a narrower related mechanism advertised (snippet); **Not adv.** = product is manual/the feature is outside its stated scope (snippet); **Unclear** = no mention found, page not read; **Not checked** = no usable information this session. In the first pass no cell was "Advertised" on the basis of a page actually read. **Second pass (§8):** **Advertised (page read)** = the vendor's own page was read on 19 Dec 2026 and states the feature; **No mention (page read)** = the vendor's Decision Lab page, plans page, privacy policy and AI-transparency page were read and none states it (still not proof of absence in the product); **Partial (page read)** = a narrower related mechanism is stated on the page; **Described (paper read)** = a research paper's full text, read, proposes it (not a product).

| Competitor | Claim extraction | Source traceability | Unsupported conclusions | (a) Warrant continuity | (b) Institutional self-confirmation | (c) Resp.–authority mismatch | (d) Exercisability | (e) Reconsideration conditions | (f) Per-finding human adjudication |
|---|---|---|---|---|---|---|---|---|---|
| Decision Lab (The Prompt Index) | **Advertised (page read)** "Every factual claim is pulled out and traced to a verbatim quote from your documents" | **Advertised (page read)** "links each one back to its exact source passage"; "claim–source matrix" | **Advertised (page read)**, but of **its own generated brief**: "A final verification pass flags anything overstated or unsupported by your sources" | No mention (page read) | No mention (page read) | No mention (page read) | No mention (page read) | No mention (page read); "gaps, assumptions, risks and options" is adjacent, not conditions for revisiting | Partial (page read): "claim–source matrix you can review and approve" (approval of extracted claims, not adjudication of findings with rationale) |
| *Research, not product:* Janssen, arXiv 2607.01913 (Apparens) | Described (paper read): assumption register | Described (paper read): "Evidence object" field | Described (paper read): assumptions graded "Asserted … Should not be treated as decision-grade" | Not described | Partial (paper read): independence rules against "performative confirmation"; not detection in documents | Partial (paper read): "Accountability-boundary testing" | Partial (paper read): "Trace who can explain, intervene, override, approve, and remediate" | **Described (paper read)**: "Falsification condition"; "conditions for re-review and triggering events" | Partial (paper read): board decision record; management "may not delete, soften, or rewrite findings"; not per-finding adjudication |
| *Research, not product:* Huwyler, arXiv 2612.05774 (IE University) | n/a | n/a | n/a | Not described | Not described | **Described (paper read)**: test "whether the authority implied by an A assignment matches the decisions and outcomes for which the role is expected to answer" | Partial (paper read): "name the person who can stop it"; says structure does not establish authority or resources to act | Not described | Not described |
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

*Items 1, 2 and 9 (arXiv 2612.05774 part) were done by direct fetch on 19 Dec 2026; see §8. A dated PDF/screenshot for the record and the hands-on trial (item 3) are still open.*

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

## §8 Primary verification pass, 19 Dec 2026

Method: curl (`-A 'Mozilla/5.0' -L`) through the session proxy after the network was opened for thepromptindex.com, arxiv.org and export.arxiv.org. HTML was converted to text and searched; nothing from the downloads was executed. Text in quotation marks below is copied from the fetched page or PDF. It is the vendor's own description. No hands-on trial was run, so nothing here shows what the tool actually outputs.

### 8.1 Pages read (all HTTP 200, 19 Dec 2026)

| URL | What it is | Date stated on page |
|---|---|---|
| https://www.thepromptindex.com/decision-lab/ | Decision Lab landing page, FAQ, schema.org `featureList` | none |
| https://www.thepromptindex.com/upgrade.php | "Plans & Pricing: Free, Basic and Pro" | none |
| https://www.thepromptindex.com/about | About page | "last updated on 25 October 2026" |
| https://www.thepromptindex.com/legal.html | Trader details | "Last updated: 7 November 2026" |
| https://www.thepromptindex.com/ai-transparency.html | AI providers per tool | "Last updated: 7 November 2026" |
| https://www.thepromptindex.com/privacypolicy.html | Privacy policy, incl. per-tool AI table | "Last updated: 5 December 2026" |
| https://www.thepromptindex.com/terms.html | Terms of Service (searched for "Decision Lab" only) | — |
| https://export.arxiv.org/api/query?id_list=2607.01913,2612.05774 ; https://arxiv.org/pdf/2607.01913 ; https://arxiv.org/html/2607.01913 ; https://arxiv.org/pdf/2612.05774 | arXiv metadata and full texts | see 8.3 |

### 8.2 Decision Lab: verbatim record

**Feature list.** The page's schema.org `featureList`, verbatim: "Upload PDF, DOCX, TXT and Markdown evidence", "Per-document claim and evidence extraction", "Every claim traced to a verbatim source quote", "Cross-document claim–source matrix with review and approval", "Automatic gaps, assumptions, risks and options", "Decision-ready brief with inline [claim:ID] citations", "Verification pass that flags overstated or unsupported claims", "Export to PDF and DOCX".

Hero text: "Turn messy evidence into a decision you can defend. Upload papers, reports, notes and transcripts. Decision Lab extracts the claims, links each one back to its exact source passage, surfaces the gaps, assumptions and risks, and drafts a decision-ready brief — with a verification pass that flags anything overstated."

**What it analyses: the uploaded document's conclusions, or its own brief?** The page describes a pipeline from evidence to a brief the tool writes itself:
- "Decision Lab is an AI evidence-to-decision brief generator. Instead of summarising, it reads the documents behind a real decision, extracts the claims that matter, ties each one to its exact source, and writes a recommendation you can stand behind."
- FAQ: "It reads each document and pulls out atomic claims with the verbatim quote that supports them. It then normalises those claims across all your documents into a single claim–source matrix you can review and approve, identifies gaps, assumptions, risks and options, and writes a decision-ready brief with inline [claim:ID] citations. A final verification pass flags anything overstated or unsupported by your sources."
- "Decision Lab surfaces the gaps, assumptions, risks and options hiding in the evidence".

*Reading of the text:* the "verification pass" is described as the last step after the tool "writes a decision-ready brief", and it checks against "your sources". So it checks **Decision Lab's own brief**, not the reasoning of an uploaded decision or report. The gaps/assumptions/risks step is applied to "the evidence" as a set of inputs. The page never says the tool assesses whether an uploaded document's own conclusions follow from that document's evidence. A user could upload a finished decision as "evidence", but nothing on the page describes that use. This settles the open question in §3.1 as far as page text can. Only a hands-on trial can show actual behaviour.

**Input / grounding.** "PDF, Word (DOCX), plain text (TXT) and Markdown (MD)." "Decision Lab is grounded strictly in your own uploaded documents — it does not pull from the open web."

**Export.** "Export to PDF or DOCX."

**Target users (verbatim list).** "Analysts & consultants synthesising reports into a recommendation"; "Founders & product managers making a defensible call under pressure"; "Researchers & students turning a literature pile into findings"; "Due-diligence & investment teams reading a data room fast"; "Policy & strategy teams drafting evidence-backed briefs"; "Anyone who needs a decision memo they can stand behind".

**Pricing.** Decision Lab page: "Decision Lab is available on the Basic and Pro plans. Anyone can create a free account to explore the workspace, then upgrade to Basic (8 analyses per month) or Pro (25 analyses per month) to run analyses." upgrade.php comparison table has a "Decision Lab" row reading "8 Analyses/Month" and "25 Analyses/Month". Plan prices on upgrade.php: "Basic Plan $9.99 / month" (annual "$95.88 billed once for 12 months"); "Pro Plan $29.99 / month" (annual "$287.88 billed once for 12 months"); "First month FREE with code FREE". **CORRECTION to §3.2:** the first pass reported that upgrade.php did not tie analysis counts to Decision Lab. The live page does. The "[CONFLICT]" is resolved: Basic $9.99/month, 8 analyses; Pro $29.99/month, 25 analyses.

**Operator.** legal.html: "Owner Stephen James Smith (known as Steve Smith), sole trader, trading as The Prompt Index"; "Sole trader (an individual trading under a business name). Not a limited company, so there is no company registration number."; address "Suite RA01, 195-197 Wood Street, London, E17 3NU, United Kingdom"; "Registered with the UK Information Commissioner's Office: ZC292735"; "Professional body or regulator None." About page: "It is built and run by Stephen , its founder." and the site has "a suite of 25 AI tools". **Sole-trader operator: VERIFIED.**

**Model / provider.** ai-transparency.html, table row: "Decision Lab | Analyses your question and evidence documents | Anthropic; OpenAI (checks claims); Mistral (reading PDFs)". General statement: "Most of our tools use AI models from other companies … We do not build our own large language models." *Inference:* a hosted pipeline over third-party LLM APIs (Anthropic for analysis, OpenAI for the claim check, Mistral for PDF reading). The specific model versions are not named.

**Data retention and training.** privacypolicy.html, per-tool table (columns: Tool | What we process | AI / service providers | Stored? For how long | Public?): "Decision Lab | Your question, context and evidence documents | Anthropic; OpenAI (checks claims); Mistral AI, France (reads PDFs; file deleted after) | Until you delete the analysis or close your account | No". Training: "Anthropic, OpenAI and Mistral do not use content sent through their business APIs to train their models." and "We do not use your content to train AI models, and we do not sell it." Special-category data: Decision Lab uploads are listed among tools "likely to receive it", for which "we rely on your explicit consent: before first use the tool asks you to tick a box". Closing an account removes tool content "normally straight away and always within 30 days", with backup exceptions.

**Disclaimers.** terms.html: "Tools such as AI CV Builder, Decision Lab, Search & Cite and AI Study Studio help you think and work. They do not replace legal, medical, financial, careers or academic advice." ai-transparency.html: "AI output can be wrong."

**Validation evidence.** **[NOT FOUND]** None of the pages read cites an accuracy study, benchmark, evaluation, customer case or independent review. The only quality claims are the vendor's own wording ("a decision you can defend", "the final brief stays defensible").

**Launch date.** **[NOT FOUND]**. The site navigation labels it "Decision Lab NEW". No changelog or date was found on the page.

### 8.3 Decision Lab capabilities (a)–(f), from page text

| Capability | Status | Basis |
|---|---|---|
| Claim extraction | **Advertised (page read)** | "Every factual claim is pulled out and traced to a verbatim quote from your documents" |
| Source traceability | **Advertised (page read)** | "links each one back to its exact source passage"; "single claim–source matrix" |
| Unsupported conclusions | **Advertised (page read)**, for the tool's own brief | "A final verification pass flags anything overstated or unsupported by your sources" |
| (a) Warrant continuity across successive decisions | **No mention (page read)** | Each analysis works on one upload set. Nothing on linking decisions over time or on evidence for one claim being reused to license another |
| (b) Institutional self-confirmation | **No mention (page read)** | — |
| (c) Responsibility–authority mismatch | **No mention (page read)** | — |
| (d) Exercisability of responsibility | **No mention (page read)** | — |
| (e) Conditions requiring reconsideration | **No mention (page read)** | Adjacent only: "surfaces the gaps, assumptions, risks and options". No conditions or triggers for revisiting a decision |
| (f) Documented human adjudication per finding | **Partial (page read)** | "a single claim–source matrix you can review and approve". That is user approval of extracted claims. No per-finding accept/reject with reviewer identity and rationale is described |

*Inference for §6:* the first-pass conclusion holds and is now page-confirmed. Claim extraction, passage-level traceability and "unsupported claim" flagging are advertised by Decision Lab, so they cannot differentiate JUDICIUM. Decision Lab's stated job is **evidence → its own cited brief**, checked against the sources. It is not **finished decision → audit of that decision's reasoning**. Its page states none of (a)–(e).

### 8.4 arXiv 2607.01913 (read in full: arXiv API metadata and the 7-page PDF)

- **Metadata (arXiv API):** "From Battlefield to Boardroom: Strategic Red Teaming as an Epistemic Governance Instrument in the Age of AI". Author: Jeroen Janssen. Submitted 2026-07-02 (v1). Category cs.CY. Comment: "7 pages, technical report; arXiv edition of Apparens working paper". PDF affiliation: "Apparens" (office@apparens.nl).
- **What it proposes:** "a six-component model for strategic red teaming in AI governance: an explicit assumption register, an adversarial mandate, independence criteria, evidence grading, a board-facing decision record, and a follow-up mechanism for unresolved findings" (arXiv abstract). The PDF's Table 2 lists the six components as Mission-alignment testing, Assumption mapping, Dependency stress testing, Economic-fragility testing, Regulatory-exposure simulation and Accountability-boundary testing. It also gives "five exposure dimensions: operational leverage, transparency reduction, dependency concentration, regulatory liability, and accountability-boundary shift".
- **Does it grade assumptions documented/inferred/asserted/contradicted? YES, with two further grades.** Table 2, Assumption mapping, process design: "classify as documented, inferred, asserted, or contradicted". §7 Table 3 ("Evidence-grade scale for strategic assumptions") has **six** grades: "Documented | Supported by current, traceable, decision-relevant evidence | Defensible unless contradicted"; "Tested | Supported by operational test, simulation, pilot, audit, or independent review | Stronger basis for approval"; "Inferred | Derived from analogous evidence or expert judgement, but not directly tested | Requires explicit uncertainty note"; "Asserted | Stated without sufficient evidence or testable support | Should not be treated as decision-grade"; "Contradicted | Evidence exists against the assumption or shows material inconsistency | Requires redesign, rejection, or explicit risk acceptance"; "Unknown | Evidence unavailable, inaccessible, or withheld | Treated as finding in itself". **This corrects A3 item e2, where the grading claim was [UNVERIFIED].**
- **Relevance to (a)–(f):** (e) is **described**. The assumption register has a "Falsification condition | Observable condition that would make the assumption false", and the board decision record includes "conditions for re-review and triggering events". (c)/(d) are partly described: "Accountability-boundary testing … Trace who can explain, intervene, override, approve, and remediate", with output "Accountability-boundary map with unresolved ownership findings". The register's "Owner" field reads "Role accountable for evidence, not merely for delivery". (b) is partial: §8's independence rules exist because "Without it, red teaming can become a performative confirmation exercise", and include "Management may correct factual errors but may not delete, soften, or rewrite findings". That is a process safeguard, not detection of self-confirmation in a document. (f) is partial: a board decision record ("approve, approve with conditions, defer, redesign, or reject"), not per-finding human adjudication. (a): not described.
- **Status:** "The contribution is conceptual and design-oriented. It does not claim empirical validation, regulatory endorsement, or legal sufficiency." It sets out a "minimum validation protocol" (case reconstruction, board simulation, inter-rater reliability, field pilot). There is no software and no tool. *Inference:* this is **close prior art for JUDICIUM's assumption-grading and reconsideration-conditions ideas**, applied to forward-looking AI-strategy approvals rather than to finished institutional decisions. JUDICIUM must cite it and cannot claim an evidence-grade scale or falsification conditions as novel.

### 8.5 arXiv 2612.05774 (read: arXiv API metadata and the 32-page PDF; the HTML version returned 404)

- **Metadata:** "A Traceable, Machine-Checkable RACI Matrix for the Lifecycle of Predictive, Generative and Agentic AI Systems". Author: Hernan Huwyler. PDF affiliation: "IE University Executive Education School and IE Law School", Madrid. Submitted 2026-12-03 (v1). Categories cs.AI, cs.CR. Comment: "32 pages, 1 figure, 1 table".
- **What it proposes:** a RACI workbook that "separates 27 company-wide governance responsibilities from 158 project- and process-specific activities across ten lifecycle stages", with "18 roles", "one Responsible role and a different Accountable role to each activity", "Five structural rules", and a crosswalk to "38 in-scope ISO/IEC 42001 Annex A controls". The "Excel workbook and validator are openly archived".
- **The snippet quotations in §4.8 are confirmed in the PDF**, with slightly different wording. Verbatim: independent review "can test whether the authority implied by an A assignment matches the decisions and outcomes for which the role is expected to answer"; the checks "do not establish that a role is substantively appropriate, has the authority or resources to act, or performs the assigned work"; elsewhere, "It does not establish … that assigned roles have the authority or resources to act". Abstract: "Before an AI agent acts, name the person who can stop it." and "Naming an owner does not create authority; the matrix helps make that gap visible before a system acts."
- **Relevance:** **(c)** is described as a review question that the matrix makes visible, not something it detects. **(d)** is partly described: "name the person who can stop it", and the paper states explicitly that structure does not show authority or resources to act. (a), (b), (e) and (f) are not described. It is a governance template for AI-system lifecycles, not a tool for assessing decision documents. *Inference:* it confirms that the (c)/(d) concepts are current in the literature, so JUDICIUM's claim must be about operationalising them in document review, not about the concepts.

### 8.6 Changes made in this pass

- §5 matrix: the Decision Lab row was rewritten with page-read statuses, and two research rows were added (Janssen, Huwyler).
- §1, §2, §3 and §7 now point to this section. The first-pass text was left in place as the record of what snippets said.
- Corrections: (1) the pricing conflict is resolved; Decision Lab's 8/25 analyses per month appear on upgrade.php. (2) The grading scale in 2607.01913 is confirmed, and it has six grades rather than four.
- Still open: a hands-on Decision Lab trial (§7 item 3); a dated PDF capture of the pages; every other vendor in §4 (still snippet-only).
