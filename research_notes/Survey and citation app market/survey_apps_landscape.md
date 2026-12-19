# Competitive landscape: offline-first, multilingual mobile field survey / data-collection apps for researchers

Research date: 2026-12-19. Method note: direct page fetches failed for every vendor site tried (www.kobotoolbox.org, www.surveycto.com, getodk.org, www.dimagi.com all returned "host not resolvable" from this session's network allowlist). All findings below come from web-search result snippets (search-engine summaries of the linked pages), not from pages read in full. Treat every price as **[UNVERIFIED against the live pricing page]** and confirm before publishing. Where sources conflicted, both are given.

## Which apps exist, who makes them, platforms, open source?

### Takeaway
The market is mature and dominated by the ODK/XLSForm family (ODK, KoboToolbox, SurveyCTO, Enketo, and many derivatives), plus CommCare (case management) and Esri Survey123 (GIS). The open-source core (ODK Collect, KoboToolbox) is Android-first; official iOS coverage comes from commercial products (SurveyCTO, Survey123) or third-party ODK-compatible apps.

### Cited Findings
- ODK: official ODK Collect app runs on Android; iOS options for ODK forms are third-party apps (GIC Collect; FormShare Collect from QLands, Android + iOS) — [search result summary citing getodk.org and App Store](https://apps.apple.com/us/app/gic-collect/id1485932698). The claim "Collect is Android-only" was not confirmed from an ODK page in this session **[UNVERIFIED from primary source]**.
- GIC Collect (iOS, ODK-form-compatible): free with in-app purchases; a yearly plan listed at $47.99 USD in the US App Store — [App Store](https://apps.apple.com/us/app/gic-collect/id1485932698) (date of listing not shown).
- ODK Web Forms: ODK's new browser form runner; in ODK Central v2026.2 it became the default web form experience for new forms (older forms still on Enketo); ODK says it supports form logic, major question types, media, translations, repeats and Entities, with some Enketo features (e.g. big-image labels, select-from-SVG) still to come — [ODK forum: Central v2026.2](https://forum.getodk.org/t/odk-central-v2026-2-entities-filtering-and-web-forms-as-default/58254); [ODK Web Forms docs](https://docs.getodk.org/web-forms-intro/).
- Enketo: ODK announced in 2024 it would stop maintaining Enketo; Enketo is now maintained by Kobo — [Enketo blog: "Kobo is now maintaining Enketo"](https://blog.enketo.org/kobotoolbox-enketo); [ODK forum](https://forum.getodk.org/t/web-forms-whats-next-and-our-plan-for-releasing/48146).
- KoboToolbox: free and open source (per review-site comparisons, which repeat vendor copy) — [SourceForge comparison](https://www.sourceforge.net/software/compare/KoboToolbox-vs-SurveyCTO). KoboCollect is the Android collection app (from prior knowledge; not confirmed in this session **[UNVERIFIED]**); Kobo also offers web (Enketo) collection.
- SurveyCTO: commercial (Dobility). SurveyCTO Collect available on iOS (App Store listing, v3.0) as well as Android; iOS interface English-only; iOS minimum version conflicts (FAQ says iOS 11+, App Store says iOS 14.5+) — [App Store: SurveyCTO Collect](https://apps.apple.com/us/app/-/id1467262916); [SurveyCTO FAQ](https://www.surveycto.com/resources/faqs/general/).
- CommCare (Dimagi): case-management-oriented mobile platform; web users free/unlimited, billing by mobile user — [CommCare pricing](https://commcare.dimagi.com/pricing/). Open-source status and iOS availability not confirmed in this session **[UNVERIFIED]**.
- ArcGIS Survey123 (Esri): included with ArcGIS Online/Enterprise; field app works online or offline with auto-sync; proprietary — [Esri Survey123](https://www.esri.com/en-us/arcgis/products/survey123/overview).
- Magpi, Fulcrum, QuickTapSurvey: commercial, offline-capable — see pricing section. QuickTapSurvey describes itself as an offline survey app — [QuickTapSurvey pricing](https://quicktapsurvey.com/pricing).
- Google Forms: no offline form filling; responses sheet can be made available offline only for viewing. Microsoft Forms is described as supporting offline fill within Microsoft 365 (vendor-source claim) — [Jotform blog](https://www.jotform.com/blog/google-forms-offline); [DataScope blog](https://mydatascope.com/blog/en/can-you-fill-out-a-survey-on-google-forms-offline/). Sources are competitors of Google, so treat with care.
- Qualitative/interview-specific entrants: QualNotes (iOS App Store as "QualNote") supports interviews, mobile mapping, participant observation, digital finger-sign consent, encrypted password-protected storage — [App Store](https://apps.apple.com/us/app/qualnote/id1640227388); [CUNY paper "Digitalisation of qualitative research through a mobile app: a QualNotes blueprint"](https://cuny.manifoldapp.org/read/digitalisation-of-qualitative-research-through-a-mobile-app-a-qualnotes-blueprint). General recorders: HappyScribe (records offline on iOS/Android, upload retries on reconnect) — [HappyScribe blog](https://www.happyscribe.com/blog/record-field-interviews-without-internet); ScreenApp field recorder (offline storage; offline transcription only with downloaded models) — [ScreenApp](https://www.screenapp.io/features/field-interview-recorder). Vendor claims.
- Offline transcription for qualitative research: Vink, a free Whisper-based tool described in a 2024 article — [PMC10981346](https://pmc.ncbi.nlm.nih.gov/articles/PMC10981346).

### Inferences
- An Expo/React Native app's main structural differentiator vs. the open-source leaders would be genuine first-party iOS + Android parity; but SurveyCTO and Survey123 already cover iOS commercially, and ODK Web Forms/Enketo give browser access on iOS.
- Rebuilding an XLSForm-compatible engine is a large effort; the XLSForm ecosystem is the de facto standard, so compatibility (import XLSForm) would likely matter more than a new form format.

### Gaps
- CommCare iOS support and open-source licence not verified.
- Magpi, Fulcrum, QuickTapSurvey platform lists not verified from primary pages.
- No reliable download/install counts found for any app [NOT FOUND].

## Pricing and free tiers

### Takeaway
Free tiers exist for KoboToolbox (generous, for humanitarian/non-profit use) and CommCare (Community, up to 50 mobile users); ODK is free if self-hosted, with paid ODK Cloud. SurveyCTO, Survey123, Fulcrum, Magpi and QuickTapSurvey are paid, and third-party price listings disagree with each other widely.

### Cited Findings
- KoboToolbox Community plan (free): 5,000 submissions/month, 1 GB file storage, limits reset monthly; 10 min/month automatic transcription; 6,000 characters/month machine translation; add-on from $9.95 for 100 extra transcription minutes + 60,000 translation characters — [Kobo transcription docs](https://support.kobotoolbox.org/transcription-translation.html); [Kobo pricing](https://www.kobotoolbox.org/pricing/) (via search snippet, not opened).
- A May 2026 capture of Kobo's pricing page (per search summary) showed a "Starter" tier with 1,000 submissions/month and 1 GB, "Contact sales" — conflicts with the 5,000/month Community figure above **[CONFLICT, UNVERIFIED]** — [G2 / Kobo pricing snippet](https://www.kobotoolbox.org/pricing).
- Kobo paid-tier prices conflict: $159/month (Professional), $199/month, and "from $21/month" across aggregators — [Toollers](https://toollers.com/pricing/kobotoolbox-pricing/); [SaaSworthy](https://www.saasworthy.com/product/kobotoolbox/pricing). Do not rely on any **[UNVERIFIED]**. Kobo's earlier plan-model blog (c. 2024) listed Professional quotas of 120 min transcription and 72,000 translation characters/month — [Kobo blog](https://www.kobotoolbox.org/blog/supporting-future-growth-and-accessibility-introducing-kobotoolboxs-new-plan-model).
- ODK Cloud: Standard $199/month (yearly billing saves up to 20%); G2 lists Professional $499/month; Enterprise quote-based. Self-hosting ODK Central is free (open source) — [G2 ODK pricing](https://www.g2.com/products/odk/pricing); [getodk.org](https://getodk.org/) (snippet only) **[UNVERIFIED]**.
- SurveyCTO: official plans page says pricing scales from one project to 100 and all plans offer offline case management; SurveyCTO has introduced new pricing tiers and will announce a timeline to move legacy-pricing renewals — [SurveyCTO plans](https://www.surveycto.com/plans/). Third-party prices conflict: Basic $225/yr (May 2026 listing), Basic $250/month, Pro $350/month, from $198/month — [Capterra](https://www.capterra.com/p/141657/SurveyCTO/pricing/); [SpotSaaS](https://www.spotsaas.com/product/surveycto/pricing) **[UNVERIFIED]**. No public free tier per a third-party listing; an older World Bank DIME wiki mentions a free plan (likely outdated) — [DIME Wiki](https://dimewiki.worldbank.org/SurveyCTO_Server_Management).
- CommCare: Community free, up to 50 mobile users; Standard and Pro paid. Current Dimagi page snippets conflict ($100 vs $250/month Standard; Pro $500/month annual); older Dimagi docs: Standard $250/month annual or $300 monthly, Pro $500 annual or $600 monthly; extra mobile users $2/user/month; ~20% annual discount — [commcare.dimagi.com/pricing](https://commcare.dimagi.com/pricing/); [dimagi.com/commcare-pricing](https://dimagi.com/commcare-pricing/); [Dimagi wiki](https://dimagi.atlassian.net/wiki/x/jYCqlQ).
- Survey123: bundled in ArcGIS user types (Creator, Mobile Worker, Professional, Professional Plus); annual licences; 21-day free trial. No dollar prices retrieved — [Esri ArcGIS Online pricing](https://www.esri.com/en-us/arcgis/products/arcgis-online/pricing); [Esri Survey123](https://www.esri.com/en-us/arcgis/products/survey123) **[NOT FOUND: prices]**.
- QuickTapSurvey: 25+ devices routed to enterprise pricing (official page); entry price $19/month vs $30/month on different aggregator pages — [QuickTapSurvey](https://quicktapsurvey.com/pricing); [Capterra](https://www.capterra.com/p/128025/QuickTapSurvey-Offline-Survey-App/pricing/) **[UNVERIFIED]**.
- Fulcrum: from $43/user/month (Clappia) vs $52/month (Zonka) — [Clappia](https://www.clappia.com/blog/top-magpi-alternatives); [Zonka](https://www.zonkafeedback.com/blog/magpi-alternatives-and-competitors) **[UNVERIFIED; competitor sources]**.
- Magpi: G2 lists a free tier up to 15 data collectors and Pro $500/month; others list $417, $250 (Basic), $1,500 — [G2](https://www.g2.com/products/magpi/pricing); [TrustRadius](https://www.trustradius.com/products/magpi/pricing) **[UNVERIFIED, wide conflict]**.

### Inferences
- For a small academic team, "free" is already available via Kobo Community and self-hosted ODK; a new app cannot compete on price alone. Paid commercial tools cluster around ~$200–500/month, which is expensive for unfunded or small academic and church/NGO projects.

### Gaps
- Official current price pages could not be opened; all paid prices need manual confirmation.
- Academic/student discounts: not found for any vendor [NOT FOUND].

## Offline, multilingual, RTL, audio, consent, encryption, sync

### Takeaway
Offline collection, multi-language forms, and encryption are standard across the ODK family and SurveyCTO. Audio is supported mainly as quality-control (SurveyCTO audio audits) or as audio question responses (Kobo, with metered AI transcription/translation/analysis). RTL works but has had rough edges in ODK Collect. Dedicated consent-plus-interview workflows exist only in niche apps like QualNotes.

### Cited Findings
- SurveyCTO: designed for offline collection; syncs when connected, also local-WiFi sync to a laptop; "audio audits" = random hidden recording for quality control, can trigger on speed violations; v3.0 adds sensor audits (sound level, pitch, linear acceleration, conversation detection); 2048-bit encryption with user-owned public/private keys, in transit and at rest — [SurveyCTO features](https://www.surveycto.com/product/features/); [App Store](https://apps.apple.com/us/app/-/id1467262916); [SurveyCTO docs: data security](https://docs.surveycto.com/04-monitoring-and-management/01-the-basics/02a.keeping-your-data-secure.html).
- KoboToolbox audio: audio responses (including background audio recording) can be auto-transcribed, machine-translated, and analysed with AI ("Generate with AI" per analysis question, user-initiated, editable); Community plan gets 25 free AI analysis requests; analysis currently only for audio responses; manual transcription/translation unlimited — [Kobo qualitative analysis docs](https://support.kobotoolbox.org/qualitative_analysis.html); [Kobo transcription docs](https://support.kobotoolbox.org/transcription-translation.html).
- Survey123: offline with automatic sync on reconnect — [Esri](https://www.esri.com/en-us/arcgis/products/survey123/overview).
- RTL in ODK Collect: users report Arabic works; known bug of back/next arrows pointing wrong way in RTL; v2023.2 beta described as improving RTL; older Urdu thread: right-alignment needed switching whole app UI language — [ODK forum: RTL across Collect](https://forum.getodk.org/t/do-right-to-left-languages-work-well-across-collect/6720); [ODK forum: RTL arrows](https://forum.getodk.org/t/when-using-a-rtl-language-in-collect-arrows-for-back-and-next-buttons-point-in-the-wrong-direction/40659); [ODK forum: Urdu](https://forum.getodk.org/t/putting-option-bubbles-on-right/4737).
- Enketo supports full RTL in UI and forms — [Enketo blog](https://blog.enketo.org/advanced-language).
- ODK Web Forms supports translations — [ODK forum v2026.2](https://forum.getodk.org/t/odk-central-v2026-2-entities-filtering-and-web-forms-as-default/58254).
- QualNotes: digital finger-sign consent, encrypted password-protected storage, interviews/observation/mapping — [CUNY paper](https://cuny.manifoldapp.org/read/digitalisation-of-qualitative-research-through-a-mobile-app-a-qualnotes-blueprint).
- Practitioner guide: KoboToolbox lacks built-in case management and SMS/voice collection; CommCare strong for repeat-visit case management; SurveyCTO suited to funded research/impact evaluations — [secondary guide via search; source page not identified precisely] **[UNVERIFIED]**.
- 2019 academic comparison of 8 tools (ODK, KoboToolbox, SurveyCTO, Ohmage, Magpi, etc.): SurveyCTO most professional if free-tier limits acceptable; none provide semantic annotation of exported data — [arXiv 1901.11053](https://arxiv.org/pdf/1901.11053) (dated 2019). Another comparison (ODK, ODK-X, KoboToolbox, Pendragon) — [IJIM 2020](https://doi.org/10.3991/ijim.v14i13.13483).

### Inferences
- Multilingual forms (via XLSForm language columns) are table stakes; low-resource-language support for *speech* (transcription/translation) is where tools are thin and metered — Kobo's 10 free minutes/month is small for interview research.
- No mainstream tool found combines: long-form interview recording + per-participant consent capture (signed/audio) + offline + encrypted + iOS/Android parity + affordable for single researchers.

### Gaps
- Consent-capture features in ODK/Kobo/SurveyCTO (beyond signature widget) not researched in detail.
- Which low-resource languages Kobo's transcription supports [NOT FOUND].
- CommCare/Magpi/Fulcrum encryption and audio specifics not verified.

## Who they're built for; underserved audiences

### Takeaway
Incumbents target humanitarian response, public health/community health workers, impact evaluation/economics, and GIS/enterprise field ops. Qualitative/interview researchers, solo or small academic teams, and faith/NGO researchers without grants appear less served, as do iOS-first users of open-source tools.

### Cited Findings
- KoboToolbox positions itself around humanitarian work; Harvard Humanitarian Initiative publication on Kobo and humanitarian AI — [HHI](https://hhi.harvard.edu/publication/humanitarian-artificial-intelligence-begins-model-lessons-kobotoolbox-responsible); Kobo Community plan T&Cs discussed in forum — [Kobo forum](https://community.kobotoolbox.org/t/community-plan-terms-and-conditions/52505).
- 2026 Kobo forum threads mention submission caps and requests for temporary limit increases for public-health projects — [Kobo forum: subscription-plan tag](https://community.kobotoolbox.org/tag/subscription-plan/594) (via search summary).
- SurveyCTO suited to funded research and impact evaluations; CommCare to case-managed repeat visits (frontline health) — secondary guide [UNVERIFIED].
- Survey123: GIS/ArcGIS organisations — [Esri](https://www.esri.com/en-us/arcgis/products/survey123/overview).
- Qualitative research tools exist but are niche (QualNotes) or generic recorders (HappyScribe, ScreenApp) — sources above.

### Inferences
- Plausible underserved niche: qualitative/mixed-methods researchers needing offline interview recording with consent capture, metadata, and on-device (privacy-preserving) transcription in many languages, priced for individuals. This is an inference, not a measured gap; no user-review analysis was done.
- Risk: Kobo is actively moving into this space (AI transcription/translation/qualitative analysis of audio), so the gap may narrow.

### Gaps
- No app-store review mining done (ratings and complaints not collected) [NOT FOUND].
- No market-size data for qualitative field research tools.

## Notable recent changes (2024–2026)

### Takeaway
Main shifts: ODK dropped Enketo (2024) for its own Web Forms (default from Central v2026.2), Kobo took over Enketo, Kobo moved to a tiered plan model with metered AI transcription/translation/analysis, and SurveyCTO introduced new pricing tiers with legacy-plan migration pending.

### Cited Findings
- ODK stops maintaining Enketo (2024); Kobo maintains it — [Enketo blog](https://blog.enketo.org/kobotoolbox-enketo).
- ODK Central v2025.1: form drafts, visual redesign, Web Forms, Entity deletion — [ODK forum](https://forum.getodk.org/t/odk-central-v2025-1-form-drafts-visual-redesign-pagination-web-forms-and-entity-deletion/54899/3); v2026.1: branded login pages, file uploads in Web Forms — [ODK forum](https://forum.getodk.org/t/odk-central-v2026-1-branded-login-pages-entity-list-cleanups-and-file-uploads-in-web-forms/57925/6); v2026.2: Web Forms default, Entity filtering — [ODK forum](https://forum.getodk.org/t/odk-central-v2026-2-entities-filtering-and-web-forms-as-default/58254).
- Kobo forum thread on plans to integrate ODK Web Forms in Kobo — [Kobo forum](https://community.kobotoolbox.org/t/plans-to-integrate-odk-web-forms-in-kobo/76551) (content not read).
- Kobo AI features: automatic transcription, translation, and LLM-assisted qualitative analysis of audio; Kobo says it is developing further LLM-based qualitative tools — [Kobo docs](https://support.kobotoolbox.org/qualitative_analysis.html); Cisco-supported voice capture/translation work — [Cisco blog](https://blogs.cisco.com/csr/kobotoolbox-transforming-humanitarian-work-through-voice-capture-and-translation).
- 2026 arXiv benchmark on whether LLMs can reliably code qualitative humanitarian data — [arXiv 2606.26541](https://arxiv.org/pdf/2606.26541) (not read; title only).
- SurveyCTO new pricing tiers, legacy migration timeline to be announced — [SurveyCTO plans](https://www.surveycto.com/plans/).

### Inferences
- AI on audio is becoming a standard incumbent feature; a newcomer's AI angle would need to be on-device/offline or language-specific to stand out.

### Gaps
- No shutdowns found for any listed product in 2024–2026 (absence of evidence; not exhaustively searched).
- Unreachable sites: www.kobotoolbox.org, www.surveycto.com, getodk.org, www.dimagi.com (DNS blocked by session network allowlist). Fulcrum, Magpi, Esri pricing pages not opened either.
