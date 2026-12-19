# Source verification summary (workstream A, first pass)

**Date:** 19 December 2026. **Status:** first pass, **not primary-verified**.

**Read this first.** §1–4 are the first pass. **§5 gives the primary verification pass, which supersedes them where they differ.** The first-pass session's network proxy blocked almost every primary host: EUR-Lex, CURIA, the AI Act Service Desk, Lovdata, Stortinget, Regjeringen, forskningsetikk.no, Sivilombudet, FDA, EMA, CFPB, the Federal Reserve, arXiv, and every vendor site including thepromptindex.com. The findings below therefore rest on search-engine extracts, many of them taken from the primary sites' own URLs, plus full OpenAlex records. **None of them counts as verified against the original until a person has opened the source.** Details, access logs and verbatim snippets are in:

- `evidence/A1_competitor_verification.md`: competitors, matrix, 10 hands-on checks
- `evidence/A2_regulatory_verification.md`: EU and Norwegian law, 10 checks in priority order
- `evidence/A3_claims_and_case_candidates.md`: other commercial claims; 25 candidate cases

## 1. Corrections to the market report

| # | Market report said | First-pass finding | Action |
|---|---|---|---|
| 1 | CFPB Circular 2022-03 bars creditors from algorithms too complex to give specific adverse-action reasons (status unclear) | Snippets report it was **withdrawn on 12 May 2025** | Don't cite it as current law |
| 2 | arXiv 2604.20972: "Defensibility Index", 33–46-point divergence, close to JUDICIUM's method | The paper exists (O'Herlihy & Català), but it concerns **Reddit content moderation**, not institutional decisions | Don't use it as evidence about institutional decisions. It can be cited as adjacent work only |
| 3 | arXiv 2607.01913 grades board assumptions as documented / inferred / asserted / contradicted | The paper exists (Janssen; board-level red-teaming). The grading scheme **was not found** in retrieved text | Treat it as possible prior art and competitor; read it in full |
| 4 | Implied present-day pull from AI Act deployer duties | Arts. 26–27 duties for Annex III systems reportedly apply from **2 December 2027** (Reg. (EU) 2026/1744; OJ 24 July 2026). The FRIA template is a **draft**, with consultation reportedly open to 15 January 2027 | Pitch "build your evidence now", not "comply now" |
| 5 | Art. 50 timing unresolved | Secondary sources: Art. 50 mostly applies from 2 August 2026. Only the Art. 50(2) marking duty for existing systems got a grace period (date conflicts: 2 December 2026 vs 2 February 2027) | Check in the OJ |
| 6 | New Norwegian Public Administration Act, entry into force unknown | Enacted as **LOV-2025-06-20-81**. § 99 leaves entry into force to the King. **No decree found**, so the 1967 Act appears still to apply | Cite the 1967 Act for current duties |
| 7 | Norwegian national threshold 2026 [UNVERIFIED] | **Conflict:** NOK 1.3 million vs a NOK 500,000 trigger from 1 July 2026 | Resolve on Lovdata/regjeringen.no before pricing a pilot |
| 8 | Deloitte Australia "about $290,000" | Contract value was reportedly **AUD 440,000**. The 290k figure appears to be a USD conversion in headlines | Use the AUD figure with its source |
| 9 | Stanford legal-AI hallucination "33% vs 34%" | Abstract confirms "between 17% and 33%". The per-tool split is unconfirmed | Cite the abstract range only |

## 2. Report claims that held up in first pass (still snippet-level)

- Digital Omnibus timeline: deal 7 May 2026 (one law firm says 6 May), EP 16 June, Council 29 June, Reg. (EU) 2026/1744, Annex III from 2 December 2027, Annex I from 2 August 2028.
- AI Act Art. 26(6): log retention of at least six months (text matches).
- C-203/22 *Dun & Bradstreet Austria*: the "procedure and principles actually applied" wording appears in the CURIA press release and the EUR-Lex summary. The operative part is unchecked.
- EU procurement thresholds 2026–27: €140,000 / €216,000 / €5,404,000.
- Norwegian EEA thresholds from 21 April 2026: NOK 1.63 million (state bodies), 2.5 million (others), 62.9 million (works).
- SR 26-2 (17 April 2026) supersedes SR 11-7. Snippets say generative and agentic AI are "not within the scope", but bank governance should still guide controls. *Inference:* this is a gap in model-risk guidance, not a regulatory vacuum.
- Gartner MQ for AI governance platforms (16 June 2026): Leaders IBM, ServiceNow, Truyo. Vendor sources only.
- Insurer noise audit: 55% observed vs about 10% expected, as reported in *Noise* (Kahneman, Sibony & Sunstein).
- Granskingsutvalget is the national body and appeal body. Institutions have first-line duty to handle misconduct cases (section numbers conflict across sources).

## 3. Competitive picture after first pass

| Capability | Advertised by (snippet-level) | Implication |
|---|---|---|
| Claim extraction, passage traceability, unsupported claims | Decision Lab; Veeva Falcon MLR (pharma) | **Not** a differentiator |
| Warrant continuity (a) | Partly: Veeva re-reviews materials when a source changes (pharma only) | Must be defined precisely: evidence for claim X used to license a materially different claim Y across successive decisions |
| Institutional self-confirmation (b) | None found | Candidate differentiator |
| Responsibility–authority mismatch (c) | None found as a product. Concept present in research (e.g. arXiv 2612.05774, unverified) | Candidate differentiator. Don't claim the concept is new |
| Exercisability of responsibility (d) | None found as a product | Candidate differentiator |
| Reconsideration conditions (e) | Partly: Veeva (source-change trigger), Cloverpop ("date to return"), a skill tool's "reversibility" | Weak differentiator |
| Per-finding human adjudication (f) | Human review is widely described | Table stakes |
| **Job:** independent review of a *finished* institutional decision | None found. Decision Lab turns documents *into* briefs; Board Intelligence helps authors *write*; Veeva checks *promotion* | Possibly the strongest differentiator, **untested** |

No evidence of a published study evaluating LLMs on the defensibility of institutional decisions was found. That makes the planned pilot publishable either way, but its absence from search results doesn't prove no such study exists.

## 4. What must be opened by a person (highest priority first)

1. thepromptindex.com/decision-lab/, plus a paid hands-on trial on two development cases (A1 §7.1–7.3).
2. Reg. (EU) 2026/1744 in the Official Journal, and the consolidated AI Act Arts. 6(3), 14(4), 26, 27, 86 (A2 §5.1–5.2).
3. Lovdata: LOV-2025-06-20-81 § 99, forskningsetikkloven, and the national procurement threshold (A2 §5.6–5.8).
4. arXiv 2607.01913 and 2612.05774 in full (A1 §7.9; A3).
5. Diligent, Board Intelligence and Veeva demos or documentation (A1 §7.4–7.6).
6. TrueStandard and DeskTheory: confirm they exist. Search could not find them this session.
7. Primary documents for every selected case (A3).

**Alternative:** if these hosts are added to this environment's network allowlist, a later session can do the reading itself.

---

## 5. Primary verification pass (19 December 2026, after the network allowlist was widened)

Pages were read directly with curl. Details, URLs and verbatim quotes are in §6 of `evidence/A2…`, §8 of `evidence/A1…` and §7 of `evidence/A3…`. The AI Act text was read from the Commission AI Act Service Desk's version of the consolidated text of 27 July 2026, not from the Official Journal.

### 5.1 Corrections to §1–3 above

| Item | First pass said | Primary source shows |
|---|---|---|
| Decision Lab's "unsupported claims" check | Advertised as flagging unsupported conclusions | It checks **its own generated brief** against the user's sources: "A final verification pass flags anything overstated or unsupported by your sources." Nothing on the pages says it assesses whether an uploaded document's own conclusions follow from its evidence |
| Decision Lab capabilities (a)–(e) | Unclear | **No mention** on the pages read. (f) is partial: the user can "review and approve" the claim–source matrix |
| Decision Lab pricing | Conflict | Basic $9.99/month (8 analyses), Pro $29.99/month (25). Sole trader, London. Providers: Anthropic, OpenAI (claim checks), Mistral (PDF reading). No validation evidence or launch date found |
| arXiv 2607.01913 | Grading scheme not found | **Confirmed:** grades assumptions as documented, inferred, asserted, contradicted, tested or unknown. It also has falsification conditions and "conditions for re-review". **Close prior art** for revisability and partly for responsibility. Conceptual, not validated |
| arXiv 2612.05774 | Unverified | Confirmed: it checks whether the authority implied by an accountability assignment matches the role. **Prior art** for responsibility–authority mismatch |
| Art. 50(2) grace date | 2 Dec 2026 vs 2 Feb 2027 | **2 December 2026** (new Art. 111(4)). Art. 50 otherwise applies from 2 August 2026 |
| Amendments to Arts. 26–27 | Unknown | Art. 26 **not amended**. Art. 27: only paragraphs 4–5 amended; 27(1) unchanged. Both apply to Annex III systems from 2 December 2027 |
| "Streamlined registration" | Reported | **Not supported:** no amendment markers on Art. 49 or Art. 6(4) |
| Norwegian procurement threshold | Conflict | Resolved: **NOK 500,000** decides whether the regulation applies at all (§ 1-1, from 1 July 2026). **NOK 1.3 million** triggers the national procedure in Part II (§ 5-1) |
| Forskningsetikkloven | Institutions handle cases; Granskingsutvalget is the appeal body | Institutions must **report possible serious breaches** to Granskingsutvalget. Its statements "er endelige og kan ikke påklages videre" (§ 7) |
| SR 26-2 | Generative and agentic AI "not within the scope" | Confirmed 17 April 2026. It replaces SR 11-7 **and SR 21-8**. The gen-AI exclusion is in footnote 3, which continues: "appropriate governance and controls for any tools, processes, or systems not covered in this document" |
| CFPB Circular 2022-03 | Withdrawn (snippet) | Confirmed withdrawn on 12 May 2025 |

### 5.2 Verified

LOV-2025-06-20-81 § 99 ("fra den tiden Kongen bestemmer"): not yet in force. AI Act Arts. 6(3), 14(4), 26(2), 26(6), 27(1) and 86(1) read verbatim. The FRIA template is still a draft, with feedback open until 15 January 2027. arXiv 2604.20972 is confirmed to be about content moderation.

### 5.3 Still unverified

The Official Journal text and date of Reg. (EU) 2026/1744. The Omnibus deal and adoption dates (1a–1c). The C-203/22 operative part (press release only). The Del. Reg. 2025/2152 text. Reasons: EUR-Lex served a bot challenge, Council and regjeringen.no a JavaScript check, Parliament a 403. Also unverified: case RI-4, the FDA promotional letters CP-6 and CP-7, and the Gartner MQ.

### 5.4 Consequences for the case pool (curator to act on)

- **RI-3 is a positive control, not negative.** The review body did not uphold the institution's finding and identified a system failure. **Research integrity now has no confirmed negative control.** Two are needed.
- **RI-1 and RI-2 are one case** (two appeals of one local decision). Count it once.
- RI-9: the 2012 misconduct finding was reversed on appeal on 28 January 2013 (positive control).
- PA-5 is dated 5 December 2024. PA-6 is dated 8 April 2025.
- **PA-6 conflict check:** the ombud letter is addressed to a law firm whose name includes "Elden". If it has any link to the framework author, PA-6 must be excluded under protocol §4.3(2). [CHECK — author to confirm]

### 5.5 Revised differentiation statement

*Inference.* Decision Lab is a **brief-generation** tool that verifies its own output. JUDICIUM proposes **independent assessment of a finished institutional decision**. Those are different jobs, though the claim–source matrix overlaps. As products, the downstream dimensions are still unoccupied. **As concepts they are not new:** arXiv 2607.01913 (assumption grading, re-review conditions) and 2612.05774 (authority–accountability match) are close prior art. JUDICIUM's claim must be operationalisation **plus validation**, not invention. The codebook should cite both papers.
