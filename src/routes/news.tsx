import { createFileRoute } from "@tanstack/react-router";
import {
  BOOK_CHAPTERS,
  EARLIER_ARTICLES,
  JOURNAL_ARTICLES,
  TOTAL_PEER_REVIEWED_ARTICLES,
  ACCEPTED_FORTHCOMING_NOTE,
  ACCEPTED_FORTHCOMING_TOTAL,
} from "../data/publications";
import { RecordFigures } from "../components/RecordFigures";
import { LatestArticle } from "../components/LatestArticle";

const TITLE = "News — Dr. Åke Elden";
const DESCRIPTION =
  "Updates on research output, forthcoming publications, and programme developments.";
const URL_SELF = "https://akeelden.com/news";

const ARTICLES = JOURNAL_ARTICLES.length;
const CHAPTERS = BOOK_CHAPTERS.length;
const LEVEL_2 = JOURNAL_ARTICLES.filter((p) => p.level === "2").length;

const ITEMS = [
  {
    date: "December 2026",
    heading: `${ACCEPTED_FORTHCOMING_TOTAL} articles accepted in Theology and Science`,
    body: [
      `${ACCEPTED_FORTHCOMING_NOTE}.`,
      "The four articles are “Algorithmic Formation and the Mimetic Self”, “Pseudo-Kenosis and Technological Mediation”, “Theological Intelligibility in Predictive Systems”, and “Ontological Violation”. They join the published record as each one appears.",
    ],
  },
  {
    date: "December 2026",
    heading: "Six new articles close the year",
    body: [
      "Three single-authored articles appeared late in the year: “Imposture, Idolatry, and the Kenotic Subject” in Teaching Theology and Religion, “Mimetic inversion” in the Journal of Classical Sociology, and “AI as Cognitive Prosthesis” in Technology and Disability.",
      "Three co-authored empirical studies were published in Cogent Education, Sports Medicine - Open, and Frontiers in Physiology, on faculty norms for generative AI in student presentations, trunk movement and knee-injury risk, and school programmes and stress hormones in young people.",
    ],
  },
  {
    date: "25 November 2026",
    heading: "New article in Philosophies: When Institutions Cannot Answer",
    body: [
      "Published open access in Philosophies (Vol. 11, No. 6, 228), co-authored with Viktor Trncik.",
      "The paper distinguishes two routes to institutional unanswerability under AI mediation — institutional non-constitution and cognitive failures of reach — and argues that remedies for the two conditions cannot substitute for one another.",
    ],
  },
  {
    date: "2026",
    heading: "Research output (2026)",
    body: [
      `As of 30 December 2026, ${ARTICLES} peer-reviewed journal articles and ${CHAPTERS} Routledge book chapters are on record for 2026 (NVA and CV) — bringing the journal record to ${TOTAL_PEER_REVIEWED_ARTICLES} peer-reviewed articles across 1999–2026 (${EARLIER_ARTICLES.length} earlier empirical articles in psychology, clinical/health sciences, and STEM education). ${ACCEPTED_FORTHCOMING_NOTE}.`,
      `The 2026 articles span philosophy of science, theology, AI ethics, sociology, behavioural science, education, clinical and health sciences, and heritage studies, with ${LEVEL_2} appearing in Norwegian Register Level 2 journals.`,
      "Together, they advance a research programme on agency, judgment, responsibility, scientific inference, and human formation grounded in both empirical and philosophical inquiry.",
    ],
  },
];

export const Route = createFileRoute("/news")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL_SELF },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: URL_SELF,
          name: TITLE,
          description: DESCRIPTION,
        }),
      },
    ],
  }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            News
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.1] text-foreground md:text-5xl">
            Updates from the research programme
          </h1>
          <RecordFigures />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8 space-y-12">
          <article className="border-t border-border pt-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              25 November 2026 · Video · JMIR Publications
            </p>
            <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
              Beyond AI Disclosure in Research
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground/85">
              Author video published by JMIR Publications discussing{" "}
              <em>
                Derivative Epistemic Agency: AI-Mediated Scientific Cognition
                and the Limits of Human Answerability
              </em>{" "}
              in <em>JMIR Metascience and Research Integrity</em> (DOI{" "}
              <a
                href="https://metascience.jmir.org/2026/1/e105907"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 hover:text-foreground"
              >
                10.2196/105907
              </a>
              ).
            </p>
            <div className="mt-6 aspect-video w-full overflow-hidden rounded-md border border-border bg-muted/30">
              <iframe
                className="h-full w-full"
                src="https://www.youtube-nocookie.com/embed/LW9HTcRjN7o"
                title="Beyond AI Disclosure in Research | JMIR Metascience and Research Integrity"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              <a
                href="https://www.youtube.com/watch?v=LW9HTcRjN7o"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-dotted underline-offset-4 hover:text-foreground"
              >
                Watch on YouTube →
              </a>
            </p>
          </article>
          {ITEMS.map((item) => (
            <article key={item.heading} className="border-t border-border pt-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {item.date}
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                {item.heading}
              </h2>
              <div className="mt-5 space-y-4">
                {item.body.map((p) => (
                  <p key={p} className="text-base leading-relaxed text-foreground/85">
                    {p}
                  </p>
                ))}
              </div>
            </article>
          ))}
          <LatestArticle />
        </div>
      </section>
    </div>
  );
}
