# JUDICIUM: go-to-market, platform and feasibility questions (as of 19 Dec 2026)

Notes on method: 16 web searches/fetches. **docs.expo.dev could not be fetched directly** (the host is blocked by this session's network allowlist, error ENOTFOUND). The Expo findings below come from search-engine extracts of docs.expo.dev and expo.dev pages, not from reading the pages in full. Several sources are vendor blogs and are marked as such. Unless a date is given, findings are as of December 2026.

## 1. Form factor: web, desktop or mobile? What does Expo support for web?

### Takeaway
Board-portal products have a real iPad/offline use case, for reading papers, annotating and voting. The core JUDICIUM workflow (upload a long document, inspect findings against the evidence, export an audit report) is a desktop-browser task. Expo Router can output web in three modes (single, static, server), so an Expo codebase can ship web first and add an iPad reviewer app later. A plain React/Next.js web stack remains the more conventional choice for a document-heavy B2B product. That last point is an inference and was not checked against a market census.

### Cited findings
- Diligent, the incumbent board-portal vendor, ships the iOS/iPadOS app "Diligent Boards". It lets directors open current agendas, meeting materials and archives, annotate them, and "transition seamlessly between online and offline". — [App Store: Diligent Boards](https://apps.apple.com/us/app/id412771395)
- Diligent's separate director app, BoardPad, lets directors "securely access documents, online or offline" and vote on resolutions, written consents and motions. — [App Store: BoardPad](https://apps.apple.com/us/app/boardpad/id447592362)
- User reviews of Diligent Boards complain that search does not work offline and that updates can force users to delete the app and re-download their papers. This is a store-review signal, not verified documentation. — [App Store: Diligent Boards](https://apps.apple.com/us/app/id412771395)
- Expo Router has three `web.output` modes:
  - `single`: a SPA with one index.html, so pages are not statically indexable.
  - `static`: one HTML file pre-rendered per route at build time, deployable to any static host.
  - `server`: per-request rendering plus API routes, which needs a runtime server.

  Search extracts say SDK 58+ projects default to `server`, while an older config page lists `single` as the default. You cannot mix server and static rendering in one project. Web is exported with `npx expo export --platform web`. — [Expo: Server rendering](https://docs.expo.dev/router/web/server-rendering/); [Expo: app.json config](https://docs.expo.dev/versions/latest/config/app/); [Expo SDK 58 changelog](https://expo.dev/changelog/sdk-58); [Expo: API Routes](https://docs.expo.dev/router/web/api-routes/)
- Expo also documents data loaders, React Server Components and its own hosting product (EAS Hosting) for Expo Router web apps. — [Expo: Data loaders](https://docs.expo.dev/router/web/data-loaders/); [Expo: Server Components](https://docs.expo.dev/guides/server-components/); [Expo: EAS Hosting intro](https://docs.expo.dev/eas/hosting/introduction/)

### Inferences
- Mobile is useful for a narrow role: a board member or approver reads a finished JUDICIUM assessment, signs off, or records a dissent on an iPad, possibly offline. Nobody will upload and analyse 80-page reports on a phone. The phase-1 product should be a desktop web app, and an iPad "reviewer/approver" view can come later.
- Expo fits if the founder wants one codebase for a web app now and an iPad app later. The `server` output mode with API routes could host the LLM calls. The costs: document-heavy UI such as PDF viewers, side-by-side citation panes, tables and rich-text annotation has a much larger ecosystem in plain React/Next.js on the web than in React Native for Web. Enterprise buyers will also judge the product in a desktop browser.
- Enterprise GRC and AI-governance tools (Credo AI, Holistic AI, OneTrust, Workiva and others) are generally delivered as browser-based SaaS. [UNVERIFIED in this session. I did not fetch their product pages to confirm the delivery model.]

### Gaps
- I could not read the Expo docs in full or confirm which SDK is current in December 2026, beyond the SDK 58 changelog appearing in search.
- I found no survey of the form factors GRC/AI-governance vendors use [NOT FOUND].

## 2. Enterprise procurement requirements

### Takeaway
A buyer in any of the target sectors will expect the following:
- a SOC 2 Type II report and/or ISO 27001 certification, with ISO/IEC 42001 increasingly cited for AI
- a GDPR Article 28 data processing agreement with a disclosed sub-processor list (the LLM provider counts as a sub-processor)
- SSO via SAML/OIDC with SCIM deprovisioning
- compliance-grade audit logs
- explicit AI terms: no training on customer data and a stated prompt-retention policy

These are gating items. A solo founder cannot hold SOC 2 or ISO certification on day one, which steers the first sale toward buyers who accept a pilot under a DPA plus a security questionnaire.

### Cited findings
- Practitioner guides call SOC 2 Type II the baseline expectation, say the scope of the report matters more than the badge, and advise asking for a report dated within the past 12 months. ISO 27001 certifies an information security management system and is "not interchangeable" with SOC 2. ISO 42001 is described as "the first certification that actually covers AI governance". These are vendor blogs, so treat them as practitioner opinion. — [Kommunicate: security questionnaire template (updated 13 Feb 2026)](https://www.kommunicate.io/blog/security-questionnaire-template-vendor-risk/); [Delve: what security questionnaires should ask AI vendors](https://delve.co/blog/what-security-questionnaires-should-ask-ai-vendors)
- Enterprise customers want to log in through their own identity provider (SAML/OIDC) and deprovision users through SCIM. Application-level logs that "are not purpose-built for compliance" are flagged as a gap that stalls deals. — [SSOJet: 9 critical security questionnaire items that stall enterprise SaaS deals (via Security Boulevard, Apr 2026)](https://securityboulevard.com/2026/04/9-critical-security-questionnaire-items-that-stall-enterprise-saas-deals/)
- AI-specific questionnaires add items that standard questionnaires (SIG, CAIQ) "may not fully address": training on customer data, prompt retention, limits on autonomous action, and sub-processor disclosure. The model provider is effectively a sub-processor. Guides recommend a default of no training on customer data, or at least a clear opt-out. — [Composio: AI vendor security questionnaire](https://composio.dev/blog/ai-vendor-security-questionnaire); [Reco: AI vendor security questionnaire](https://www.reco.ai/ciso-hub/ai-vendor-security-questionnaire)
- Buyers also request penetration-test summaries, vulnerability-management evidence, DPAs and a current sub-processor list. — [Drata: security questions enterprise buyers ask](https://drata.com/learn/assurance/security-questions-enterprise-buyers)
- GDPR Article 28 requirements:
  - Controllers may use only processors giving "sufficient guarantees" (Art. 28(1)).
  - Adding sub-processors needs the controller's prior specific or general written authorisation (Art. 28(2)).
  - The processor must flow the same obligations down to sub-processors and stays fully liable for them (Art. 28(4)).
  - Under EDPB Opinion 22/2024, controllers should have identity information for all processors and sub-processors readily available.

  — [IAPP: controllers, processors and subprocessors in chains](https://iapp.org/news/a/controllers-processors-and-subprocessors-in-chains); [HSF Kramer on EDPB Opinion 22/2024](https://www.hsfkramer.com/en_US/notes/data/2024-posts/EDPB-Opinion--How-far-down-the-supply-chain-do-controller-duties-extend--); [DLA Piper: vendor due diligence under GDPR](https://dlapiper.com/insights/publications/2024/10/vendor-due-diligence-obligations-under-the-gdpr)
- EU AI Act: creditworthiness assessment and credit scoring of natural persons is high-risk under Annex III(5)(b). Deployers of high-risk systems must assign human oversight to competent, trained and authorised people, and must suspend use if they suspect a risk. Public bodies and credit/insurance deployers have extra duties, including a fundamental-rights impact assessment (Art. 27). — [EBA Chair letter on AI Act mapping (Nov 2025)](https://www.eba.europa.eu/sites/default/files/2025-11/2019d1b5-59f8-4149-ad3b-23cfcd4388a1/EBA%20Chair%20letter%20to%20Mr%20Berrigan%20and%20Mr%20Viola%20on%20outcome%20of%20EBA%E2%80%99s%20AI%20Act%20mapping%20exercise.pdf); [RTR (Austrian regulator): deployer obligations](https://www.rtr.at/rtr/service/ki-servicestelle/ai-act/Deployer_obligations.en.html)
- The Digital Omnibus on AI postponed Annex III high-risk obligations from 2 Aug 2026 to **2 Dec 2027**, and Annex I (product-embedded) obligations to **2 Aug 2028**. The European Parliament records plenary approval on 16 June 2026 and Council adoption on 29 June 2026. The Slovenian regulator gives 8 July 2026 for adoption and 27 July 2026 for entry into force. The sources conflict on the adoption date, so check EUR-Lex. — [European Parliament legislative train: Digital Omnibus on AI](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai); [Gibson Dunn](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/); [AKOS FAQ](https://www.akos-rs.si/en/umetna-inteligenca/explore/frequently-asked-questions-and-answers/digital-omnibus-on-artificial-intelligence)
- Pharma: FDA and EMA jointly published 10 non-binding "Guiding Principles of Good AI Practice in Drug Development" on 14 Jan 2026. They include risk-based approach, clear context of use, data governance and documentation, and risk-based performance assessment. — [FDA PDF](https://www.fda.gov/media/189581/download); [EMA PDF](https://www.ema.europa.eu/en/documents/other/guiding-principles-good-ai-practice-drug-development_en.pdf); [McGuireWoods alert, Jan 2026](https://www.mcguirewoods.com/client-resources/alerts/2026/1/fda-and-ema-provide-guiding-principles-for-ai-in-drug-development/)

### Inferences
- The AI Act and the FDA/EMA principles both demand documented human oversight, context of use and reconstructable reasoning. That supports JUDICIUM's core proposition ("can the organisation reconstruct its reasoning six months later?"). The postponement to Dec 2027 weakens the urgency of the regulatory pitch in banking and public administration for 2027.
- JUDICIUM would itself be a processor of highly confidential documents and would send them to an LLM sub-processor. EU data residency, use of zero-retention API terms, and possibly an on-prem or customer-cloud option (for hospitals, government and Big Four) are likely to be asked for early. I did not find a source quantifying how often on-prem is demanded [NOT FOUND].
- There is a possible positioning risk: if JUDICIUM evaluates a bank's credit-decision rationale, it is a review tool rather than the credit-scoring system. It is probably not itself high-risk under Annex III, but this needs legal review [UNVERIFIED].

### Gaps
- I did not fetch primary SIG/CAIQ questionnaire content. I found no primary EU data-residency procurement rule [NOT FOUND].
- I did not verify how Norwegian or Nordic public buyers handle cloud/LLM data processing (e.g., Datatilsynet guidance).

## 3. Sales reality: cycles and pilot structures

### Takeaway
Selling to hospitals, banks and government takes a long time. Reliable primary data on cycle length is scarce. The best-documented hard facts are the public procurement thresholds. Below the EU threshold of €140,000 (central government, supplies and services, 2026–27) a public buyer can use simpler national procedures, which is the realistic zone for a first pilot.

### Cited findings
- EU thresholds for 2026–2027 apply from 1 Jan 2026 under Delegated Regulation (EU) 2025/2152:
  - €140,000 for central-government supplies and services (down from €143,000)
  - €216,000 for sub-central authorities
  - €432,000 for utilities
  - €750,000 for social/specific services
  - €5,404,000 for works

  — [EC Public Buyers Community](https://public-buyers-community.ec.europa.eu/news/updated-public-procurement-thresholds-2026-2027-adopted-european-commission); [EUR-Lex 2025/2152](https://eur-lex.europa.eu/eli/reg_del/2025/2152/oj/eng)
- Norway set adjusted EEA thresholds for 2026–2027, in force from 21 April 2026. — [Regjeringen: nye terskelverdier](https://www.regjeringen.no/no/aktuelt/nye-terskelverdier-for-kunngjoring-av-anskaffelser-i-eos-er-vedtatt/id3156894/); [anskaffelser.no overview PDF](https://www.anskaffelser.no/sites/default/files/2026-04/oversikt-nye-eos-terskelverdier.pdf)
- The Norwegian national threshold was 1.3 million NOK (KS, March 2024). A government notice said the ministry "vil komme tilbake til nasjonal terskelverdi senere" (will return to the national threshold later). Amendments to the procurement act mostly take effect 1 July 2026. I could not confirm the national threshold for 2026 [UNVERIFIED]. — [KS-advokatene, Mar 2024](https://www.ks.no/ks-advokatene/nyheter/nye-eos-terskelverdier-for-2024-2026/); [Regjeringen: endringer i anskaffelsesregelverket](https://www.regjeringen.no/no/aktuelt/endringer-i-anskaffelsesregelverket/id3156716/)
- Hospitals and health systems (mostly US-oriented vendor or consultancy sources, so weak evidence):
  - Hospital cycles are described as "routinely 12 to 18 months" and enterprise health-system deals as 9 to 24 months with 5 to 20 stakeholders. — [Rework: HealthTech sales model](https://resources.rework.com/libraries/growth-frameworks/healthtech-sales-model)
  - Techstars contrasts a founder's hope of a 60-day pilot with the 9–12 months a typical health system needs. — [Techstars: why health systems say no](https://www.techstars.com/blog/pov/the-we-love-your-tech-but-were-not-buying-it-why-health-systems-say-no-even)
  - Software Advice found 67% of healthcare software buyers take 3–6 months for research and selection. This was mainly practices and smaller organisations, not hospital systems. — [Software Advice 2024 tech trends](https://www.softwareadvice.com/resources/medical-software-buyer-trends)
  - A secondhand claim of a 1,062-contract study gives a median of 44 days for independent practices versus 362 days for multi-hospital systems. The original study is not named [UNVERIFIED].
  - Security review is a gate. Vendors advise preparing security packets, data-flow diagrams and integration guides up front.

### Inferences
- A first pilot priced under the national or EU thresholds, for example a fixed-fee 3–6 month assessment of a limited set of decisions, avoids a full tender. Exact Norwegian figures need checking against current anskaffelsesforskriften.
- Banks and Big Four firms run vendor-risk-management programmes. These likely mean questionnaire-heavy onboarding comparable to hospitals. I found no primary source with cycle lengths for these buyers [NOT FOUND].

### Gaps
- I found no reputable, primary dataset on bank, insurer or Big Four SaaS sales-cycle length [NOT FOUND].
- I found no source on typical paid-pilot structures in Nordic public-sector AI procurement [NOT FOUND].

## 4. Liability and positioning of a tool that declares decisions "defensible"

### Takeaway
Comparable AI-governance vendors publicly position their content as "informational" and "not legal advice". A tool that outputs a verdict such as "defensible" invites reliance. It is safer to frame outputs as a structured review of gaps, assumptions and evidence links that a named human signs off. That fits AI Act human-oversight expectations and the founder's own "who has responsibility" question.

### Cited findings
- Credo AI's published content carries a disclaimer that it is informational and not a legal opinion to be relied on, and recommends consulting an attorney. — [Credo AI blog](https://credo.ai/blog/credo-ai-joins-responsible-ai-institute-expanding-expertise-in-the-ai-policy-regulation-and-standards-ecosystem)
- Holistic AI labels its articles as informational, "not intended to, and does not, provide legal advice or a legal opinion", and "not a substitute for experienced legal counsel". — [Holistic AI policy blog](https://holisticai.com/type-of-blog/policy)
- Under the AI Act, human oversight that exists "only on paper" is said not to satisfy the requirement. Deployers must assign oversight to competent and authorised people. This is secondary commentary. — [RTR: deployer obligations](https://www.rtr.at/rtr/service/ki-servicestelle/ai-act/Deployer_obligations.en.html); [Steptoe: obligations for deployers](https://www.steptoe.com/a/web/g66ihcpdaFJgbX9yS3r3FN/eu-ai-act-decoded-issue-6-obligations-for-deployers-of-high-risk-ai-final.pdf)
- Comparable integrity tools state their limits plainly. Proofig says it does not identify fabrication or falsification of visual data, nor research misconduct. Clear Skies' founder has said such tools assist but cannot replace human investigators. — [MDPI blog on Proofig, Sep 2025](https://blog.mdpi.com/2025/09/10/proofig-ai/); [ROR: Clear Skies case study](https://ror.org/blog/2023-11-27-clear-skies-case-study/)
- Stanford's audit of legal AI tools showed that vendor claims of being "hallucination-free" were "overstated". This is a reputational and liability precedent for overclaiming. — [Stanford Law: Hallucination-Free?](https://law.stanford.edu/publications/hallucination-free/)

### Inferences
- Avoid "defensible / not defensible" verdicts. Report traceable findings, such as "claim X is not linked to cited evidence" or "alternative Y not documented", each with a confidence level and a mandatory human reviewer field.
- Commercial terms will need limitation of liability and professional-indemnity insurance. Big Four firms would add their own professional standards, such as ISAE 3000 or similar assurance frameworks. This is an inference I did not research here [UNVERIFIED].

### Gaps
- I could not locate the platform terms of service (reliance and liability clauses) of Credo AI, Holistic AI or similar [NOT FOUND]. Only blog disclaimers were found.
- I found no case law or claims against AI-governance or assurance vendors [NOT FOUND].

## 5. Realistic beachhead and academic spin-out precedents

### Takeaway
Research integrity is the most reachable first sector for an academic founder: university research-integrity offices and publishers. There are working precedents of small, research-born companies (Imagetwin, Clear Skies) that sold first to publishers and grew through workflow-platform integrations such as ScholarOne/Silverchair and editorial systems. Universities already license such tools centrally.

### Cited findings
- Imagetwin began in 2016 as a research project at the Vienna University of Technology (TU Wien), introduced by Patrick Starke and Markus Zlabinger. It detects image duplication, manipulation, plagiarism and AI-generated images in scientific articles. It is an STM association member and has integrations with Silverchair, Kriyadocs, eWorkflow and Cactus Communications. Its formal "spin-off" status is not confirmed. — [Mass General Brigham research apps: Imagetwin](https://rc.partners.org/research-apps-services/academic-software/imagetwin); [Silverchair: Imagetwin partnership](https://www.silverchair.com/news/imagetwin-parnters-with-silverchair/); [STM member page](https://stm-assoc.org/member/imagetwin/); [Kriyadocs + Imagetwin](https://www.kriyadocs.com/news/promoting-research-integrity-at-scale-kriyadocs-joins-forces-with-imagetwin-for-advanced-image-screening)
- Clear Skies is a London company, founded and led by Adam Day, that makes the Papermill Alarm, which uses ML, LLMs and network analysis to flag paper-mill signals. It is integrated into ScholarOne through Silverchair and into KnowledgeWorks Global's Smart Review (Feb 2025). Performance claims are self-reported. Clear Skies' origin as an academic spin-out is [UNVERIFIED]. — [Silverchair + Clear Skies](https://www.silverchair.com/news/clear-skies-and-silverchair-partner-to-integrate-papermill-detection-and-journal-integrity-metrics-into-peer-review-workflows/); [UKSG: KnowledgeWorks + Clear Skies](https://www.uksg.org/newsletter/uksg-enews-581/knowledgeworks-global-partners-with-clear-skies-to-integrate-papermill-alarm-into-smart-review/); [ALPSP spotlight](https://blog.alpsp.org/2024/08/spotlight-on-papermill-alarm.html)
- Universities buy integrity tools centrally:
  - Ohio State gives all faculty, staff and students free access to Proofig AI. — [Ohio State: image integrity](https://research.osu.edu/research-responsibilities-and-compliance/research-misconduct/image-integrity)
  - Northwestern Feinberg provides Proofig at no cost to its researchers. — [Northwestern Galter Library](https://galter.northwestern.edu/News/enhancing-workflows-for-research-integrity-proofig-ai-in-practice)
  - Rochester routes ImageTwin accounts through its research-integrity office. — [Rochester: protocols and plagiarism](https://www.rochester.edu/university-research/research-integrity-stewardship-ethics/protocols-and-plagiarism/)
- Times Higher Education (Aug 2026) quotes Elisabeth Bik: the image tools help detect Photoshopped or reused images but "have trouble" with AI-generated images, and are useful for large-scale screening. — [THE: new tools help detect fraudulent images](https://timeshighereducation.com/news/new-tools-help-detect-fraudulent-images-scientific-papers)

### Inferences
- The existing integrity market targets artefacts: images, text similarity and paper-mill fingerprints. A tool that targets **argument structure**, meaning whether a conclusion exceeds its evidence, unstated assumptions and excluded alternatives, is a distinct gap. That gap is adjacent to peer review and research assessment. This is an inference and was not validated with buyers.
- Beachhead options, in order:
  1. University research-integrity offices or research-assessment units in Norway and the Nordics, where the founder has a network and the pilot sits below the procurement threshold.
  2. Publishers, through a workflow-platform integration (Silverchair/ScholarOne-style partnerships are the proven channel).
  3. Public-sector administrative decisions, which come later because of procurement and AI-Act exposure.

  Hospitals and banks have the longest cycles and the heaviest security gates, so they are poor first targets.
- The academic founder's research credibility is an asset with integrity offices and publishers. It counts for less with bank vendor-risk teams.

### Gaps
- I did not search for academic spin-outs in AI assurance specifically, for example from Nordic universities [NOT FOUND in this session].
- I found no prices for Proofig, Imagetwin or Clear Skies [NOT FOUND].

## 6. Technical feasibility: limits of LLMs at judging evidence and argument

### Takeaway
LLMs can rate argument quality with moderate agreement with human experts, but automated fact-checking is still weak. Even purpose-built legal RAG tools hallucinated in 17–34% of benchmark queries. JUDICIUM's output must therefore be evidence-linked, verifiable by a human, and evaluated on the founder's own annotated test sets before any claim of reliability.

### Cited findings
- Magesh, Surani, Dahl, Suzgun, Manning and Ho (Stanford RegLab/HAI), "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools", *Journal of Empirical Legal Studies* (2025):
  - Lexis+ AI and Ask Practical Law AI hallucinated in at least 17% of queries. Westlaw AI-Assisted Research did so in more than 34% (HAI summary).
  - Lexis+ AI answered 65% of queries accurately and Westlaw 42%.
  - A hallucination includes falsely asserting that a source supports a proposition. That is exactly the failure that matters for "does the evidence support the conclusion".

  The search tool's own note on the 33%/34% figure is unresolved, so check the paper's tables before quoting. — [Stanford Law](https://law.stanford.edu/publications/hallucination-free/); [Stanford HAI summary](https://hai.stanford.edu/news/ai-trial-legal-models-hallucinate-1-out-6-or-more-benchmarking-queries); [arXiv 2405.20362](https://arxiv.org/html/2405.20362v1)
- Factcheck-Bench found automated fact-checkers (FacTool, FactScore, Perplexity.ai) struggle to identify false claims. The best F1 was 0.63. — [arXiv 2311.09000](https://arxiv.org/pdf/2311.09000v3)
- A 2024 study on US federal court questions reported hallucination rates from 58% (GPT-4) to 88% (Llama 2). This comes from a search summary and the source is not isolated [UNVERIFIED]. It likely refers to Dahl et al., "Large Legal Fictions". — [arXiv 2409.11798 (related legal-factuality paper)](https://arxiv.org/pdf/2409.11798)
- Mirzakhmedova et al. (2024), "Are Large Language Models Reliable Argument Quality Annotators?": LLMs produced consistent annotations with "moderately high agreement with human experts across most of the quality dimensions". Adding LLMs as extra annotators improved inter-annotator agreement. The expert reference set is 320 arguments (Wachsmuth et al.). — [arXiv 2404.09696](https://arxiv.org/abs/2404.09696)
- A 2026 Findings of EMNLP paper (pairwise Bradley–Terry ranking of LLM argument-quality judgments) reports "moderate correlation with human judgments" and label differences of at most 7.75% across three runs. — [ACL Anthology 2026.findings-emnlp.1175](https://aclanthology.org/2026.findings-emnlp.1175.pdf); [arXiv 2605.28313](https://arxiv.org/pdf/2605.28313)
- Reviews describe LLM fact-checking evaluation as hampered by inconsistent metrics, dataset gaps and hallucination. A 2026 survey concludes that legal LLM evaluation frameworks "are far from complete". — [Springer AI Review 2025](https://link.springer.com/article/10.1007/s10462-025-11454-w); [arXiv 2508.03860](https://arxiv.org/html/2508.03860v2); [arXiv 2601.15267](https://arxiv.org/html/2601.15267v1)
- A claim-level legal hallucination benchmark (PARCEL, 2026) argues that existing benchmarks "often fall short" for long-context RAG. — [arXiv 2610.10971](https://arxiv.org/pdf/2610.10971)

### Inferences
- The questions JUDICIUM asks split into feasibility tiers. Structural extraction is most feasible: claims, cited evidence, stated alternatives, named owners. Gap detection is moderately feasible: claim with no linked evidence, missing alternatives section. Semantic judgment ("does the conclusion exceed the evidence?") is the hardest and is where the cited hallucination and agreement limits bite.
- The founder's academic method (licensed transitions, defensibility criteria) could serve as the annotation scheme for a validation study. A published evaluation would also be a sales asset with integrity offices.

### Gaps
- I found no published evaluation of LLMs on organisational decision or report defensibility specifically [NOT FOUND].
- I did not verify the 58–88% figure against its primary paper.
