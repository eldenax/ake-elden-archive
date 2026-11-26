import {
  JOURNAL_ARTICLES,
  BOOK_CHAPTERS,
  TOTAL_PEER_REVIEWED_ARTICLES,
} from "../data/publications";

const ARTICLES_2026 = JOURNAL_ARTICLES.length;
const CHAPTERS_2026 = BOOK_CHAPTERS.length;
const LEVEL_2 = JOURNAL_ARTICLES.filter((p) => p.level === "2").length;

const FIGURES = [
  {
    label: "Journal articles (2026)",
    value: ARTICLES_2026,
    note: "peer-reviewed in NVA",
  },
  {
    label: "Book chapters (2026)",
    value: CHAPTERS_2026,
    note: "peer-reviewed · Routledge",
  },
  {
    label: "All articles (1999–2026)",
    value: TOTAL_PEER_REVIEWED_ARTICLES,
    note: "empirical & theoretical",
  },
  {
    label: "Level 2 channels",
    value: LEVEL_2,
    note: "Norwegian register",
  },
];

/**
 * The 2026 publication count as a scannable band, so the headline numbers are
 * visible before a visitor starts reading the list.
 */
export function RecordFigures() {
  return (
    <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-4">
      {FIGURES.map((f) => (
        <div key={f.label} className="bg-background p-5">
          <dt className="text-[0.7rem] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {f.label}
          </dt>
          <dd className="mt-2 font-display text-3xl leading-none text-foreground">
            {f.value}
          </dd>
          <p className="mt-2 text-xs text-muted-foreground">{f.note}</p>
        </div>
      ))}
    </dl>
  );
}
