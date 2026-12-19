# User complaints and unmet needs in offline field survey / data-collection apps

**Read this first.** Research date: 19 Dec 2026. In this session, direct page fetches were blocked for **play.google.com, community.kobotoolbox.org and forum.getodk.org**. They fail with "host not in allowed network domains". All evidence from those sites comes from **search-engine snippets and thread titles, not full threads I read**. I could read no app-store review pages directly, so **every star rating below is [UNVERIFIED]**. Most forum threads had no visible post date in the snippets, so they are marked "date not verified". The searches surfaced **no Reddit threads**, despite targeted queries. Before publishing, read the key threads in a browser to confirm the dates and quotes.

## 1. What do app-store reviews say (sync, data loss, XLSForm, iOS, UI, language, cost)?

### Takeaway
I could not reach the app-store review pages directly. The evidence I could get matches the forum pattern: sync failures and "submitted but missing" data are the most common complaints. Cost is a complaint about paid tools (SurveyCTO), not the open-source ones.

### Cited Findings
- **CommCare (Google Play):** a review aggregator reports a 4.4 rating from 3,810 reviews [UNVERIFIED: secondary aggregator, Play page unreachable]. Complaints quoted there say the app "sometimes can't sync with server", the "phone sometimes freezes", and one user wants an "edit option while offline". — [grand-screen.com CommCare reviews](https://grand-screen.com/apps/commcare/reviews/) (review dates not shown)
- **CommCare (G2):** 4.5 from only 2 reviews. G2 itself says there are "not enough reviews… to provide buying insight". — [G2 CommCare](https://www.g2.com/products/commcare/reviews)
- **SurveyCTO (G2 reviewers):** subscription pricing is "often seen as high for individuals, very small NGOs, or short, low-budget projects". Another reviewer calls it "too costly for small projects". — [G2 SurveyCTO pricing/reviews](https://www.g2.com/products/surveycto/pricing) (dates not verified)
- **Survey123 (Apple App Store release notes):** Esri lists a fix for users who "may be signed out when returning from offline or the app has been in background and the token has expired". So the vendor itself acknowledges offline sign-out problems. — [ArcGIS Survey123, App Store](https://apps.apple.com/us/app/arcgis-survey123/id993015031)
- **KoboCollect and ODK Collect:** no review text could be retrieved, because the Play Store was unreachable. Ratings are **[UNVERIFIED]**.

### Inferences
- Even in the little review data available, sync reliability and offline editing are the top functional complaints. Price shows up only for commercial tools.

### Gaps
- No verified Play or App Store review text or ratings for KoboCollect, ODK Collect, SurveyCTO Collect or Survey123. These need a manual check in a browser.

## 2. Official forums, Esri/Dimagi forums, Reddit, and methods papers

### Takeaway
Four problems recur across the forums. (a) Submissions are queued or "successfully sent" but never arrive. (b) Drafts or unsent data disappear after app updates, reinstalls, storage migration or form re-deployment. (c) There is no native iOS app for ODK or Kobo, and the iPhone fallback (browser forms) can lose offline data. (d) Offline login and token problems block syncing (Survey123). These show up across many threads and products, so they are patterns, not one-off anecdotes.

### Cited Findings
**Sync failures and "sent but missing" data (recurring pattern, many threads)**
- KoboToolbox thread "Data Queued then Lost": users submit data, it is queued, "but never submitted", and some data "appears to have been submitted, but then is lost". — [Kobo forum](https://community.kobotoolbox.org/t/data-queued-then-lost/1793) (date not verified, low thread ID suggests an older post)
- A Kobo user reports that "10 were sent, but only 3 were successfully received. 7 remaining data are lost." — [Kobo forum tag: data-missing](https://community.kobotoolbox.org/tag/data-missing) (snippet; exact thread not verified)
- Other Kobo threads with the same theme: "Data Collected on KoboCollect does not Upload to KoboToolbox", "Data sent from KoBoCollect android app still not reached the server", "Not All Forms are being Uploaded", "Missing forms submitted from KoBoCollect", "Loss of completed surveys on kobocollect". — [thread 34070](https://community.kobotoolbox.org/t/data-collected-on-kobocollect-does-not-upload-to-kobotoolbox/34070), [15424](https://community.kobotoolbox.org/t/data-sent-from-kobocollect-android-app-still-not-reached-the-server/15424), [15796](https://community.kobotoolbox.org/t/not-all-forms-are-being-uploaded-or-sent-to-main-database-on-kobo/15796), [10539](https://community.kobotoolbox.org/t/missing-forms-submitted-from-kobocollect/10539), [41193](https://community.kobotoolbox.org/t/loss-of-completed-surveys-on-kobocollect/41193)
- On the ODK forum, a user lost "almost 30 forms" that Collect showed as successfully submitted. Staff asked whether collectors had "accidentally created multiple Collect projects". This points to a confusing setup, not only bugs. — [ODK forum 57418](https://forum.getodk.org/t/collect-shows-successfully-submitted-but-cant-find-data/57418) (high thread ID suggests 2024–25, not verified)
- CommCare: "An unexpected issue occured during sync" error thread, plus a Dimagi notice about a sync bug. — [Dimagi forum](https://forum.dimagi.com/t/unable-to-sync-with-server/9484); [Dimagi sync-issue update](https://forum.dimagi.com/t/update-on-recent-commcare-sync-issue/2859)
- Survey123/Field Maps: field users unable to submit or sync, with "Service error code 400: Unable to synchronize replica". Search showed it as posted about 37 days before the search date, so roughly November 2026. — [Esri Community](https://community.esri.com/en/discussion/1722271/field-maps-sync-broken-service-error-code-400-unable-to-synchronize-replica)

**Data loss after updates, reinstalls or form changes (recurring)**
- ODK thread "Data loss after auto-update to V2021.2.3". The reply says data can be recovered with ODK Briefcase if the old odk folder survives. — [ODK forum 34722](https://forum.getodk.org/t/data-loss-after-auto-update-to-v2021-2-3/34722) (2021)
- An ODK forum listing shows a thread titled "Unsent submissions disappeared after updating ODK Collect 2023.1.2 to 2026.3.5". I saw only the title. — [ODK support category](https://forum.getodk.org/c/support/6) (2026, title only)
- ODK's storage-migration post warns that uninstalling Collect deletes forms and submissions, and urges users to send everything before migrating. — [ODK storage migration](https://forum.opendatakit.org/t/odk-collect-storage-migration/25268)
- Kobo threads: "Recovering lost drafts after an update", "Solving the problem: draft data loss", "Unable to update (edit) the filled up submissions in KoboCollect after updating the recently deployed form". — [data-restoration tag](https://community.kobotoolbox.org/tag/data-restoration); [thread 64954](https://community.kobotoolbox.org/t/solving-the-problem-draft-data-loss/64954); [thread 40964](https://community.kobotoolbox.org/t/unable-to-update-edit-the-filled-up-submissions-in-kobocollect-after-updating-the-recently-deployed-form/40964/6)

**No native iOS app, and the browser fallback is fragile (recurring and long-running)**
- The ODK Collect GitHub repo still describes Collect as an Android app. — [getodk/collect](https://github.com/getodk/collect)
- ODK forum threads asking for iOS go back years ("ODK Collect Port on iOS", "iOS version of ODK Collect", "iOS support for ODK Collect started", "ODK Collect-like application for iOS"). — [10151](https://forum.getodk.org/t/ios-version-of-odk-collect/10151), [30257](https://forum.getodk.org/t/ios-support-for-odk-collect-started/30257), [35691](https://forum.getodk.org/t/odk-collect-like-application-for-ios/35691)
- Notes from ODK Summit 2025 say the redesigned Web Forms add offline support and iOS compatibility, meaning browser-based access, not a native app. — [CSIRO, Reflections from the ODK Summit 2025](https://research.csiro.au/agroecology/reflections-from-the-odk-summit-2025)
- The Kobo feature-wishlist thread "IOS Kobocollect app" was last active in February 2025, per the search snippet. — [Kobo feature wishlist](https://community.kobotoolbox.org/c/feature-wishlist/6?page=1)
- Kobo's own docs say KoboCollect is for Android. On iOS, Enketo web forms store offline data in the browser. Clearing the cache "will remove all the information stored in the browser… This data loss is irreversible." The docs also list known problems with offline forms on iOS. — [Kobo: KoboCollect](https://support.kobotoolbox.org/data_collection_kobocollect.html); [Kobo docs: troubleshooting web forms](https://kobotoolbox-documentation.readthedocs.io/en/latest/troubleshooting_webforms.html)
- Kobo thread: "some of our iPhone users (~20 of 40) on our volunteer team are having issues submitting forms". Also a resolved known issue that affected submissions on iOS devices. — [Kobo known issue 76764](https://community.kobotoolbox.org/t/resolved-known-issue-temporary-issue-affecting-submissions-on-ios-devices/76764); [Enketo data lost](https://community.kobotoolbox.org/t/enketo-data-lost/6449) (exact thread for the 20-of-40 quote not verified)
- Third-party iOS gap-fillers exist: GIC Collect (iPad, ODK-compatible) and FormShare Collect. — [GIC Collect, App Store](https://apps.apple.com/app/id1485932698)

**Offline login and map problems (Survey123)**
- "can't use the survey123 form offline. It always needs internet." Linked offline maps are not downloaded automatically. Field Maps and Survey123 create duplicate features because they use separate databases. — [Esri thread 1221817](https://community.esri.com/t5/arcgis-survey123-questions/survey-123-integrated-to-field-maps-using-url-can/td-p/1221817); [Esri thread 1172724](https://community.esri.com/t5/arcgis-survey123-questions/survey123-callback-to-offline-fieldmaps-and-sync/td-p/1172724); [Esri thread 1525685](https://community.esri.com/t5/arcgis-online-questions/integration-fieldmaps-and-survey123-connect-for/td-p/1525685) (2022–2024 by thread IDs, not verified)

**Form building (XLSForm)**
- Comparison sources describe XLSForm as a spreadsheet standard with a real learning curve. They also say SurveyCTO's advanced features (audits, workflows) make it steeper than Kobo, whose drag-and-drop builder avoids XLSForm syntax for simple forms. These are blog-style secondary sources, not user reports. — [CartONG learning corner: online builder vs XLSForm](https://cartong.pages.gitlab.cartong.org/learning-corner/en/5_survey_design_mdc/5_6_form/5_6_1_tools); [itechguides Kobo vs SurveyCTO](https://www.itechguides.com/compare/kobotoolbox-vs-surveycto/)

**Methods papers and field reports (power, connectivity, crashes, respondent trust)**
- A rural Tanzania tablet study (2019, peer-reviewed) names power supply, internet connectivity and app faults as the main challenges. It recommends solar charging and paper backups. — [Mwita et al. 2019, EJISDC](https://onlinelibrary.wiley.com/doi/full/10.1002/isd2.12106)
- A tablets study on maternal health assessments in low-resource settings (2019) is a lessons-learnt paper. Search snippets say enumerators reported that respondents "were skeptical about safety of their data" on tablets. I could not confirm which paper this quote comes from. — [PMC6537391](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC6537391/)
- In a Nigeria digital-health data-collection paper, unstable power for charging affected uploads to the ODK server. — [ResearchGate 376613034](https://www.researchgate.net/publication/376613034_Lessons_learned_on_data_collection_for_a_digital_health_intervention-insights_and_challenges_from_Nigeria) (about 2023, venue and publication status not verified)
- A 2011 Aptivate field report says ODK Collect crashed repeatedly and each crash lost the completed survey, and that Briefcase CSV field names were too long for Access. This is **old (2011) and probably outdated**. — [Aptivate 2011](https://aptivate.org/en/blog/2011/12/05/rough-guide-to-rural-data-collection-with-odk/)

**Reddit**
- Several targeted searches returned no Reddit threads, so Reddit evidence is missing.

### Inferences
- The strongest pattern is **trust in sync**. Users can't easily tell whether a record is on the server, so "sent" vs "received" mismatches and lost drafts generate the most threads. Some of this is confusing setup (multiple projects, a deleted server project, a cleared browser cache), not code bugs. A clearer device-to-server confirmation and audit UX is an opportunity.
- **iOS** has been an unmet request for years in both the ODK and Kobo ecosystems. The official answer is browser-based forms, which are less reliable offline.

### Gaps
- Exact post dates for most Kobo and ODK threads (pages unreachable).
- No peer-reviewed 2023–2026 head-to-head comparison of Kobo, ODK, SurveyCTO and CommCare turned up. The comparison pages I found are vendor or SEO blogs from 2026 and are not cited as evidence.

## 3. What qualitative researchers, small academic teams and multilingual or low-connectivity projects still lack

### Takeaway
The clearest documented gap is **audio and multilingual support**. Kobo's automatic transcription and translation is cloud-based (Google Cloud), metered, covers only some languages, and fails for several African and South Asian languages users tried. Nothing in the mainstream survey tools offers offline, on-device transcription for qualitative interviews. For small teams, cost (SurveyCTO) and the setup burden (XLSForm, self-hosting ODK) are the other barriers.

### Cited Findings
- Kobo docs say automatic transcription and translation "may not be available for all languages". For those languages, only manual transcription is possible. The automatic feature runs on Google Cloud. — [Kobo support: transcription & translation](https://support.kobotoolbox.org/transcription-translation.html)
- Kobo Community Plan limits are 10 minutes of automatic transcription per month and 6,000 characters of automatic translation per month. Automatic transcription may fail on audio longer than about 50 minutes for some languages. — [Kobo support: transcription & translation](https://support.kobotoolbox.org/transcription-translation.html) (from a snippet, check the current limits on the page)
- Kobo users report a "No language found" error for Urdu. Another reports that Chadian Arabic, Sudanese Arabic, Hassaniya, Hausa, Zarma and Shona are listed, but automatic transcription does not work for them. A third asks about Swahili from Tanzania. — [thread 36713](https://community.kobotoolbox.org/t/transcription-translation-error-no-language-found/36713); [thread 55670](https://community.kobotoolbox.org/t/assistance-with-auto-transcription-and-translation-issues/55670); [thread 36003](https://community.kobotoolbox.org/t/transcrible-using-natural-language-swahili-from-tanzania/36003)
- Kobo users also report the automatic transcription button missing, or errors such as "Error retrieving processing data" and "Failed to get submission UUIDs". — [thread 52231](https://community.kobotoolbox.org/t/automatic-transcription-button-not-available/52231); [thread 69405](https://community.kobotoolbox.org/t/audio-transcription-function-is-not-working-error-message-error-retrieving-processing-data/69405); [thread 42972](https://community.kobotoolbox.org/t/audio-transcription-failure-failed-to-get-submission-uuids/42972)
- A long-running Kobo wishlist thread asks for "Automatic recording, Transcription and Translation of Interview Audio & Remote Phone Surveys". — [thread 13363](https://community.kobotoolbox.org/t/automatic-recording-transcription-and-translation-of-interview-audio-remote-phone-surveys/13363)
- Kobo has partnered with Translators without Borders on speech recognition for marginalized languages, which acknowledges the gap. — [Kobo blog](https://www.kobotoolbox.org/blog/kobo-and-twb-develop-speech-recognition-software-marginalized-languages)
- Research on low-resource automatic speech recognition stresses the need for user-friendly and offline tools. Examples are ESPnet plugged into Elpis for endangered languages, and an offline compressed model for Gondi, built because "the lack of a stable internet connection" was a local constraint. — [arXiv 2101.03027](https://arxiv.org/pdf/2101.03027); [arXiv 2211.16172](https://arxiv.org/pdf/2211.16172)
- Small teams and cost: SurveyCTO introduced a free Community edition for "smaller non-profits, researchers, students". It has lower limits and no support. SurveyCTO changed its pricing model in 2024. — [SurveyCTO Community edition](https://www.surveycto.com/press-releases/announcing-free-community-edition/); [SurveyCTO plans](https://www.surveycto.com/plans/)
- Case management (repeat visits to the same people) is a gap in Kobo and needs CommCare, SurveyCTO or ODK Entities. — [ODK Collect v2024.3 beta: offline Entities](https://forum.getodk.org/top) (title only); claim about Kobo from a blog comparison: [relific.io](https://relific.io/blogs/best-mobile-data-collection-apps-for-ngos) (vendor blog, low weight)

### Inferences
- The existing survey stack is built for structured questionnaires. Qualitative interviewers (audio, consent capture, field notes, offline transcription in local languages) are badly served. Open models such as Whisper and Meta's omniASR (claim from a secondary source, unverified) make **on-device, offline transcription** feasible. That could be the differentiator for a new app aimed at small academic and multilingual teams.
- A cross-platform app (Android **and** native iOS) with transparent per-record sync status would address the two biggest recurring complaints from section 2.

### Gaps
- No direct user testimony from qualitative researchers on Reddit or in academic forums was retrieved. Survey evidence on how many teams need audio or qualitative features is missing.
- Accuracy of offline ASR for specific low-resource languages in real fieldwork: no reliable measurements found.
- Unreachable in this session: play.google.com, community.kobotoolbox.org, forum.getodk.org (search snippets only). The searches returned no Reddit results.
