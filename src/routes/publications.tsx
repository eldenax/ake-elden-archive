import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";
import {
  PUBLICATIONS,
  JOURNAL_ARTICLES,
  BOOK_CHAPTERS,
  EARLIER_ARTICLES,
  PUBLIC_WRITING,
  TOTAL_PEER_REVIEWED_ARTICLES,
  ACCEPTED_FORTHCOMING,
  ACCEPTED_FORTHCOMING_NOTE,
  CV_ONLY_NOTE,
  UNDER_REVIEW,
  ALL_ENTRIES,
  SELECTED,
  type Capacity,
} from "../data/publications";
import { THEMES } from "../data/themes";
import {
  PublicationCard,
  CAPACITY_LABEL,
  CAPACITY_DESCRIPTION,
} from "../components/PublicationCard";
import { RecordFigures } from "../components/RecordFigures";
import { LatestArticle } from "../components/LatestArticle";

const TITLE = "Publications — Åke Elden";
const DESCRIPTION = `Publications of Åke Elden, verified against NVA (December 2026): ${TOTAL_PEER_REVIEWED_ARTICLES} peer-reviewed journal articles (1999–2026, including ${JOURNAL_ARTICLES.length} in 2026) and ${BOOK_CHAPTERS.length} Routledge book chapters, plus ${ACCEPTED_FORTHCOMING_NOTE}; clearly separated from manuscripts under review, working papers, and public writing.`;
const URL_SELF = "https://akeelden.com/publications";

const publicationsSearchSchema = z.object({
  capacity: z.string().optional(),
});

export const Route = createFileRoute("/publications")({
  validateSearch: zodValidator(publicationsSearchSchema),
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
          about: { "@type": "Person", name: "Åke Elden" },
          hasPart: PUBLICATIONS.map((p) => ({
            "@type": "ScholarlyArticle",
            headline: p.title,
            datePublished: p.year,
            isPartOf: { "@type": "Periodical", name: p.venue },
            ...(p.doi ? { identifier: `https://doi.org/${p.doi}` } : {}),
            ...(p.href ? { url: p.href } : {}),
            author: { "@type": "Person", name: "Åke Elden" },
          })),
        }),
      },
    ],
  }),
  component: PublicationsPage,
});

const LEVEL_2 = JOURNAL_ARTICLES.filter((p) => p.level === "2").length;
const ARTICLES = JOURNAL_ARTICLES.length;
const EMPIRICAL_2026 = JOURNAL_ARTICLES.filter((p) => p.stream === "empirical");

function PublicationsPage() {
  const { capacity } = Route.useSearch();
  const activeCapacity = (
    ["presupposed", "transformed", "concealed"] as Capacity[]
  ).includes(capacity as Capacity)
    ? (capacity as Capacity)
    : undefined;

  const filtered = activeCapacity
    ? ALL_ENTRIES.filter((p) => p.capacities?.includes(activeCapacity))
    : undefined;

  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Publications
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.1] text-foreground md:text-5xl">
            Peer-reviewed publications
          </h1>
          <p className="mt-6 text-base leading-relaxed text-foreground/85">
            {TOTAL_PEER_REVIEWED_ARTICLES} peer-reviewed journal articles
            (1999–2026) and {BOOK_CHAPTERS.length} peer-reviewed Routledge book
            chapters, verified against NVA (Nasjonalt vitenarkiv) on 30 December
            2026 — including {ARTICLES} journal articles in 2026 ({LEVEL_2} in
            Level 2 channels). {ACCEPTED_FORTHCOMING_NOTE}. {CV_ONLY_NOTE} Peer-reviewed outputs are separated below from
            manuscripts under review, working papers, and public writing.
          </p>

          <RecordFigures />

          <p className="mt-6 text-sm text-muted-foreground">
            Drafts, working papers, and items in preparation are kept separately
            on the{" "}
            <Link
              to="/research-notes"
              className="underline decoration-dotted underline-offset-4 hover:text-foreground"
            >
              research notes
            </Link>{" "}
            page. The canonical record is on the{" "}
            <Link
              to="/academic-profile"
              className="underline decoration-dotted underline-offset-4 hover:text-foreground"
            >
              academic profile
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      {!activeCapacity && (
        <section className="border-b border-border bg-muted/30">
          <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
            <LatestArticle />
          </div>
        </section>
      )}

      {activeCapacity ? (
        <section className="bg-muted/30">
          <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Filtered archive
            </p>
            <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
              {CAPACITY_LABEL[activeCapacity]} capacities
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-foreground/85">
              {CAPACITY_DESCRIPTION[activeCapacity]}
            </p>
            <div className="mt-6">
              <Link
                to="/publications"
                search={{}}
                className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
              >
                Clear filter
              </Link>
            </div>
            <div className="mt-10 space-y-10">
              {filtered && filtered.length > 0 ? (
                filtered.map((p) => <PublicationCard key={p.title} p={p} />)
              ) : (
                <p className="border-t border-border pt-6 text-sm italic text-muted-foreground">
                  No entries are currently tagged with this capacity.
                </p>
              )}
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="border-b border-border bg-muted/30">
            <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Selected publications
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                {SELECTED.length} papers to read first
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Ordered as a route through the programme: social philosophy,
                ethics, action and responsibility, agency, institutional
                philosophy, philosophy of science.
              </p>
              <div className="mt-10 space-y-10">
                {SELECTED.map((p) => (
                  <PublicationCard key={p.title} p={p} />
                ))}
              </div>
            </div>
          </section>

          <section className="border-b border-border">
            <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Complete record
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                Published articles by theme
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Peer-reviewed articles that have appeared in print or been
                formally accepted. Norwegian channel levels are given where a
                level is registered.
              </p>
              <div className="mt-12 space-y-16">
                {THEMES.map((t) => {
                  const pubs = JOURNAL_ARTICLES.filter(
                    (p) => p.themeSlug === t.slug,
                  );
                  if (pubs.length === 0) return null;
                  return (
                    <div key={t.slug}>
                      <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                        Theme {t.number.toString().padStart(2, "0")}
                      </p>
                      <h3 className="mt-2 font-display text-xl text-foreground md:text-2xl">
                        <Link
                          to="/inquiry/$slug"
                          params={{ slug: t.slug }}
                          className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
                        >
                          {t.name}
                        </Link>
                      </h3>
                      <div className="mt-8 space-y-10">
                        {pubs.map((p) => (
                          <PublicationCard key={p.title} p={p} />
                        ))}
                      </div>
                    </div>
                  );
                })}

                {EMPIRICAL_2026.length > 0 && (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                      Interdisciplinary collaborations
                    </p>
                    <h3 className="mt-2 font-display text-xl text-foreground md:text-2xl">
                      Empirical and clinical systematic reviews (2026)
                    </h3>
                    <div className="mt-8 space-y-10">
                      {EMPIRICAL_2026.map((p) => (
                        <PublicationCard key={p.title} p={p} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          <section className="border-b border-border bg-muted/30">
            <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Peer-reviewed book chapters
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                Academic book chapters (2026)
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Peer-reviewed chapters registered as AcademicChapter in NVA.
              </p>
              <div className="mt-10 space-y-8">
                {BOOK_CHAPTERS.map((c) => (
                  <article key={c.title} className="border-t border-border pt-6">
                    <h3 className="font-display text-lg leading-snug text-foreground md:text-xl">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground">{c.authors}</p>
                    <p className="mt-3 text-base leading-relaxed text-foreground/85">
                      {c.summary}
                    </p>
                    <p className="mt-3 text-sm text-foreground/85">
                      In <em>{c.bookTitle}</em> · {c.publisher} · {c.year} · ISBN {c.isbn} ·{" "}
                      <a
                        href={c.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-dotted underline-offset-4 hover:text-foreground"
                      >
                        {c.doi ? "DOI" : "NVA record"}
                      </a>
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="border-b border-border">
            <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Earlier empirical record
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                Peer-reviewed empirical articles (1999–2025)
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {EARLIER_ARTICLES.length} peer-reviewed journal articles in psychology and psychophysiology, clinical and health sciences, and STEM education research, verified in NVA or listed from the CV.
              </p>
              <ul className="mt-10 space-y-6">
                {EARLIER_ARTICLES.map((a) => (
                  <li key={`${a.year}-${a.title}`} className="border-t border-border pt-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-base leading-snug text-foreground md:text-lg">
                        {a.title}
                      </h3>
                      <span className="inline-flex items-center rounded-sm border border-border bg-background px-2 py-0.5 text-[0.7rem] font-medium uppercase tracking-[0.15em] text-muted-foreground">
                        {a.field}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{a.authors}</p>
                    <p className="mt-1.5 text-sm text-foreground/85">
                      {a.venue} · {a.year} ·{" "}
                      <a
                        href={a.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-dotted underline-offset-4 hover:text-foreground"
                      >
                        {a.doi ? "DOI" : "NVA record"}
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="border-b border-border">
            <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Accepted
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                Accepted and forthcoming
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Articles formally accepted by a journal and awaiting
                publication. They are not yet counted in the published record
                above and will move there once they appear.
              </p>
              <ul className="mt-8 divide-y divide-border border-y border-border">
                {ACCEPTED_FORTHCOMING.map((a) => (
                  <li key={a.venue} className="py-6">
                    <p className="text-sm text-muted-foreground">
                      <span className="italic">{a.venue}</span> ·{" "}
                      {a.titles.length} articles accepted
                    </p>
                    <ul className="mt-4 space-y-4">
                      {a.titles.map((t) => (
                        <li key={t.title}>
                          <p className="font-display text-lg leading-snug text-foreground">
                            {t.title}
                          </p>
                          <p className="mt-1 text-sm text-muted-foreground">
                            Åke Elden · Accepted, forthcoming
                            {t.subtitlePending && " · full title to follow"}
                            {t.href && (
                              <>
                                {" · "}
                                <a
                                  href={t.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="underline decoration-dotted underline-offset-4 hover:decoration-solid"
                                >
                                  {t.note ?? "Link"}
                                </a>
                              </>
                            )}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="border-b border-border bg-muted/30">
            <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Under review
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                Manuscripts under review
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Submitted manuscripts awaiting decision or revision. Not part of
                the published record.
              </p>
              <div className="mt-10 space-y-10">
                {UNDER_REVIEW.map((p) => (
                  <PublicationCard key={p.title} p={p} />
                ))}
              </div>
            </div>
          </section>

          <section>
            <div className="mx-auto max-w-3xl px-6 py-20 lg:px-8">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Non-peer-reviewed dissemination and drafts
              </p>
              <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
                Public writing, working papers, and reflective notes
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Kept strictly separate from peer-reviewed research above: opinion pieces registered as media feature articles in NVA, unpublished academic drafts, and reflective essays.
              </p>
              <ul className="mt-8 space-y-4">
                {PUBLIC_WRITING.map((item) => (
                  <li key={item.title} className="border-t border-border pt-4">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display text-base text-foreground underline decoration-dotted underline-offset-4 hover:text-muted-foreground"
                    >
                      {item.title}
                    </a>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {item.kind} · {item.month} {item.year}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
                <Link
                  to="/research-notes"
                  className="underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  Working papers and drafts →
                </Link>
                <Link
                  to="/blog"
                  className="underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  Reflective notes and essays →
                </Link>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
