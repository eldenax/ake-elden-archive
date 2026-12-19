# Citation / reference checkers: competitive landscape (as of 2026-12-19)

Method note: written on 2026-12-19. WebFetch could not reach any site from this session: arxiv.org, apps.apple.com, paperpile.com, www.crossref.org and gptzero.me all failed DNS resolution ("ENOTFOUND", outside the session's allowed network). **All findings below therefore come from web-search result snippets and summaries, not from full pages I read.** App Store details (prices, ratings, review text) and vendor pricing pages could not be opened. Treat every vendor feature claim as the vendor's own description. I did no hands-on testing.

## Which tools exist, who makes them, platforms, pricing, and what they check

### Takeaway
The field is crowded and grew fast in 2026. The main groups are: (a) reference managers with retraction or identifier lookup; (b) citation-context and retraction tools; (c) publisher-side reference editing tools; (d) a burst of web "fake citation checkers", mostly checking Crossref, OpenAlex or Semantic Scholar; (e) open-source research tools from 2026 papers; and (f) a handful of iOS/Mac apps. Almost every tool tests whether a reference *exists*, some test whether its metadata matches, a few test retractions, and very few test whether the source supports the claim.

### Cited Findings

**Reference managers**
- **Zotero** (Corporation for Digital Scholarship; free). It flags retracted items using Retraction Watch data, both in the library and when citing in a word processor. Matching works only for items with a DOI or PMID, which Zotero said covers about 3/4 of Retraction Watch data. The check is privacy-preserving: the client compares partial identifiers with a server list. — [Zotero blog](https://www.zotero.org/blog/retracted-item-notifications/)
- Zotero forum threads say a retraction can appear in the Retraction Watch database search before Crossref's retractions dataset, because entries stay out of the dataset until reviewed. It is unclear whether Zotero queries Crossref directly. — [Zotero forums](https://forums.zotero.org/discussion/130655/)
- **Zotero for iOS** launched in March 2022. It can add books and articles by scanning a book barcode or an article DOI with the camera. This is an identifier lookup, not OCR of a printed reference list. — [Zotero blog: Scan Books](https://www.zotero.org/blog/scan-books-into-zotero-from-your-iphone-or-ipad/); [Zotero iOS support](https://www.zotero.org/support/ios)
- Zotero on Android: sources conflict. The support page lists official iOS and Android apps, a forum post calls Android a beta, and older library guides say there is no first-party Android app. — [Zotero mobile support](https://www.zotero.org/support/mobile); [FSU guide](https://guides.lib.fsu.edu/zotero/install/mobile)
- **Mendeley** (Elsevier): the mobile apps were removed from the App Store and Google Play on 15 March 2021. Users are pointed to the web Reference Manager. — [WUR news](https://www.wur.nl/nl/nieuws/Mendeley-mobile-app-is-no-longer-available.htm)
- **Paperpile** has a free "Citation Checker" that checks each entry of a pasted BibTeX file in real time. Its blog presents it as a tool against hallucinations in preprints. — [Paperpile blog](https://paperpile.com/blog/citation-checker-hallucinations/). Launch date and platforms: [UNVERIFIED] (page unreachable).
- **EndNote** (Clarivate): [NOT FOUND]. Not researched; no evidence found of a fabricated-reference check.
- **Bookends** (iOS/Mac) can scan barcodes and fetch book metadata from Google Books and Open Library. — [App Store listing via search](https://apps.apple.com/se/app/bookends/id739087947)

**Citation-context and retraction tools**
- **scite Reference Check** checks a manuscript's references for retractions, editorial notices and "contrasting" citation evidence. References without DOIs, such as news articles or policy documents, do not appear in the report. — [scite Medium post](https://medium.com/scite/reference-check-an-easy-way-to-check-the-reliability-of-your-references-b2afcd64abc6); [Nature Index](https://www.nature.com/nature-index/news-blog/new-bot-flags-scientific-research-studies-that-cite-retracted-papers)
- scite pricing: sources conflict and are dated. Nature Index (launch period) gives about US$1 per manuscript. JMLA gives tiers from free to $7.99/mo, $19.99/mo and $59.99/mo. GetApp says from $20/mo. The current page, scite.ai/pricing, was not retrieved. — [JMLA](https://jmla.pitt.edu/ojs/jmla/article/view/1331/1396); [GetApp](https://www.getapp.com/all-software/a/scite/)
- **Semantic Scholar**: not researched as a checker. It appears as a *data source* that AtomGPT, RefChecker and others use (see below).

**Publisher-side editing tools**
- **Edifix** (Inera, now documented under Typefi). It parses references and checks or links them against Crossref, PubMed and Retraction Watch. Where Crossref and PubMed conflict it prefers PubMed metadata, because PubMed is curated and Crossref depends on what publishers deposit. It is sold by subscription with a per-reference allowance; references are deducted once restructured or linked. A free trial is mentioned. — [Inera support: what is Edifix](https://support.inera.com/support/solutions/articles/1000201380-what-is-edifix-); [Inera: PubMed/Crossref correction](https://support.inera.com/support/solutions/articles/11000035625-how-are-crossref-and-pubmed-correction-different-why-are-they-different-); [Inera billing](https://support.inera.com/support/solutions/articles/1000080369-will-i-be-charged-for-references-that-edifix-got-wrong-). Current prices: [NOT FOUND]. Web only, for publishers and editors.
- **ReciteWorks** (reciteworks.com) is a web tool that checks in-text citations against the reference list: missing entries, uncited references, name and year mismatches, and some style errors. It is optimised for APA and Harvard, with a free offer and paid plans. It does **not** check whether references exist in a database. — [Stellenbosch library blog](https://blogs.sun.ac.za/libraryresearchnews/2023/04/26/references-all-over-the-place-try-reciteworks/); [ReciteWorks product tour](https://www.reciteworks.com/product-tour). Prices: [NOT FOUND].
- **Crossref Simple Text Query**: a free Crossref web form. You paste references and get back matched DOIs, optionally several candidates per reference and PubMed IDs. It handles journal articles, books and chapters, now up to 1,000 references per submission, and is intended for low-volume use. — [Crossref STQ docs](https://www.crossref.org/documentation/retrieve-metadata/simple-text-query); [STQ form](https://apps.crossref.org/SimpleTextQuery)

**Integrity and AI-detection vendors**
- **GPTZero Hallucination Check / "AI Source Finder"** checks citations against web search and academic databases and flags hallucinated sources and poorly supported claims in essays. — [GPTZero page](https://gptzero.me/hallucination-detector)
  - Use at conferences: GPTZero reported 100 hallucinated citations across 4,841 accepted NeurIPS 2025 papers. Counts of affected papers differ: 51 per TechCrunch and The Register, 53 per GPTZero and an arXiv taxonomy paper. Each flagged citation was checked by hand. — [The Register, 2026-01-22](https://www.theregister.com/2026/01/22/neurips_papers_contaiminated_ai_hallucinations/); [Fortune, 2026-01-21](https://fortune.com/2026/01/21/neurips-ai-conferences-research-papers-hallucinations/); [arXiv 2602.05930](https://arxiv.org/pdf/2602.05930)
  - GPTZero reported 50 hallucinated citations in ICLR 2026 submissions under review. Search summaries say ICLR hired GPTZero to check future submissions. — [GPTZero ICLR](https://gptzero.me/news/iclr-2026/)
  - Pricing, free limits and mobile availability: [UNVERIFIED] (gptzero.me unreachable).
- **Turnitin**: no dedicated fabricated-reference checker found. A Turnitin representative on the community forum said automated reference checks were "not available right now" (date not visible). The educators' workaround is that fabricated references show zero similarity matches. — [Turnitin community forum](https://turnitin.forumbee.com/t/x2yp2ca?r=p8ypbkg); [Langara EdTech](https://iweb.langara.ca/edtech/?p=11598). Status as of late 2026: [UNVERIFIED].
- **Copyleaks Citation Checker** finds each reference in submitted text, identifies the work and verifies it against a trusted source. — [Copyleaks docs](https://docs.copyleaks.com/concepts/features/citation-checker)

**Dedicated web "fake citation checkers" (vendor claims only, no independent testing)**
- **AiCitationChecker** (aicitationchecker.org) cross-checks DOIs, authors, titles and journals against Crossref and OpenAlex. — [site](https://aicitationchecker.org/)
- **NoFakeCites** (free fake citation checker) — [site](https://nofakecites.com/); **CitationEasy Fake Citation Checker** — [site](https://www.citationeasy.com/en/tools/fake-citation-checker); **ProofreaderPro AI Citation Checker** (free) — [site](https://proofreaderpro.ai/ai-citation-checker); **ChatAcademia Hallucination Checker** — [site](https://www.chatacademia.com/agents/hallucination-checker); **Sourcely Citation Verifier** — [site](https://www.sourcely.net/citation-verification). Search summaries say these check pasted lists against Crossref, OpenAlex and Semantic Scholar. Makers, prices and languages: [UNVERIFIED].
- **Citely** (desktop app for Mac and Windows, per WebCatalog) checks references against Crossref, PubMed, arXiv and others, finds original sources, and flags nonexistent or misrepresented citations with side-by-side comparisons. A review notes that the user still has to judge whether the source supports the claim. A 2026 paper groups Citely with commercial auditors that give only a binary Real/Fake label. — [WebCatalog](https://webcatalog.io/en/apps/citely); [Sourcely article, 2026-05-15](https://www.sourcely.net/resources/ai-citation-checkers-catch-broken-fake-misused-references)
- **CiteSure, SwanRef**: [NOT FOUND]. Searches returned nothing.
- **"Recite"** as a hallucination checker: [NOT FOUND]. The only match is ReciteWorks (above), which checks consistency, not existence.

**Open-source and research tools (2026)**
- **RefChecker** (open source on GitHub, markrussinovich/refchecker). It checks arXiv, Semantic Scholar, OpenAlex, Crossref, DBLP and the ACL Anthology, then passes unresolved cases to an LLM deep web search. It was built by the authors of "Phantom References". — [GitHub](https://github.com/markrussinovich/refchecker); [arXiv 2607.00738](https://arxiv.org/html/2607.00738v2)
- **CheckIfExist** combines metadata matching, deterministic pre-filters and LLM-assisted web search. — [arXiv 2602.15871](https://arxiv.org/html/2602.15871v1)
- **HalluCiteChecker** (Sakai, Kamigaito, Watanabe; pip install; command line that scans PDFs, plus a Python API; runs in seconds on a laptop). Its authors say citation extraction is the main bottleneck. AACL 2026 demo. — [ACL Anthology](https://aclanthology.org/2026.aacl-demo.5/); [arXiv 2604.26835](https://arxiv.org/abs/2604.26835)
- **Hallucinator**, **Hallucinated Reference Finder (HalRef)** and **BibCheck** are evaluated in arXiv 2607.22693. — [arXiv 2607.22693](https://arxiv.org/html/2607.22693v2)
- **AtomGPT Hallucination Detector** (web) uses an LLM to extract fields and then matches them against Semantic Scholar. On 100 confirmed-fabricated citations it flagged 66 as hallucinated, 28 as partial and 6 as verified. — [arXiv 2607.09774](https://arxiv.org/html/2607.09774)
- **CiteCheck** (arXiv 2605.27700) uses retrieval-grounded detection — [arXiv](https://arxiv.org/html/2605.27700); "Source or It Didn't Happen" is a multi-agent framework — [arXiv 2605.08583](https://arxiv.org/pdf/2605.08583); a BU open-source tool for peer reviewers (Stringhini) — [BU](https://www.bu.edu/eng/?p=175004).
- **Comparative evaluation:** arXiv 2607.22693 ("What Current Tools Can and Cannot Do") tested CheckIfExist, HalluCiteChecker, Hallucinator, HalRef and RefChecker (BibCheck in v2). RefChecker and CheckIfExist caught more problem references but produced many false positives. The authors say performance is limited by reference-extraction errors, incomplete metadata, limited database coverage and inconsistent results. Its companion dataset has 104 hand-labelled references. Counts differ between v1 and v2. — [arXiv 2607.22693v2](https://arxiv.org/html/2607.22693v2); [Zenodo dataset](https://zenodo.org/records/23236264)
- **HALLMARK** (arXiv 2607.18360) is a benchmark for evaluating citation verifiers: DOI lookup, LLM checkers and tool-augmented agents. — [arXiv](https://arxiv.org/pdf/2607.18360)

**Background: how often LLMs fabricate references**
- Walters & Wilder, *Scientific Reports* 13:14045 (Sept 2023): 636 citations from 84 generated literature reviews. 55% of GPT-3.5 citations and 18% of GPT-4 citations were fabricated. Of the real citations, 43% (GPT-3.5) and 24% (GPT-4) had substantive errors. A secondary summary says 70% of the book chapters GPT-4 cited were fabricated. — [PMC10484980](https://pmc.ncbi.nlm.nih.gov/articles/PMC10484980); [iSchools summary](https://www.ischools.org/post/news-feature-citation-accuracy-in-chatgpt)

### Inferences
- Existence checking against Crossref, OpenAlex or Semantic Scholar is now a commodity: there are many free web tools and several open-source libraries. A new app cannot win on "detects fake references" alone.
- Hardly any tool checks whether a source supports the claim. GPTZero claims to flag "poorly supported claims", and the Citely review says that judgement stays with the user. This is a less-served area, but a much harder one.
- The 2026 evaluations point to *reference extraction* and *false positives* as the main weak points. That matters for anything scanning printed lists by OCR, which adds another error-prone extraction step.
- Books and chapters are where LLMs fabricate most (70% of GPT-4 book chapters in Walters & Wilder). They are also where Crossref and OpenAlex are weakest (see below). A checker that handles books well, for example by adding library catalogues, would fill a real gap.

### Gaps
- Current pricing for GPTZero, scite, Paperpile, Edifix, ReciteWorks and Citely: vendor pages unreachable or not found.
- No EndNote or Mendeley web feature for fabricated-reference checking was confirmed or ruled out.
- Makers and languages of most small web checkers are unknown.
- I found no information on whether any of these tools explicitly supports non-English reference lists or matching in non-Latin scripts.

## Is there a mobile app that does this? What about scanning printed reference lists with a camera?

### Takeaway
A few small iOS/Mac apps exist (VeriCite, "Citation Generator & Checker", CiteTrue). I found no Android fake-reference checker in search, and no app that OCRs a printed reference list and verifies each entry. The nearest mobile features are Zotero iOS's barcode/DOI scan and generic OCR scanners.

### Cited Findings
- **VeriCite – Reference Checker** (iOS App Store id6760686400). It is aimed at catching AI-hallucinated citations, keeps results locally, lets you re-verify entries, and is free with in-app purchases. Search summaries say it is designed for iPhone and also lists a Mac (M1+) version. — [App Store](https://apps.apple.com/app/id6760686400). Developer, release date, ratings and input methods: [UNVERIFIED] (page unreachable).
- **Citation Generator & Checker** (iOS id6756696686, released Dec 2025 per search summary). The listing describes a fake-citation detector and DOI validation and says it is designed for iPad. — [App Store](https://apps.apple.com/us/app/id6756696686); [AppGoblin](https://appgoblin.info/apps/6756696686)
- **CiteTrue** (Mac App Store id6774806995). An AI-powered tool to check whether pasted academic references are real; requires macOS 14.6+; free with in-app purchases. — [App Store](https://apps.apple.com/app/id6774806995)
- Android: search found only citation *generators* on Google Play, such as Easy Referencing and Citationsy, and no fake-reference checker. — [chrome-stats: Easy Referencing](https://chrome-stats.com/d/com.easyref.project); [android-stats: Citationsy](https://android-stats.com/d/com.citationsy.citationsy). Absence based on search only: [NOT FOUND], not checked in the Play Store itself.
- Camera scanning: Zotero iOS scans book barcodes and article DOIs. — [Zotero blog](https://www.zotero.org/blog/scan-books-into-zotero-from-your-iphone-or-ipad/). Generic on-device OCR apps exist, such as DocWeave, but do no verification. — [App Store DocWeave](https://apps.apple.com/bz/app/id6771049566)
- The Mendeley mobile apps were withdrawn in 2021, leaving Zotero as the main mobile reference manager. — [WUR](https://www.wur.nl/nl/nieuws/Mendeley-mobile-app-is-no-longer-available.htm)

### Inferences
- Mobile is thinly served, especially Android, and "photograph a printed bibliography or slide and verify it" appears to be unserved. The existing iOS apps are small, new (2025–26) and unrated as far as I could see, so they do not yet show demand.
- The mobile use case is plausible for examiners, reviewers and teachers reading printed theses or handouts. Whether people actually want it is unverified.

### Gaps
- Could not open App Store pages for ratings, review counts, complaints or input methods (paste, PDF, camera).
- Google Play was not searched directly.
- Whether VeriCite or CiteTrue use Crossref or OpenAlex: [UNVERIFIED].

## Limits of Crossref and OpenAlex as verification sources

### Takeaway
Both are strong for DOI-registered journal articles. Both are weaker for books, humanities, non-English and older or non-DOI material, which is the material that matters most to a humanities or theology academic. A "not found" result there is therefore weak evidence of fabrication.

### Cited Findings
- Crossref holds only what its members (publishers) deposit, and Edifix's documentation notes that Crossref relies on the accuracy of publisher-submitted metadata. — [Inera support](https://support.inera.com/support/solutions/articles/11000035625-how-are-crossref-and-pubmed-correction-different-why-are-they-different-)
- A typo in registered Crossref metadata can stop a match (community forum). The STQ matching algorithm is not fully documented. — [Crossref community](https://community.crossref.org/t/linking-references-of-a-publication-to-other-publications/4451); [Crossref reference matching blog](https://crossref.org/blog/reference-matching-for-real-this-time)
- Arts and humanities: Borrego, Ardanuy & Arguimbau (QSS, 2023) found Crossref promising for A&H journals. However, only about half of journals deposit references, and metadata completeness differs a lot by document language. — [Crossref-hosted PDF / QSS](https://www.enssib.fr/bibliotheque-numerique/documents/71045-crossref-as-a-bibliographic-discovery-tool-in-the-arts-and-humanities.pdf)
- Non-English: in a sample of Crossref journal-article records, 84.5% were exclusively English. Non-English and multilingual records more often lacked affiliation and journal-language metadata. — [Donathan & Alperin, JLSC](https://www.iastatedigitalpress.com/jlsc/article/id/19779/); [arXiv 2503.11853](https://arxiv.org/pdf/2503.11853)
- OpenAlex has over 320M works (help centre; older docs say 240M). Its main sources are Crossref (about 150M works) and the legacy Microsoft Academic Graph, plus DataCite, PubMed, HAL and repositories. A "work" includes books, chapters, dissertations and so on. — [OpenAlex help: works](https://help.openalex.org/data/works/); [docs.openalex.org](https://docs.openalex.org/api-entities/works)
- OpenAlex's language metadata is often inaccurate and overstates English. Corrected estimates are about 68% English and 32% other languages. — [Céspedes et al. 2025](https://arxiv.org/pdf/2409.10633)
- Against a Flemish social sciences and humanities (SSH) benchmark, OpenAlex coverage is lower for non-English publications and for non-article types such as books. SSH authors publish more in local-language venues and books. — [Vandewalle, ISSI 2025](https://issi2025.iiap.sci.am/wp-content/uploads/2025/07/4.-Vandewalle_fp_issi2025_326.pdf)
- More than 60% of OpenAlex records lack institution data, which is especially problematic in SSH. — [arXiv 2512.16434](https://arxiv.org/html/2512.16434v1)
- scite's Reference Check skips non-DOI items, so "scite will nearly always miss a few references". This is a general limit of DOI-based checking. — [scite Medium](https://medium.com/scite/reference-check-an-easy-way-to-check-the-reliability-of-your-references-b2afcd64abc6)

### Inferences
- For theology and humanities, many genuine references (monographs, German or French book series, older editions, patristic and confessional sources, festschrifts) will be missing from Crossref and OpenAlex. A checker built only on them would produce many false "fabricated" flags in exactly these fields. Adding library catalogues (WorldCat, national libraries, Open Library, Google Books, DNB, index theologicus) and showing three-way outcomes (verified / mismatch / unknown) would set a product apart. These are suggestions, not tested.
- The 2026 tool evaluation already blames "limited database coverage" for false positives, which supports this.

### Gaps
- No official Crossref or OpenAlex document quantifying book coverage or humanities/theology coverage was retrieved; crossref.org could not be opened.
- No study specific to theology was found.
- Crossref and OpenAlex API rate limits and terms (polite pool, OpenAlex API key or pricing changes in 2025–26) were not checked.
