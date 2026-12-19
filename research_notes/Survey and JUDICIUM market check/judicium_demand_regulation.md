# JUDICIUM — buyer demand, pain points and regulatory drivers (as of 19 Dec 2026)

Method note: these notes come from web searches (US-indexed) run on 19 Dec 2026. Most findings come from search-result summaries of the cited pages, not from full reads of the documents. Treat exact wording as needing a check against the primary text before anything is published. Sites that **could not be reached** from this session (DNS blocked by the session network): `www.gibsondunn.com`, `www.federalreserve.gov`. Fed facts below come from secondary sources and the Fed URL as it was indexed. The search budget was about 20 calls, so several sectors are only partly covered (see Gaps).

## 1. AI-assisted decisions in general (EU AI Act, ISO/IEC 42001/42006, NIST)

### Takeaway
The EU AI Act sets direct documentation, oversight and log-keeping duties for deployers of high-risk AI. These include a fundamental-rights impact assessment (FRIA) for public bodies and for credit and insurance deployers. The 2026 Digital Omnibus has pushed the high-risk application dates to **2 Dec 2027** (Annex III) and **2 Aug 2028** (Annex I). Demand driven by "compliance deadline" pressure is therefore later than originally planned. Demand for preparation and assurance now remains.

### Cited Findings
- Provisional Digital Omnibus deal reached 7 May 2026. It moves the high-risk obligations for standalone (Annex III) systems from 2 Aug 2026 to 2 Dec 2027, and for AI in Annex I regulated products to 2 Aug 2028. — [White & Case](https://www.whitecase.com/insight-alert/eu-agrees-digital-omnibus-deal-simplify-ai-rules); [The European Post](https://theeuropeanpost.eu/european-affairs/digital-omnibus-on-ai-delays-high-risk-rules-to-december-2027/); [VerifyWise](https://verifywise.ai/blog/eu-ai-act-omnibus-what-changed)
- Adoption: one source says Parliament approved it on 16 June 2026 and the Council adopted it on 29 June 2026. Another says it is Regulation (EU) 2026/1744, published in the OJ on 24 July 2026 and in force from 27 July 2026. **[UNVERIFIED against the Official Journal]**. — [aiacto.eu](https://www.aiacto.eu/en/blog/digital-omnibus-ai-act-report-2027); [Usercentrics](https://usercentrics.com/knowledge-hub/eu-ai-act-high-risk-delay-article-50-transparency-consent/) (this page is internally inconsistent); Council document [ST-6969-2026-REV-1](https://data.consilium.europa.eu/doc/document/ST-6969-2026-REV-1/en/pdf) (not opened)
- Sources conflict on Article 50 transparency timing. White & Case says most of it applies from 2 Aug 2026 as scheduled. VerifyWise lists Art. 50(2) watermarking as moved to 2 Dec 2026. — [White & Case](https://www.whitecase.com/insight-alert/eu-agrees-digital-omnibus-deal-simplify-ai-rules); [VerifyWise](https://verifywise.ai/blog/eu-ai-act-omnibus-what-changed)
- Art. 26(6): deployers must keep automatically generated logs, to the extent those logs are under their control, for at least six months unless other law provides otherwise. Financial institutions can keep them within existing governance documentation. — [AI Act Service Desk, Art. 26](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-26); [RTR Austria](https://www.rtr.at/rtr/service/ki-servicestelle/ai-act/Deployer_obligations.en.html)
- Art. 27 FRIA: bodies governed by public law, private entities providing public services, and deployers of Annex III 5(b) (creditworthiness) and 5(c) (life/health insurance pricing) systems must assess fundamental-rights impact before first use. Where a GDPR Art. 35 DPIA already covers some of this, the FRIA complements it. — [AI Act Service Desk, Art. 27](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-27); [artificialintelligenceact.eu Art. 27](https://artificialintelligenceact.eu/article/27/)
- The Commission published a **draft FRIA template** (a questionnaire) for feedback in Nov 2026. — [Addleshaw Goddard](https://www.addleshawgoddard.com/en/insights/insights-briefings/2026/technology/eu-ai-act-commission-publishes-draft-fundamental-rights-impact-assessment-template/); [LexisNexis News 16/11/2026](https://www.lexisnexis.co.uk/legal/news/commission-seeks-feedback-on-draft-fundamental-rights-impact-assessment-template-under-eu-ai-act)
- IAPP published a piece on "deployer evidence gaps SMEs will miss" ahead of the original 2 Aug 2026 date. Its title frames evidence and documentation as the gap. — [IAPP](https://iapp.org/news/a/eu-ai-act-deployer-evidence-gaps-smes-will-miss-before-2-aug-2026)
- ISO/IEC 42006:2025 (published July 2025) adds requirements for bodies that audit and certify AI management systems against ISO/IEC 42001, supplementing ISO/IEC 17021-1. — [ISO](https://www.iso.org/standard/44546.html); [BSI press release](https://www.bsigroup.com/en-GB/insights-and-media/media-centre/press-releases/2025/july/bsi-publishes-standard-to-ensure-quality-among-growing-ai-audit-market); [ANAB](https://blog.ansi.org/anab/iso-iec-42006-2025-aims-audit-certification/)
- ICAEW notes that 42006 covers only audits against 42001, not AI audit and assurance in general. — [ICAEW](https://www.icaew.com/insights/viewpoints-on-the-news/2025/aug-2025/new-standard-for-firms-certifying-ai-management-systems)

### Inferences
- The FRIA, the Art. 26 logs and the human-oversight duty together amount to a statutory "can you reconstruct and justify this AI-assisted decision?" requirement for public bodies, banks and insurers. That is JUDICIUM's core question. The template being still in draft (Nov 2026) suggests tooling is immature.
- The 2027/2028 delay weakens deadline-driven urgency for 2027 sales. Pitch "readiness and evidence building" rather than "comply by August".
- 42001/42006 certify the *management system*, not individual decisions. A per-decision defensibility tool would sit beneath them as evidence for audits. It would not compete with them.

### Gaps
- I did not fetch the Art. 14 (human oversight) or Art. 86 (right to explanation of individual decision-making) text in this session. Both are relevant, so cite them from the primary AI Act text.
- I did not research NIST AI RMF (AI 100-1, Jan 2023) or its GenAI profile in this session. ISO/IEC 42001 (Dec 2023) appears only through the 42006 sources.
- Whether the Omnibus changed Art. 26/27 content (and not only the dates) is not confirmed. The Gibson Dunn page could not be reached.

## 2. Government: duty to give reasons and automated decisions

### Takeaway
There is a strong legal basis for justified, reconstructable decisions: the CJEU's 2025 GDPR ruling, Norway's new Public Administration Act, and three major scandal inquiries. All three scandals point to undocumented or unexaminable decision logic as a root failure.

### Cited Findings
- **CJEU C-203/22 Dun & Bradstreet Austria (27 Feb 2025):** under GDPR Art. 15(1)(h), the controller must describe "the procedure and principles actually applied" so the person can understand how their data were used, including how different data would have changed the result. Merely communicating the algorithm is not enough. Trade-secret claims go to the authority or court for balancing. — [CJEU press release 22/25](https://curia.europa.eu/jcms/upload/docs/application/pdf/2025-02/cp250022en.pdf); [CMS analysis](https://cms.law/en/fra/news-information/cjeu-landmark-ruling-on-the-right-of-access-and-automated-decision-making)
- **Norway:** the Storting adopted a new Public Administration Act (forvaltningsloven) on 11 June 2025, replacing the 1967 Act (Prop. 79 L (2024–2025), building on NOU 2019:5). Under § 1(3), an agency may not make automated decisions covered by GDPR Art. 22 without specific legal authority. A separate provision (§ 12) governs rights and duties in automated decisions, and the King may issue regulations on automated case-handling systems. **Entry-into-force date not found.** — [Stortinget lovvedtak 119 (2024–2025)](https://stortinget.no/no/Saker-og-publikasjoner/Vedtak/Beslutninger/Lovvedtak/2024-2025/vedtak-202425-119/); [Innst. 478 L (2024–2025)](https://stortinget.no/no/Saker-og-publikasjoner/Publikasjoner/Innstillinger/Stortinget/2024-2025/inns-202425-478l/?all=true); [Prop. 79 L](https://www.stortinget.no/id/PRP/79/20242025/000)
- **Australia, Robodebt Royal Commission** (final report 7 July 2023, 57 recommendations). It recommended a consistent legal framework for automation in government services, a review pathway for affected people, plain-language explanations, and making business rules and algorithms available for independent expert scrutiny. — [Parliamentary Library FlagPost](https://www.aph.gov.au/About_Parliament/Parliamentary_departments/Parliamentary_Library/FlagPost/2023/July/Robodebt-RC-legislative-recommendations); [iTnews](https://www.itnews.com.au/news/robodebt-report-calls-for-automated-decision-making-review-body-597734)
- Robodebt also recommended that new policy proposals state whether legislative change is needed and include the underlying legal advice. — [APRA copy of RC overview](https://www.apra.gov.au/sites/default/files/2024-02/Robodebt%20Royal%20Commision%20-%20Overview%20of%20Final%20Report.pdf); [Canberra Times](https://www.canberratimes.com.au/story/8260587/)
- **Netherlands, childcare benefits (toeslagenaffaire):** the parliamentary inquiry report "Unprecedented injustice" (Dec 2020) found violations of rule-of-law principles. The government resigned in Jan 2021. Amnesty says the risk-profiling algorithm had racial profiling "baked into" its design. — [DutchNews](https://www.dutchnews.nl/2020/12/unparalleled-wrong-was-done-to-parents-accused-of-childcare-fraud-report/); [Amnesty](https://www.amnesty.org/en/latest/news/2021/10/xenophobic-machines-dutch-child-benefit-scandal/)
- The Dutch DPA fine amount is reported differently: €2.75m ([netzpolitik](https://netzpolitik.org/?p=350870)) versus a "new" €3.7m fine (Politico, cited in search summary). These may be two separate fines. **[UNRESOLVED]**
- Dec 2026: NL Times reports that the Benefits Agency still uses an algorithm with serious documented flaws and that it is missing from the national algorithm register. — [NL Times, 5 Dec 2026](https://nltimes.nl/2026/12/05/dutch-benefits-agency-still-uses-flawed-algorithm-criticized-data-risks)
- **UK Post Office Horizon Inquiry:** Volume 1 of the final report (8 July 2025) covers human impact and redress. A later volume will address causes and accountability. As of 15 Dec 2025 the inquiry site said work on the remainder was underway. — [Inquiry, Vol. 1](https://www.postofficehorizoninquiry.org.uk/volume-1-post-office-horizon-it-inquirys-final-report); [The Register](https://www.theregister.com/2025/07/08/post_office_horizon_inquiry/)

### Inferences
- "Can the organisation reconstruct its reasoning six months later?" matches what the Robodebt recommendations, Dun & Bradstreet and the Norwegian Act § 12 regime demand. Government is the sector with the clearest legal pull, though public procurement cycles are slow.
- In Norway, the forthcoming regulations on automated case handling could create a concrete local opening. Monitor them.

### Gaps
- EU Charter Art. 41 (duty to give reasons) and the current forvaltningsloven § 24–25 reasoning rules were not fetched this session.
- Ombudsman and audit-office reports on poorly documented decisions (e.g. Riksrevisjonen, Sivilombudet, UK NAO) were not searched.
- Horizon Volume 2 status as of Dec 2026 is unknown.

## 3. Banks and insurance

### Takeaway
Model risk management rules require documentation, validation and "effective challenge". The US replaced SR 11-7 with SR 26-2 in April 2026, which is more principles-based and proportionate. US consumer-credit rules require specific reasons for adverse decisions even when complex algorithms are used.

### Cited Findings
- **SR 26-2 (17 Apr 2026)**, the interagency Revised Guidance on Model Risk Management (Fed, FDIC, OCC; OCC Bulletin 2026-13), supersedes SR 11-7 (2011) and SR 21-8 (BSA/AML models). — [Fed SR 26-2 page as indexed](https://www.federalreserve.gov/supervisionreg/srletters/SR2602.htm) (could not open); [KPMG reg alert](https://kpmg.com/kpmg-us/content/dam/kpmg/pdf/2026/model-risk-management-revised-interagency-guidance-reg-alert.pdf); [CRA Insights](https://www.crai.com/insights-events/publications/model-risk-management-guidance-sr-26-2-in-the-era-of-ai/)
- Commentators say SR 26-2 keeps the core pillars (development, validation, monitoring, governance, documentation, vendor oversight) with more emphasis on proportionality and materiality. One source (Domino glossary) says generative and agentic AI are **outside its scope**. **[UNVERIFIED against primary text]** — [Domino](https://domino.ai/data-science-dictionary/sr-26-2); [Mondaq/Ankura](https://www.mondaq.com/unitedstates/financial-services/1799428/validating-models-under-sr-26-2-what-changes-for-regional-and-community-banks)
- **UK PRA SS1/23** was published 17 May 2023 and effective 17 May 2024. It applies to banks with internal-model approval. A reported 23 Apr 2026 amendment states its expectations are not conditions for model approval and brings stress-test models into scope. **[secondary sources only]** — [RiskHub](https://riskhub.org/blogs/pra-ss123-understanding-the-uks-model-risk-management-framework); [Broadgate](https://www.broadgatesearch.com/blog/model-risk-management-uk-vs-us-ss1-23-sr-26-2)
- **CFPB Circular 2022-03:** ECOA and Regulation B do not permit creditors to use complex algorithms if that means they cannot give specific and accurate reasons for adverse action. — [CFPB](https://www.consumerfinance.gov/compliance/circulars/circular-2022-03-adverse-action-notification-requirements-in-connection-with-credit-decisions-based-on-complex-algorithms/)
- A CFPB final rule published 22 Apr 2026 (effective 21 July 2026) amends Regulation B: it removes disparate-impact liability and narrows discouragement. The reported changes do not touch the adverse-action provisions. — [Venable](https://www.venable.com/insights/publications/2026/05/cfpb-makes-significant-changes-to-regulation-b); [Greenberg Traurig](https://www.gtlaw.com/en/insights/2026/5/cfpb-final-rule-revises-ecoa-framework-narrows-disparate-impact-and-discouragement-standards)
- In the EU, credit-scoring and life/health insurance pricing AI fall under the FRIA (see §1). — [AI Act Service Desk Art. 27](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-27)
- Noise in professional judgement: Kahneman's noise audit at a large insurer (48 underwriters) found a median difference of about 55% in premiums set for identical cases. Executives had expected about 10%. One interview gives "closer to 50%". — [strategy+business](https://strategy-business.com/article/How-noisy-is-your-company); [Insurance Thought Leadership](https://www.insurancethoughtleadership.com/index%2ephp/our-big-problem-noise); [McKinsey Quarterly](https://www.mckinsey.com/capabilities/strategy-and-corporate-finance/our-insights/sounding-the-alarm-on-system-noise)

### Inferences
- Banks already pay for model validation (MRM). JUDICIUM's opening is in *decisions* made using models and GenAI, which may fall outside SR 26-2 if the Domino reading is right. That is a possible white space.
- The US deregulatory drift (Reg B, proportionality) reduces US compliance pull. The EU FRIA and GDPR/CJEU pull is stronger.

### Gaps
- EBA guidelines (loan origination and monitoring, internal governance) were not searched.
- Whether Circular 2022-03 has been withdrawn in 2025–26 is not confirmed.

## 4. Hospitals and clinical AI

### Takeaway
Guidance exists (WHO 2024, FDA 2026 CDS guidance), but it mostly targets regulators and developers. Hospital-level documentation of AI-assisted decisions is less codified. That is a possible gap, but not well evidenced this session.

### Cited Findings
- WHO's "Ethics and governance of AI for health: Guidance on large multi-modal models" (18 Jan 2024) has over 40 recommendations. They include mandatory post-release auditing and impact assessments by independent third parties when LMMs are deployed at scale. — [WHO news](https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models); [WHO publication](https://www.who.int/publications-detail-redirect/9789240084759)
- FDA issued revised final Clinical Decision Support software guidance on 29 Jan 2026, which supersedes the 2022 version. The AI-enabled device software functions lifecycle guidance (7 Jan 2025) was still listed as draft. — [FDA digital health guidances](https://fda.gov/medical-devices/digital-health-center-excellence/guidances-digital-health-content); [HHS copy of draft](https://www.hhs.gov/guidance/sites/default/files/hhs-guidance-documents/FDA/guidance-ai-enabled-device-software-functions.pdf)

### Inferences
- Non-device CDS is excluded from FDA oversight. Hospitals using such tools carry governance responsibility themselves, which is a plausible buyer need. **[inference]**

### Gaps
- NHS (e.g. AI and digital regulations service, DCB0129/DCB0160 clinical safety standards) was not searched.
- No practitioner complaint data for hospitals was found.

## 5. Pharma: substantiation of claims

### Takeaway
FDA promotional enforcement rose sharply after a September 2025 presidential memorandum on DTC advertising. Letters cite claims that lack adequate clinical support, which shows active demand for claim-evidence traceability.

### Cited Findings
- A wave of OPDP untitled and warning letters followed a September 2025 presidential memorandum on DTC advertising. Some letters asserted that claims lacked adequate support from clinical evidence. — [Covington 2025 year in review](https://www.cov.com/en/news-and-insights/insights/2026/03/fda-advertising-and-promotion-enforcement-activities-2025-year-in-review); [King & Spalding](https://www.kslaw.com/insights/articles/2025-year-in-review-fda-drug-and-device-advertising-and-promotion-enforcement); [Sidley](https://www.sidley.com/en/insights/newsupdates/2025/09/paths-forward-in-the-wake-of-fdas-crackdown-on-prescription-drug-ads)
- FDA has said that claims from open-label studies or analyses with potential reporting bias do not meet the standard. The KISQALI letter challenged quality-of-life claims based on exploratory rather than prespecified endpoints. — [Covington](https://www.cov.com/en/news-and-insights/insights/2026/03/fda-advertising-and-promotion-enforcement-activities-2025-year-in-review)
- Sheppard Mullin: of more than 80 warning letters, one concerned an AI platform. — [Sheppard Mullin](https://www.sheppard.com/insights/blogs/fda-unleashes-wave-of-enforcement-the-industry-faces-a-crackdown-on-drug-advertising)

### Inferences
- The "Does the conclusion exceed the evidence?" check maps directly onto OPDP's objections (exploratory endpoints, open-label bias). Pharma medical-legal-regulatory (MLR) review is an established budget line, and existing MLR tools (e.g. Veeva PromoMats) are incumbents. **[incumbent naming is from general knowledge, not checked this session]**

### Gaps
- EFPIA Code, EMA/national (e.g. ABPI/PMCPA) claim rules were not found.

## 6. Universities and publishers

### Takeaway
Paper mills have produced retractions at a scale that costs publishers real money. That shows a need for claim and evidence scrutiny, but buyers there tend to want fraud detection more than decision defensibility.

### Cited Findings
- Hindawi retracted more than 8,000 articles in 2023, "more than we've ever seen in a single year from all publishers combined". — [Retraction Watch, 19 Dec 2023](https://retractionwatch.com/2023/12/19/hindawi-reveals-process-for-retracting-more-than-8000-paper-mill-articles/)
- A Nature analysis found more than 10,000 retractions in 2023, of which Hindawi accounted for more than 8,000 (cited via secondary source). Wikipedia gives over 7,000 for Hindawi, so figures vary by date. — [GWU Himmelfarb blog](https://blogs.gwu.edu/himmelfarb/tag/paper-mills); [Wikipedia](https://en.wikipedia.org/wiki/Hindawi_(publisher))
- Wiley's Hindawi problem cost an estimated $35–40m in lost revenue for the fiscal year. Another report says $18m. **[conflicting figures]** — [Retraction Watch](https://retractionwatch.com/2023/12/19/)

### Gaps
- Peer-review load data and research-integrity regulations (e.g. the UK Concordat, the Norwegian research ethics act) were not searched.

## 7. Corporate boards

### Takeaway
Surveys show boards lack AI knowledge and formal AI oversight structures. I found no survey that directly measures poor documentation of board decisions.

### Cited Findings
- Deloitte Global Boardroom Program (695 respondents, 56 countries, Jan–Feb 2025): 45% say AI is not on the board agenda, and 79% say their boards have limited, minimal or no AI knowledge or experience. — [Deloitte](https://www.deloitte.com/global/en/issues/trust/progress-on-ai-in-the-boardroom-but-room-to-accelerate)
- NACD 2025 private-company survey: more than 38% set aside committee time for AI, but only 18% have incorporated AI oversight into board charters. — [NACD](https://www.nacdonline.org/all-governance/governance-resources/governance-surveys/surveys-benchmarking/2025-private-company-board-practices-oversight-survey/2025-board-practices-oversight-ai)
- Stanford Directors' Network interviews (n=20, regulated industries): 80% had no formal AI ethics or responsibility policies or scorecards, and 70% said their boards lacked clearly defined AI governance responsibility. The sample is small. — [Stanford GSB, 10 Nov 2026](https://www.gsb.stanford.edu/index%2ephp/node/631346)

### Gaps
- Director-duty law (e.g. Delaware Caremark, UK Companies Act s.172/174, Norwegian aksjeloven) was not researched this session.

## 8. Big Four and AI assurance

### Takeaway
ISAE 3000 (Revised) is the general framework that "AI assurance" engagements rely on. ISO/IEC 42006 now governs 42001 certification bodies. I found no dedicated IAASB AI-assurance standard.

### Cited Findings
- ICAEW treats ISAE 3000 as the framework an engagement must follow to count as independent AI assurance. — [ICAEW](https://www.icaew.com/technical/technology/artificial-intelligence/icaew-centre-for-ai-assurance/what-constitutes-independent-ai-assurance)
- ISAE 3000 (Revised) covers any assurance engagement other than audits or reviews of historical financial information. — [IAASB](https://www.iaasb.org/publications/isae-3000-revised-assurance-engagements-other-audits-or-reviews-historical-financial)
- IAASB technology work covers AI under ISQM 1 and ISA 220 through a technology quality-management workstream. — [IAASB](https://www.iaasb.org/consultations-projects/technology-quality-management-workstream)

### Inferences
- Assurance providers need a documented subject matter and criteria to test. A tool that produces traceable findings on a decision against stated criteria could serve as an input to an ISAE 3000 engagement. This is an inference, not a validated buyer statement.

### Gaps
- No IAASB AI-specific project was confirmed. Big Four service-line statements on "decision assurance" were not searched.

## 9. Practitioner surveys on AI governance and documentation

### Cited Findings
- IAPP/Credo AI AI Governance Profession Report 2025 (671 respondents, surveyed spring 2024): 77% of organisations are working on AI governance. 49% report a lack of internal understanding of AI governance obligations. 61% cite an absence of tangible AI governance metrics. 39% have an AI governance committee. — [IAPP](https://iapp.org/resources/article/ai-governance-profession-report/); [Treasury & Risk](https://www.treasuryandrisk.com/2025/04/21/ai-governance-efforts-hindered-by-organizations-lack-of-understanding-budget)

### Gaps
- Forum and LinkedIn practitioner complaints were not collected. The search tools return poor results for those, and quoting them would be weak evidence.
