export type Capacity = "presupposed" | "transformed" | "concealed";

export type Publication = {
  title: string;
  authors?: string;
  venue: string;
  status: string;
  year?: string;
  themeSlug: string;
  /** Distinguishes empirical clinical/health collaborations from the core philosophical programme. */
  stream?: "programme" | "empirical";
  conceptSlug?: string;
  contribution: string;
  caseNote?: string;
  href?: string;
  paperSlug?: string;
  doi?: string;
  videoUrl?: string;
  videoTitle?: string;
  /** Norwegian publication channel level (NSD/HK-dir): "2", "1", "0". */
  level?: string;
  selected?: boolean;
  /** Reading order within the selected set (1 = read first). */
  selectedRank?: number;
  capacities?: Capacity[];
};

export type BookChapter = {
  title: string;
  authors: string;
  bookTitle: string;
  publisher: string;
  year: string;
  isbn: string;
  doi?: string;
  href: string;
  summary: string;
};

export type EarlierArticle = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  field: "Education research" | "Clinical & health sciences" | "Psychology & psychophysiology";
  doi?: string;
  href: string;
};

export type PublicWritingItem = {
  title: string;
  year: string;
  month: string;
  kind: string;
  href: string;
};

/**
 * Peer-reviewed articles that are published or formally accepted.
 * Metadata verified against NVA (Nasjonalt vitenarkiv), 15 December 2026 — see /academic-profile.
 */
export const PUBLICATIONS: Publication[] = [
  {
    title:
      "When Institutions Cannot Answer: Two Routes to AI-Mediated Unanswerability",
    authors: "Åke Elden & Viktor Trncik",
    venue: "Philosophies",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.3390/philosophies11060228",
    href: "https://doi.org/10.3390/philosophies11060228",
    themeSlug: "judgment-answerability-institutional-reason",
    conceptSlug: "exercisable-answerability",
    paperSlug: "when-institutions-cannot-answer",
    contribution:
      "Distinguishes two routes to institutional unanswerability under AI mediation: the institutional route, where displaced practices prevent an answerable bearer from ever being constituted, and the cognitive route, where a constituted bearer cannot reach the deciding grounds of a determination. Identifies an asymmetric homology of proxy failure — neither institutional reason-giving nor system-generated explanation establishes grasp or comprehension — and argues that remedies do not substitute for one another.",
    caseNote:
      "The selection stage of the Dutch childcare-benefits scandal (Toeslagenaffaire) anchors the institutional diagnosis, alongside a counterfactual variant illustrating failures of reach.",
    capacities: ["presupposed", "concealed"],
  },
  {
    title:
      "Creaturehood Under Conditions of Optimization: AI and the Externalization of Moral Formation",
    venue: "Studies in Christian Ethics",
    status: "Published online",
    year: "2026",
    level: "2",
    doi: "10.1177/09539468261467326",
    href: "https://doi.org/10.1177/09539468261467326",
    themeSlug: "formation-agency-human-subject",
    contribution:
      "Reconstructs creaturehood as an anthropological structure — a life received rather than assembled — and shows what is externalised when moral formation is delegated to optimising systems.",
    capacities: ["transformed"],
  },
  {
    title:
      "Action Without Acts: The Institutional Production of Action and the Doctrinal Conditions of Responsibility",
    venue: "Neue Zeitschrift für Systematische Theologie und Religionsphilosophie",
    status: "Published online",
    year: "2026",
    level: "2",
    doi: "10.1515/nzsth-2026-0021",
    href: "https://doi.org/10.1515/nzsth-2026-0021",
    themeSlug: "institutions-infrastructure-technological-mediation",
    conceptSlug: "epistemic-infrastructure",
    paperSlug: "action-without-acts",
    contribution:
      "Shows that the tradition's resources for indirect agency are act-derivative without exception, and that some infrastructural configurations decline, at the operating level, to produce the act those resources require — then reformulates sin, judgment, and moral agency accordingly.",
    caseNote:
      "Robodebt, the Dutch childcare-benefits scandal, and automated platform moderation serve as the three institutional configurations.",
    selected: true,
    selectedRank: 3,
    capacities: ["concealed", "transformed"],
  },
  {
    title:
      "From Phronesis to Pronoia: Algorithmic Mediation and the Theological Displacement of Practical Wisdom",
    venue: "Studies in Christian Ethics",
    status: "Published online",
    year: "2026",
    level: "2",
    doi: "10.1177/09539468261463719",
    href: "https://doi.org/10.1177/09539468261463719",
    themeSlug: "formation-agency-human-subject",
    contribution:
      "Traces the displacement of practical wisdom by anticipatory foresight when deliberation is mediated by predictive systems, and identifies what is lost when judgment is replaced by provision.",
    selected: true,
    selectedRank: 2,
    capacities: ["transformed"],
  },
  {
    title:
      "The Gifted Subject: Kenosis, Phenomenology, and the Constitution of Responsive Agency",
    venue: "Studia Theologica — Nordic Journal of Theology",
    status: "Published online",
    year: "2026",
    level: "2",
    doi: "10.1080/0039338x.2026.2691693",
    href: "https://doi.org/10.1080/0039338x.2026.2691693",
    themeSlug: "formation-agency-human-subject",
    contribution:
      "Recovers the gifted subject — an agency constituted through reception and response — against a self taken to be exhaustively self-authored or exhaustively optimised.",
    selected: true,
    selectedRank: 4,
    capacities: ["presupposed"],
  },
  {
    title:
      "When Responsibility Fails to Arise: Institutional Conditions of Action in Algorithmic Governance",
    venue: "AI and Ethics",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.1007/s43681-026-01204-1",
    href: "https://doi.org/10.1007/s43681-026-01204-1",
    themeSlug: "normativity-moral-standing-ethical-disclosure",
    contribution:
      "Distinguishes cases in which responsibility is refused from cases in which the institutional conditions for responsibility to arise at all are absent from the outset.",
    selected: true,
    selectedRank: 5,
    capacities: ["presupposed"],
  },
  {
    title:
      "When Responsibility Cannot Arise: Algorithmic Mediation and the Preconditions of Moral Imputability",
    venue: "AI and Ethics",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.1007/s43681-026-01359-x",
    href: "https://doi.org/10.1007/s43681-026-01359-x",
    themeSlug: "normativity-moral-standing-ethical-disclosure",
    conceptSlug: "judgment-gap",
    contribution:
      "Argues that responsibility can fail in two structurally connected ways — motivational states formed opaquely (the Conditional Reflexive Requirement) and institutions assigning responsibility where the conditions of genuine authorship are absent (misfired imputation) — and shows that one architectural property produces both failures at once, so neither can be remedied without the other.",
    caseNote:
      "A worked case of proprietary sepsis-prediction alerting in hospital care carries the unity claim, with the result brought to bear on Article 14 of the EU AI Act.",
    capacities: ["presupposed", "concealed"],
  },
  {
    title:
      "The Diffuse Void: Algorithmic Safety and the Disappearance of Judgment",
    venue: "AI and Ethics",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.1007/s43681-026-01095-2",
    href: "https://doi.org/10.1007/s43681-026-01095-2",
    themeSlug: "normativity-moral-standing-ethical-disclosure",
    conceptSlug: "judgment-gap",
    contribution:
      "Examines the diffuse configurations in which no addressable party stands where a moral claim would ordinarily land, and shows how safety engineering can produce exactly that vacancy.",
    capacities: ["concealed"],
  },
  {
    title:
      "Automated Certainty: Algorithmic Perplexity Reduction and Theological Metacognitive Miscalibration",
    venue: "Journal for the Cognitive Science of Religion",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.1558/jcsr.34912",
    href: "https://doi.org/10.1558/jcsr.34912",
    themeSlug: "formation-agency-human-subject",
    conceptSlug: "automated-certainty",
    paperSlug: "automated-certainty",
    contribution:
      "Introduces automated certainty as a condition in which algorithmic systems reduce experienced perplexity faster than they produce the interpretive competence required to evaluate the resolution, and proposes an empirical research program for tracking the resulting divergence between theological confidence and competence.",
    caseNote:
      "Cognitive science of religion, processing fluency, predictive processing, and historical practices of interpretive formation (Chavruta, lectio divina, apophatic discipline) frame the analysis.",
    capacities: ["concealed", "transformed"],
  },
  {
    title:
      "Epistemic Automation and the Deformation of the Human: Artificial Intelligence and the Reconfiguration of Theological Anthropology",
    venue: "Religions",
    status: "Published online",
    year: "2026",
    level: "1",
    href: "https://www.mdpi.com/2077-1444/17/5/515",
    themeSlug: "formation-agency-human-subject",
    contribution:
      "Identifies the deformation that follows when epistemic labour is automated without a corresponding reformation of the practices that labour once required of the human subject.",
    capacities: ["transformed"],
  },
  {
    title:
      "Sanctification and the Ordo Extractionis: Formative Sovereignty and Predictive Habituation",
    venue: "Religions",
    status: "Published online",
    year: "2026",
    level: "1",
    href: "https://www.mdpi.com/2077-1444/17/3/392",
    themeSlug: "formation-agency-human-subject",
    contribution:
      "Sets an extractive order of habituation against sanctification as a formative order, and asks who holds formative sovereignty when habits are shaped predictively.",
    capacities: ["transformed"],
  },
  {
    title:
      "Conceptual Inflation and Explanatory Entitlement: On the Limits of Construct Extension in Science",
    venue: "Philosophies",
    status: "Published online",
    year: "2026",
    level: "1",
    href: "https://www.mdpi.com/2409-9287/11/4/105",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    contribution:
      "Names conceptual inflation as a systematic pathology: extending a construct beyond the explanatory entitlements conferred by its underlying object constitution.",
    selected: true,
    selectedRank: 6,
    capacities: ["concealed"],
  },
  {
    title:
      "Algorithmic Habitus and the Invisible Mission: Sanctification as the Reordering of Desire",
    venue: "New Blackfriars",
    status: "Published online",
    year: "2026",
    level: "0",
    doi: "10.1017/nbf.2026.10162",
    href: "https://doi.org/10.1017/nbf.2026.10162",
    themeSlug: "desire-comparison-social-relations",
    contribution:
      "Extends habitus to environments in which formation is directed by systems whose formative purposes remain undeclared, and reads sanctification as a counter-ordering of desire.",
    capacities: ["concealed"],
  },
  {
    title:
      "Comparative Desire and Social Violence: Mimetic Structure, Inequity, and the Scapegoat Dynamic",
    venue: "Philosophy & Social Criticism",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.1177/01914537261481740",
    href: "https://doi.org/10.1177/01914537261481740",
    themeSlug: "desire-comparison-social-relations",
    conceptSlug: "comparative-entitlement-formation",
    contribution:
      "Develops comparative entitlement formation as a single mechanism linking proximate comparison, the felt claim it generates, grievance, and displacement onto vulnerable third parties; shows that the characteristic irrationality of unfairness experience reflects the mechanics of comparison rather than a failure of rational judgement.",
    selected: true,
    selectedRank: 1,
    capacities: ["transformed"],
  },
  {
    title:
      "Micro-Discipline: A Process Model of Behavioural Regulation and Character Formation",
    venue: "Behavioral Sciences",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.3390/bs16060879",
    href: "https://doi.org/10.3390/bs16060879",
    themeSlug: "formation-agency-human-subject",
    contribution:
      "Formalises a process model linking small-scale behavioural regulation to the longer arc of character formation, giving the formation thesis an empirically tractable shape.",
    capacities: ["transformed"],
  },
  {
    title:
      "Amplification Chambers and Belief Persistence in Commercial Health Communication",
    venue: "Journal of Health Communication",
    status: "Published online",
    year: "2026",
    level: "1",
    doi: "10.1080/10810730.2026.2693890",
    href: "https://doi.org/10.1080/10810730.2026.2693890",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    contribution:
      "Models how commercially structured amplification sustains belief beyond the evidence that would ordinarily revise it.",
    capacities: ["concealed"],
  },
  {
    title:
      "Heritage Exercisability: A Diagnostic Framework for Living Technical Heritage, Developed Through Norwegian Vessel Preservation",
    venue: "Heritage",
    status: "Published online",
    year: "2026",
    doi: "10.3390/heritage9100414",
    href: "https://doi.org/10.3390/heritage9100414",
    themeSlug: "institutions-infrastructure-technological-mediation",
    contribution:
      "Asks what has to line up for a craft to keep being practised. Safeguarding usually counts designation, documentation, training, funding, and the condition of protected objects one at a time. This article argues that continuity depends on whether those conditions coincide for the same people, and develops 'heritage exercisability' as a diagnostic framework tested on Norwegian vessel preservation.",
    capacities: ["presupposed"],
  },
  {
    title:
      "Derivative Epistemic Agency: AI-Mediated Scientific Cognition and the Limits of Human Answerability",
    venue: "JMIR Metascience and Research Integrity",
    status: "Published online",
    year: "2026",
    doi: "10.2196/105907",
    href: "https://metascience.jmir.org/2026/1/e105907",
    videoUrl: "https://www.youtube.com/watch?v=LW9HTcRjN7o",
    videoTitle: "Beyond AI Disclosure in Research (JMIR Publications video, 2:44)",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    conceptSlug: "exercisable-answerability",
    contribution:
      "Asks who can answer for a scientific paper once AI systems take part in producing its reasoning. Plagiarism, invented references, and authorship disputes are treated as symptoms of a deeper shift: a researcher can stay formally responsible for claims they can no longer fully explain or defend. The article separates tools that extend a researcher's thinking from arrangements that quietly replace it, and argues that research integrity should test whether authors can still answer for what a paper claims — not only whether AI was used.",
    capacities: ["concealed"],
  },
  {
    title:
      "Effectiveness of an eight week myofascial release intervention on walking ground reaction force in older adults with iliopsoas tightness: A randomized controlled trial",
    authors:
      "Farhad Rezazadeh, Shirin Aali, Georgian Badicu, Mahsa Nabati Sefidehkhan, Åke Elden & Luca Paolo Ardigò",
    venue: "PLOS ONE",
    status: "Published online",
    year: "2026",
    stream: "empirical",
    doi: "10.1371/journal.pone.0362606",
    href: "https://doi.org/10.1371/journal.pone.0362606",
    themeSlug: "empirical-health-education",
    contribution:
      "Randomised controlled trial testing whether an eight-week myofascial release programme aimed at the iliopsoas muscle changes how older adults with iliopsoas tightness load the ground when they walk, measured through ground reaction forces.",
  },
  {
    title:
      "Conservative management of piriformis syndrome: a systematic review of rehabilitation approaches and clinical outcomes",
    authors:
      "Shirin Aali, Farhad Rezazadeh, Nastaran Moradzadeh, Wilhelm Robert Grosz, Åke Elden, Luca Paolo Ardigò & Georgian Badicu",
    venue: "Archives of Orthopaedic and Trauma Surgery",
    status: "Published online",
    year: "2026",
    stream: "empirical",
    href: "https://nva.sikt.no/registration/01a20f118beb-340c2ffd-3594-427e-8f2d-d91657152c30",
    themeSlug: "empirical-health-education",
    contribution:
      "PRISMA 2020 systematic review (42 studies, 1,971 participants; PROSPERO CRD420251154880) evaluating conservative rehabilitation strategies for piriformis syndrome, finding support for active multimodal manual therapy and strengthening while documenting risk-of-bias and methodological limitations.",
  },
  {
    title:
      "Effects of Physical Activity–Containing Interventions on Blood-Derived Biomarkers and Non-Invasive Cardiovascular and Vascular Outcomes in Early Childhood: A Systematic Review of Randomised Controlled Trials",
    authors:
      "Markel Rico-González, Carlos D. Gómez-Carmona, Åke Elden, Luca Paolo Ardigò & Adrián Moreno-Villanueva",
    venue: "Children",
    status: "Published online",
    year: "2026",
    stream: "empirical",
    doi: "10.3390/children13111474",
    href: "https://doi.org/10.3390/children13111474",
    themeSlug: "empirical-health-education",
    contribution:
      "Systematic review of randomised controlled trials in children aged 3–8 years assessing blood-derived metabolic and inflammatory biomarkers and non-invasive vascular outcomes, concluding that current randomised evidence is insufficient and requires larger trials with standardised biomarker panels.",
  },
];

/** Peer-reviewed journal articles — the count the national register reports. */
export const JOURNAL_ARTICLES = PUBLICATIONS;

/** Peer-reviewed academic book chapters verified in NVA (2026). */
export const BOOK_CHAPTERS: BookChapter[] = [
  {
    title: "Importance of Monitoring the Training Load in Real-Time",
    authors: "Luca Paolo Ardigò, Åke Elden & Ursula-Georgine Småland Goth",
    bookTitle: "Monitoring Workloads in Team Sports: Current and Future Perspectives",
    publisher: "Routledge",
    year: "2026",
    isbn: "9781041218142",
    href: "https://nva.sikt.no/registration/01a247138f0b-1835ba9e-88c8-407e-b0b0-b64930e24052",
    summary:
      "Sets out the conceptual basis and practical value of monitoring training load as it happens, so that coaches can adjust a session while it is under way rather than only review it afterwards (pp. 297–305).",
  },
  {
    title: "Pedometers",
    authors: "Luca Paolo Ardigò, Åke Elden & Ursula-Georgine Småland Goth",
    bookTitle: "Measurement of Physical Activity in Physical Education Through Technology",
    publisher: "Routledge",
    year: "2026",
    isbn: "9781003765806",
    doi: "10.4324/9781003765806",
    href: "https://doi.org/10.4324/9781003765806",
    summary:
      "Examines the conceptual basis, measurement accuracy, methodological limits, and pedagogical uses of wearable step-tracking devices in school physical education.",
  },
  {
    title: "Preventing Bullying in Physical Education",
    authors: "Luca Paolo Ardigò, Åke Elden & Ursula-Georgine Småland Goth",
    bookTitle: "Physical Education in the Primary School: Movement and Development from 6 to 12 Years",
    publisher: "Routledge",
    year: "2026",
    isbn: "9781041300687",
    href: "https://nva.sikt.no/registration/019feb7e2cf0-c294c984-df1d-4a7d-b413-b2ede57ef20a",
    summary:
      "Addresses prevention of bullying and social exclusion within primary-school physical education settings.",
  },
];

/** Earlier peer-reviewed empirical articles verified in NVA (1999–2025). */
export const EARLIER_ARTICLES: EarlierArticle[] = [
  {
    title: "Kartlegging av humane ferdigheter i ingeniørutdanning",
    authors: "Karoline Lilleås Sandal, Åke Elden, Ottar Laurits Osen, Torbjørn Frantsen & Robin Trulssen Bye",
    venue: "Nordic Journal of STEM Education, 9(2), 318–326",
    year: "2025",
    field: "Education research",
    href: "https://nva.sikt.no/registration/019b975bde1c-4732a374-5658-4c80-a19e-5cbc616979c3",
  },
  {
    title: "Adalimumab reduces hand bone loss in rheumatoid arthritis independent of clinical response: Subanalysis of the PREMIER study",
    authors: "Mari Hoff, Tore Kristian Kvien, Johan Kälvesten, Åke Elden, Arthur Kavanaugh & Glenn Haugeberg",
    venue: "BMC Musculoskeletal Disorders, 12",
    year: "2011",
    field: "Clinical & health sciences",
    doi: "10.1186/1471-2474-12-54",
    href: "https://doi.org/10.1186/1471-2474-12-54",
  },
  {
    title: "Cognitive complexity and dissociative identity disorder",
    authors: "Karl Yngvar Dale, Atle Ødegård, Finn Tschudi, Rue L. Cromwell, Buddy Saunders, Åke Elden & Arne Holte",
    venue: "Journal of Constructivist Psychology, 23(2), 158–165",
    year: "2010",
    field: "Psychology & psychophysiology",
    doi: "10.1080/10720530903563264",
    href: "https://doi.org/10.1080/10720530903563264",
  },
  {
    title: "Testing the diagnosis of dissociative identity disorder through measures of dissociation, absorption, hypnotizability and PTSD: a Norwegian pilot study",
    authors: "Karl Yngvar Dale, Renate Berg, Åke Elden, Atle Ødegård & Arne Holte",
    venue: "Journal of Trauma & Dissociation, 10(1), 102–112",
    year: "2009",
    field: "Psychology & psychophysiology",
    doi: "10.1080/15299730802488478",
    href: "https://doi.org/10.1080/15299730802488478",
  },
  {
    title: "Adalimumab therapy reduces hand bone loss in early rheumatoid arthritis: Explorative analyses from the PREMIER study",
    authors: "Mari Hoff, Tore Kristian Kvien, Johan Kälvesten, Åke Elden & Glenn Haugeberg",
    venue: "Annals of the Rheumatic Diseases",
    year: "2008",
    field: "Clinical & health sciences",
    doi: "10.1136/ard.2008.091264",
    href: "https://doi.org/10.1136/ard.2008.091264",
  },
  {
    title: "Dissociative identity disorder and prepulse inhibition of the acoustic startle reflex",
    authors: "Karl Yngvar Dale, Magne Arve Flaten, Åke Elden & Arne Holte",
    venue: "Neuropsychiatric Disease and Treatment, 4(3), 653–662",
    year: "2008",
    field: "Psychology & psychophysiology",
    doi: "10.2147/NDT.S3006",
    href: "https://doi.org/10.2147/NDT.S3006",
  },
  {
    title: "Latitude-of-birth and season-of-birth effects on human color vision in the Arctic",
    authors: "Bruno Laeng, Tim Brennen, Åke Elden, Helle Paulsen, A. Banerjee & R. Lipton",
    venue: "Vision Research, 47",
    year: "2007",
    field: "Psychology & psychophysiology",
    doi: "10.1016/j.visres.2007.03.011",
    href: "https://doi.org/10.1016/j.visres.2007.03.011",
  },
  {
    title: "Effects of background noise on the human startle reflex and prepulse inhibition",
    authors: "Magne Arve Flaten, Eirik Inge Nordmark & Åke Elden",
    venue: "Psychophysiology, 42, 298–305",
    year: "2005",
    field: "Psychology & psychophysiology",
    doi: "10.1111/j.1469-8986.2005.00293.x",
    href: "https://doi.org/10.1111/j.1469-8986.2005.00293.x",
  },
  {
    title: "Flirting on the Internet and the hickey: A hermeneutic",
    authors: "Richard Joseph Alapack, M. F. Blichfeldt & Åke Elden",
    venue: "Cyberpsychology & Behavior, 8",
    year: "2005",
    field: "Psychology & psychophysiology",
    href: "https://nva.sikt.no/registration/0198cc7e361a-cb53b99a-8bc5-4864-a623-a7c2da276f53",
  },
  {
    title: "A comparison of different methods in the quantification of prepulse inhibition",
    authors: "Terry D. Blumenthal, Åke Elden & Magne Arve Flaten",
    venue: "Psychophysiology",
    year: "2004",
    field: "Psychology & psychophysiology",
    href: "https://nva.sikt.no/registration/0198cc6e69b8-6ac06f06-0636-409b-a6ea-0bc2f203634f",
  },
  {
    title: "Caffeine and prepulse inhibition of the acoustic startle reflex",
    authors: "Magne Arve Flaten & Åke Elden",
    venue: "Psychopharmacology, 147, 322–330",
    year: "1999",
    field: "Psychology & psychophysiology",
    href: "https://nva.sikt.no/registration/0198cc46994a-cfac5656-2e8c-4364-b301-49b5863069ff",
  },
  {
    title: "Effects of automatic and controlled processing on short lead interval startle modification",
    authors: "Åke Elden & Magne Arve Flaten",
    venue: "Psychophysiology, 36, S49",
    year: "1999",
    field: "Psychology & psychophysiology",
    href: "https://nva.sikt.no/registration/0198cc44a6cb-689ab535-dd91-408c-8845-a911b9efaf51",
  },
];

/** Registered public commentary / media feature articles in NVA (non-peer-reviewed dissemination). */
export const PUBLIC_WRITING: PublicWritingItem[] = [
  {
    title: "Beyond AI Disclosure in Research — Author video (JMIR Metascience and Research Integrity)",
    year: "2026",
    month: "November",
    kind: "Video · JMIR Publications (YouTube)",
    href: "https://www.youtube.com/watch?v=LW9HTcRjN7o",
  },
  {
    title: "Kunstig intelligens former valgene våre. Hvem blir vi av det?",
    year: "2026",
    month: "May",
    kind: "Media feature article",
    href: "https://nva.sikt.no/registration/019ff186a46c-349260f9-398e-4292-8421-84d6f25b659d",
  },
  {
    title: "AI Replaces Expertise With Synthetic Authority",
    year: "2026",
    month: "February",
    kind: "Opinion · Inside Higher Ed",
    href: "https://nva.sikt.no/registration/019ff18c37bc-f1ed31ae-cc09-4314-9d33-468c6d07e133",
  },
];

/** Total peer-reviewed journal articles verified in NVA across 1999–2026. */
export const TOTAL_PEER_REVIEWED_ARTICLES =
  JOURNAL_ARTICLES.length + EARLIER_ARTICLES.length;

/**
 * Manuscripts under review or under revision. Formally distinct from the
 * published record above and from exploratory notes below.
 */
export const UNDER_REVIEW: Publication[] = [
  {
    title: "Standing Is Not an Ordering",
    venue: "Under review",
    status: "Under review",
    year: "2026",
    themeSlug: "normativity-moral-standing-ethical-disclosure",
    conceptSlug: "partition-thesis",
    contribution:
      "Develops the partition thesis: criteria of moral standing determine who is considerable but do not by themselves generate priority among those admitted.",
    caseNote:
      "Ontocentric information ethics serves as the maximal test of the thesis.",
    capacities: ["presupposed"],
  },
];

/**
 * Working papers, drafts, and exploratory notes. Not peer-reviewed output.
 */
export const RESEARCH_NOTES: Publication[] = [
  {
    title: "When Institutions Stop Answering Back",
    venue: "Draft manuscript",
    status: "Draft",
    year: "2026",
    themeSlug: "judgment-answerability-institutional-reason",
    conceptSlug: "judgment-gap",
    contribution:
      "Principal current manuscript. Identifies the institutional site at which answerability must be borne once reasoning is delegated to automated procedures, and shows how nominal oversight can leave that site vacant.",
    capacities: ["presupposed"],
  },
  {
    title:
      "The Licensing Problem in Predictive Maintenance: When Does a Prediction Become a Reason to Act?",
    venue: "Working paper (draft v5)",
    status: "Working paper",
    year: "2026",
    themeSlug: "judgment-answerability-institutional-reason",
    conceptSlug: "inferential-license",
    paperSlug: "licensing-problem-predictive-maintenance",
    contribution:
      "Specifies four conditions on a maintenance license — the entitlement to treat a predictive output as a ground for a given intervention — and shows that predictive accuracy does not by itself confer any of them.",
    caseNote:
      "AI-driven predictive maintenance in industrial asset management serves as the applied test case.",
    capacities: ["presupposed", "concealed"],
  },
  {
    title: "Algorithmic Formation and the Mimetic Self",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "formation-agency-human-subject",
    contribution:
      "Analyses how mimetic structures of the self are recomposed when models of the self are precomputed for us.",
    capacities: ["transformed"],
  },
  {
    title: "The Ontological Organization of Normativity",
    venue: "In preparation",
    status: "In preparation",
    themeSlug: "normativity-moral-standing-ethical-disclosure",
    contribution:
      "Studies how ontological commitments organise the space in which normative orderings can be constructed at all.",
    capacities: ["presupposed"],
  },
  {
    title: "Predictive AI and Second-Personal Exclusion",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "normativity-moral-standing-ethical-disclosure",
    contribution:
      "Argues that predictive systems can enact a second-personal exclusion: those about whom claims are made are structurally not among those to whom answer is owed.",
    capacities: ["concealed"],
  },
  {
    title: "The Platforming of Desire",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "desire-comparison-social-relations",
    conceptSlug: "post-mimetic-relationality",
    contribution:
      "Describes the platforming of desire: the conversion of desire into a resource whose comparative structure can be measured, ranked, and monetised.",
    capacities: ["transformed"],
  },
  {
    title: "Mapping Epistemic Instability",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    contribution:
      "Provides a map of epistemic instabilities that arise where model, world, and design fail to align.",
    capacities: ["concealed"],
  },
  {
    title: "Design–Inference Alignment",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    contribution:
      "Formulates a criterion of design–inference alignment: the inferences licensed by an empirical design must not exceed the constitution of its object.",
    capacities: ["presupposed"],
  },
  {
    title: "Object constitution and scientific inference",
    venue: "In preparation",
    status: "In preparation",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    contribution:
      "Sketches a general account of how the constitution of scientific objects constrains the inferences that can be drawn about them.",
    capacities: ["presupposed"],
  },
  {
    title: "Markov models and the ontology of state",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    contribution:
      "Diagnoses ontological assumptions smuggled in by Markov-model formulations of state and transition.",
    capacities: ["concealed"],
  },
  {
    title: "LLM experiments and inferential license",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "explanation-object-constitution-philosophy-of-science",
    conceptSlug: "inferential-license",
    contribution:
      "Shows why the standard experimental repertoire around large language models systematically overreaches its inferential license.",
    capacities: ["concealed"],
  },
  {
    title: "AI as epistemic infrastructure",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "institutions-infrastructure-technological-mediation",
    conceptSlug: "epistemic-infrastructure",
    contribution:
      "Argues that AI systems function as epistemic infrastructure — silent scaffolding of what an institution can know — and reframes safety and governance in those terms.",
    capacities: ["transformed"],
  },
  {
    title: "Institutional inversion",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "institutions-infrastructure-technological-mediation",
    contribution:
      "Describes institutional inversion: the pattern by which supporting systems come to determine the institutional practices they were built to serve.",
    capacities: ["transformed"],
  },
  {
    title: "Systemic friction",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "institutions-infrastructure-technological-mediation",
    conceptSlug: "systemic-friction",
    contribution:
      "Reconstructs friction as a productive, not merely obstructive, feature of institutional systems and shows what its removal costs.",
    capacities: ["presupposed", "transformed"],
  },
  {
    title: "Organic API theory",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "institutions-infrastructure-technological-mediation",
    contribution:
      "Proposes an organic account of institutional interfaces against a purely mechanical API metaphor.",
    capacities: ["presupposed"],
  },
  {
    title: "Administrative expertise as epistemic lag",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "institutions-infrastructure-technological-mediation",
    contribution:
      "Argues that accumulated administrative expertise can itself become a source of epistemic lag under rapid technological change.",
    capacities: ["concealed"],
  },
  {
    title: "Media as infrastructure",
    venue: "Working paper",
    status: "Working paper",
    themeSlug: "institutions-infrastructure-technological-mediation",
    contribution:
      "Treats media systems as infrastructure whose formative effects operate below the level of content.",
    capacities: ["concealed"],
  },
];

/** Every entry across the three registers, for search and cross-linking. */
export const ALL_ENTRIES: Publication[] = [
  ...PUBLICATIONS,
  ...UNDER_REVIEW,
  ...RESEARCH_NOTES,
];

/** The selected set, in the reading order the programme should be met in. */
export const SELECTED: Publication[] = PUBLICATIONS.filter((p) => p.selected).sort(
  (a, b) => (a.selectedRank ?? 99) - (b.selectedRank ?? 99),
);
