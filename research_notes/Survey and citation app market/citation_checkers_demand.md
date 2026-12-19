# Demand for, and complaints about, reference-verification / fabricated-citation checkers

Research date: 2026-12-19. Scope: evidence of problem size, who feels the pain, complaints about existing tools, and unmet feature requests.

**How this was gathered, and its limits.** Web search worked, but most of the primary pages could not be fetched from this session. The network refused nature.com, pmc.ncbi.nlm.nih.gov, mental.jmir.org, arxiv.org, insidehighered.com, rollingstone.com and retractionwatch.com. So most figures below come from search-engine summaries of those pages, not from my own reading of the full text. Read each figure as "reported by [source], per the search summary". Re-check figures against the original before publishing. Items I recall but could not confirm are marked [UNVERIFIED]. I searched for Reddit threads but reached none directly. One r/Professors thread surfaced only through a mirror. I found no app-store reviews.

## Q1. How big is the problem? Published evidence on AI-fabricated references, and notable incidents 2023–2026

### Takeaway
Controlled studies from 2023–2025 report that large shares of chatbot-generated references are fabricated, from tens of percent upwards depending on model and topic. The clearest population-level evidence is a 2026 Lancet correspondence. It scanned 97.1 million references and found the rate of PubMed Central papers citing at least one non-existent work rose from about 1 in 2,828 (2023) to 1 in 277 (early 2026). Courts, government reports and top AI conferences have all published fabricated citations.

### Cited Findings
**Controlled studies of chatbot output**
- Bhattacharyya et al., *Cureus* (2023): of 115 references in ChatGPT-3.5-generated medical papers, 47% were fabricated — [PMC10277170](https://pmc.ncbi.nlm.nih.gov/articles/PMC10277170/) (figure from search summary; page not reachable). The split I recall for the rest, about 46% authentic but inaccurate and 7% authentic and accurate, is [UNVERIFIED].
- Walters & Wilder, *Scientific Reports* (2023): across 42 topics, 55% of GPT-3.5 citations and 18% of GPT-4 citations were fabricated, "according to a later summary" — [Nature/Sci Rep PDF](https://www.nature.com/articles/s41598-023-41032-5.pdf). The total sample I recall (636 citations) is [UNVERIFIED].
- Linardon et al., *JMIR Mental Health* (2025, doi 10.2196/80371): an experiment on GPT-4o literature reviews, varying topic familiarity and prompt specificity — [JMIR Mental Health](https://mental.jmir.org/2025/1/e80371). I could not get its headline fabrication rate (see Gaps).
- An arXiv preprint (2025) compared 8 chatbots on bibliographic reference retrieval. Its title says "Grok and DeepSeek outperform ChatGPT, but none are fully accurate". The search summary reports a 38% hallucination rate for ChatGPT, with 78% of its journal-article references fabricated — [arXiv 2505.18059](https://arxiv.org/pdf/2505.18059). This is a preprint, not peer-reviewed, and I could not confirm the numbers.
- University of Michigan library study (chemistry class): students were told explicitly to verify and correct AI-generated bibliographies, yet fabricated references still appeared in 49% of student reports. Students reported spending "often more than an hour" validating references. Only 58% of the citations students verified as authentic were relevant to the essay topic — [UMich Library "Tiny Studies" blog](https://blogs.lib.umich.edu/tiny-studies/fake-it-%E2%80%98til-you-make-it-how-chemistry-students-grapple-generative-ai-and-citation).

**Published literature (population-level)**
- Topaz et al., *Lancet* correspondence (2026), as covered by Retraction Watch on 7 May 2026. The team scanned about 2.5 million PMC Open Access papers (1 Jan 2023 – 18 Feb 2026) and 97.1 million references. They found 4,046 fabricated references in 2,810 papers. Rates per year: 1 in 2,828 papers (2023), 1 in 458 (2025), 1 in 277 (first seven weeks of 2026). Each reference was checked against PubMed, Crossref, OpenAlex and Google Scholar. The reported precision was 91%, so some flags are false positives. Critics noted the study did not separate critical references from incidental ones — [Retraction Watch](https://retractionwatch.com/2026/05/07/one-in-277-pubmed-indexed-papers-in-2026-shows-fabricated-references-says-analysis/); [CIDRAP](https://www.cidrap.umn.edu/anti-science/review-uncovers-rising-rate-fake-references-published-biomedical-papers).
- NeurIPS 2025 (reported Jan 2026): GPTZero scanned the accepted papers (4,841 per TechCrunch; "more than 4,000" per Fortune). Reported counts differ: about 100 hallucinated citations across 51 papers (TechCrunch, The Register), or at least 53 papers (Fortune). NeurIPS said that even if 1.1% of papers have incorrect references, the content is "not necessarily invalidated" — [TechCrunch](https://techcrunch.com/2026/01/21/irony-alert-hallucinated-citations-found-in-papers-from-neurips-the-prestigious-ai-conference); [Fortune](https://fortune.com/2026/01/21/neurips-ai-conferences-research-papers-hallucinations/); [The Register](https://www.theregister.com/2026/01/22/neurips_papers_contaiminated_ai_hallucinations/). GPTZero earlier found 50 hallucinated citations in ICLR submissions under review. Fortune reports ICLR then hired GPTZero to check future submissions — [Fortune](https://fortune.com/2026/01/21/neurips-ai-conferences-research-papers-hallucinations/). Note that GPTZero is a vendor reporting on its own product's results.
- An academic analysis of the NeurIPS cases put it at 53 published papers, about 1% of accepted papers — [arXiv 2602.05930](https://arxiv.org/html/2602.05930v1).

**Retractions and corrections (Retraction Watch, 2025–2026)**
- Mar 2026: hospital librarian Jessica Waite found that 12 of 14 references in a Springer Nature paper (*Digestive Diseases and Sciences*, on bowel surgery management) did not exist. The author said the references were submitted in error. Springer Nature's research-integrity director said simple hallucinated-reference tools "can produce false positives" — [Retraction Watch](https://retractionwatch.com/2026/03/06/librarian-finds-preposterous-number-of-fake-references-in-paper-from-springer-nature-journal).
- 2026: *Journal of Medical Ethics* retracted a paper by a high-school student for non-existent references (plus peer-review manipulation) — [Retraction Watch](https://retractionwatch.com/2026/07/06/ethics-journal-retracts-paper-by-high-school-student-for-ai-peer-review-manipulation/).
- Nov 2026: Taylor & Francis retracted an editorial in *Journal of Further and Higher Education* after the authors could not verify its references. In the same week, a Polish sports journal said it would correct papers by its editor-in-chief that contained non-existent references — [Retraction Watch](https://retractionwatch.com/2026/11/19/journal-further-higher-education-taylor-francis-retraction-editors-fake-references/).
- Nov 2025: a flagged Springer Nature paper where 5 of 17 references appear not to exist, 3 have wrong DOIs or links, and 1 is retracted — [Retraction Watch Nov 2025 archive](https://retractionwatch.com/2025/11/).

**Courts**
- Damien Charlotin's AI Hallucination Cases database held an estimated 712 decisions worldwide by late Dec 2025, about 90% of them written in 2025, and was adding 5–6 a day — [Bloomberg Law, 29 Dec 2025](https://news.bloomberglaw.com/litigation/ai-faked-cases-become-core-issue-irritating-overworked-judges). Earlier snapshots conflict: 10 rulings (2023), 37 (2024) and 73 (Jan–May 2025) per Business Insider, versus other counts in Mashable — [Yahoo/BI syndication](https://www.yahoo.com/news/ai-hallucinations-court-documents-growing-103301810.html).
- Stanford CIS (Pfefferkorn, Oct 2025) analysed 114 U.S. cases with attorneys, excluding pro se litigants. Only 34 (30%) identified the AI tool used — [Stanford CIS](https://cyberlaw.stanford.edu/blog/2025/10/whos-submitting-ai-tainted-filings-in-court/).
- As of early June 2026, the U.S. count stood at 1,058 cases, per a UNC law library post — [UNC Law Library](https://library.law.unc.edu/2026/06/handling-hallucinations-a-reflection/).

**Government and consultancy reports**
- MAHA report (US, May 2025): at least 7 problematic citations. Four cited papers that do not exist and three mischaracterized findings. The White House called them "formatting issues", and the revised version replaced the citations — [PolitiFact](https://www.politifact.com/article/2025/may/30/MAHA-report-AI-fake-citations/).
- Deloitte: a ~$290,000 report for the Australian government (published July 2025) and a ~CAD 1.6M health report for a Canadian provincial government (Nov 2025) both contained AI-generated errors, including fabricated citations. Deloitte admitted using Azure OpenAI on the Canadian report — [Fortune](https://fortune.com/2025/11/25/deloitte-caught-fabricated-ai-generated-research-million-dollar-report-canada-government/); [Entrepreneur](https://www.entrepreneur.com/business-news/deloitte-detected-using-fake-ai-citations-in-1-million/500072).

### Inferences
- The problem is measurable, growing and spans sectors (biomedicine, ML, law, government). The PMC trend (1/2,828 → 1/277 in about three years) is the strongest single "market is growing" signal. Note it measures papers with at least one fabricated reference, not the share of references.
- Several incidents were caught by a human (a librarian, a judge, a reporter) rather than by any tool. That suggests verification is not yet built into submission workflows.

### Gaps
- Linardon et al. (JMIR Mental Health 2025) headline figures: the page could not be fetched. Do not quote a rate until checked.
- Exact sample sizes for Walters & Wilder and the Cureus study need confirming against full text.
- No authoritative year-end 2025 count for the court database. Counts differ by snapshot.

## Q2. Who feels the pain, and what do they say?

### Takeaway
The burden falls on the people downstream of the writer: markers, librarians, editors and reviewers, and judges. Students also lose time checking AI output. The evidence for each group is mostly reported anecdote, with a few quantified claims. Several of those come from vendors or secondary reporting.

### Cited Findings
- **Teachers and markers.** GPTZero (a vendor) says "some teachers report that checking citations can double or even triple their marking time" — [GPTZero blog](https://gptzero.me/news/hallucitations-the-new-ai-plagiarism-problem/). This is anecdotal and comes from a vendor with an interest in the claim.
- **Professors (Reddit).** An r/Professors thread (5 Apr 2025, seen via a mirror) has a professor saying they start grading by checking that references are real and give fake references a zero. Commenters recommended reporting to academic integrity — [r/Professors via libreddit mirror](https://libreddit.winscloud.net/r/Professors/comments/1jsfh1d/what_is_going_on). This is a single thread.
- **Instructors.** Terence Day (Okanagan College) says fake references are "very easy" to spot by looking them up. He proposes students hyperlink each reference, and published the method in *The Professional Geographer* — [Fox News](https://www.foxnews.com/tech/busted-professor-flushing-students-use-chatgpt).
- **Librarians.** By "some estimates", librarians waste up to 15% of their work hours on requests for non-existent records suggested by ChatGPT or Gemini — [Rolling Stone](https://www.rollingstone.com/culture/culture-features/ai-chatbot-journal-research-fake-citations-1235485484/) (search summary; the original source of the estimate was not identified). Treat this as [UNVERIFIED] until traced. The Waite case above shows librarians also acting as de-facto fraud detectors.
- **Journal editors.** *Inside Higher Ed* (6 Mar 2026) is headlined "journal submissions riddled with AI-created fake [references]" — [Inside Higher Ed](https://www.insidehighered.com/news/faculty-issues/books-publishing/2026/03/06/journal-submissions-riddled-ai-created-fake). I could not fetch the body. Editors also appear as offenders: the Polish sports journal's EIC and the T&F editorial above.
- **Peer reviewers.** NeurIPS papers with fabricated citations passed "three or more reviewers" per paper — [Fortune](https://fortune.com/2026/01/21/neurips-ai-conferences-research-papers-hallucinations/).
- **Judges and lawyers.** Bloomberg Law frames AI-faked cases as "irritating overworked judges" — [Bloomberg Law](https://news.bloomberglaw.com/litigation/ai-faked-cases-become-core-issue-irritating-overworked-judges).
- **School level.** Science-fair judges warn students not to trust AI for citations — [Science News Explores](https://www.snexplores.org/article/dont-trust-ai-for-help-with-citations-science-fair-judges-warn).
- **Users of the AI tools themselves.** An OpenAI community thread reports ChatGPT generating unverified academic references "despite explicit instructions" — [OpenAI Community](https://community.openai.com/t/chatgpt-generated-unverified-academic-references-despite-explicit-instructions/1387692).
- Real but irrelevant references are a second problem beyond fabrication. University of Sydney guidance is titled "When a real reference isn't real evidence" — [Teaching@Sydney](https://educational-innovation.sydney.edu.au/teaching@sydney/?p=26188). The UMich 58% relevance figure is above.

### Inferences
- The strongest buyers are institutions (journals, publishers, conferences, law firms, universities), not individual students. ICLR hiring GPTZero is a concrete example of institutional purchase.
- Students are a large but price-sensitive group. Their need is pre-submission self-checking, which matters because fabricated references can mean a zero or an integrity referral.

### Gaps
- I could not access Reddit directly (r/AskAcademia, r/GradSchool, r/academia, r/Zotero). No verbatim posts beyond the one mirrored r/Professors thread.
- No app-store reviews found for citation-verification apps. I could not confirm that any mobile-first checker with meaningful reviews exists.
- No survey data quantifying time spent by editors and reviewers.

## Q3. Complaints about existing tools

### Takeaway
Existing tools fall short in four documented ways. Detectors trade recall against false positives. Coverage depends on identifiers and databases, so books, grey literature and non-indexed works are at risk of false flags. Mainstream plagiarism/AI detectors reportedly do not check references at all. Billing and trust complaints exist for at least one tool (scite). I found no direct evidence on mobile use or manuscript-upload privacy.

### Cited Findings
- **Recall vs false positives.** A 2026 arXiv evaluation ("Detecting Hallucinated and Suspicious Citations: What Current Tools Can and Cannot Do") reports that RefChecker and CheckIfExist caught more problematic references but produced many false positives. HalluCiteChecker and BibCheck produced fewer false positives but missed more. It also warns that "not found" may only mean absent from the queried sources, and that a found reference can still carry wrong metadata — [arXiv 2607.22693](https://arxiv.org/pdf/2607.22693) (search summary; not fetched). Springer Nature's integrity director makes the same false-positive point — [Retraction Watch](https://retractionwatch.com/2026/03/06/librarian-finds-preposterous-number-of-fake-references-in-paper-from-springer-nature-journal). Even the Lancet study's own system had 91% precision — [Retraction Watch](https://retractionwatch.com/2026/05/07/one-in-277-pubmed-indexed-papers-in-2026-shows-fabricated-references-says-analysis/).
- **Books, non-English and humanities sources.** I found no study that specifically tests false-positive rates on these. Database-lookup checkers (PubMed/Crossref/OpenAlex) structurally risk flagging non-indexed works, as the "not found ≠ fake" caveat above implies. That is an inference, not a measured finding.
- **AI and plagiarism detectors don't check references.** One source says current AI-detection tools such as Turnitin do not flag fabricated references, leaving markers to check manually (search summary; specific page not identified among results). Treat as [UNVERIFIED] until confirmed against Turnitin documentation.
- **Zotero.** Its retraction alerts (Retraction Watch integration) cover only items with a DOI or PMID, which is about three-quarters of Retraction Watch data. Users asked to mark non-identifier items as retracted and were told it is not currently possible — [Zotero blog](https://www.zotero.org/blog/retracted-item-notification/); [Zotero forum](https://forums.zotero.org/discussion/107664/mark-item-as-retracted). A 2026 thread asks whether Zotero should also check Crossref's retraction data — [Zotero forum](https://forums.zotero.org/discussion/130655/). There are also bug threads (e.g. retraction alerts not working in Zotero 8 beta) — [Zotero forum](https://forums.zotero.org/discussion/comment/506529/). I found no Zotero feature that checks whether a citation exists.
- **scite.** Trustpilot rating reported as 1.83/5 (24 reviews). The summarized top complaints are auto-renewal without warning, no refunds, and "delusional and completely innacurate academic references" (sic) from its AI assistant — [Trustpilot](https://au.trustpilot.com/review/scite.ai) (via a secondary summary; not verified directly). G2 reviewers by contrast praise accuracy and time saved — [G2](https://www.g2.com/products/scite-ai/reviews). Official pricing lists Basic at $20/month or $144/year — [scite pricing](https://scite.ai/pricing.md). Third-party prices conflict.
- **Recite (reciteworks).** A 2023 library post describes red/orange/green flags for mismatched in-text citations and reference lists. That checks consistency, not existence — [Stellenbosch Univ. Library blog](https://blogs.sun.ac.za/libraryresearchnews/2023/04/26/references-all-over-the-place-try-reciteworks/).
- **Publisher-side tools exist.** MDPI's Cite Lens (Dec 2025) flags potentially problematic citations — [MDPI blog](https://blog.mdpi.com/2025/12/01/cite-lens/). There are also open-source tools such as refchecker — [GitHub](https://github.com/markrussinovich/refchecker).

### Inferences
- The core technical weakness is that "not found in database X" is treated as "fake". A tool that separates *not found* from *fabricated*, and handles books, theses, legal sources and non-English works, would address the main complaint editors and researchers raise.
- Recite-style tools check formatting and consistency, and reference managers check retractions only for identified items. Existence-plus-claim-support checking is a separate, still underserved layer.

### Gaps
- No evidence found on manuscript-upload privacy concerns (data retention or training use) for any checker. This is plausibly a real concern, but it is undocumented here.
- No evidence on mobile availability or mobile complaints.
- Nothing found on Mendeley or Edifix complaints.

## Q4. Features people ask for that don't exist

### Takeaway
Explicit feature requests are thin in what I could reach. The clearest documented asks are: retraction and verification coverage beyond DOI/PMID items (Zotero users); low-false-positive detection that separates "not indexed" from "fabricated" (editors, Springer Nature, tool evaluators); and checking that a real reference actually supports the claim (educators). Hyperlinked or verifiable references are proposed as a workflow fix.

### Cited Findings
- Retraction flags for items without DOI/PMID, and Crossref retraction data alongside Retraction Watch — [Zotero forum](https://forums.zotero.org/discussion/107664/mark-item-as-retracted); [Zotero forum 2026](https://forums.zotero.org/discussion/130655/).
- Fewer false positives and better handling of references absent from databases — [arXiv 2607.22693](https://arxiv.org/pdf/2607.22693); [Retraction Watch](https://retractionwatch.com/2026/03/06/librarian-finds-preposterous-number-of-fake-references-in-paper-from-springer-nature-journal).
- Relevance and claim-support checking, not just existence: only 58% of verified-real student citations were relevant — [UMich Library](https://blogs.lib.umich.edu/tiny-studies/fake-it-%E2%80%98til-you-make-it-how-chemistry-students-grapple-generative-ai-and-citation); [Teaching@Sydney](https://educational-innovation.sydney.edu.au/teaching@sydney/?p=26188).
- Required hyperlinks for each reference as a verification aid — [Fox News on Terence Day](https://www.foxnews.com/tech/busted-professor-flushing-students-use-chatgpt).
- Verification built into peer review: ICLR contracted GPTZero for submission checks — [Fortune](https://fortune.com/2026/01/21/neurips-ai-conferences-research-papers-hallucinations/).

### Inferences (not sourced as user requests — candidate gaps)
- Batch checking of a whole bibliography for markers (paste or upload a reference list, get a per-item verdict), with an explanation for each verdict.
- Clear verdict categories (verified / metadata mismatch / not indexed / likely fabricated), so books and non-English works are not branded fake.
- Local or no-retention processing for unpublished manuscripts, a likely differentiator given that the privacy question is undocumented.
- Coverage of legal citations (case law) alongside scholarly ones, given the court-sanctions volume.

### Gaps
- No direct Reddit or app-store evidence of user-voiced feature requests. A follow-up with Reddit access (r/AskAcademia, r/GradSchool, r/Professors, r/Zotero) and app-store review scraping is needed to turn these inferences into evidence.
- Unreachable during this session: nature.com, pmc.ncbi.nlm.nih.gov, mental.jmir.org, arxiv.org, insidehighered.com, rollingstone.com, retractionwatch.com (fetch blocked by network allowlist; content above comes from search-result summaries).
