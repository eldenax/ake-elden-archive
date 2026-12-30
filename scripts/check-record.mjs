// Guards the shape of the publication record: one peer-reviewed journal corpus,
// with canonical publisher links, book chapters, and earlier empirical articles matching NVA.
// Run with: bun run check:record
import {
  PUBLICATIONS,
  JOURNAL_ARTICLES,
  BOOK_CHAPTERS,
  EARLIER_ARTICLES,
  TOTAL_PEER_REVIEWED_ARTICLES,
  ACCEPTED_FORTHCOMING,
} from "../src/data/publications.ts";
import { PAPERS } from "../src/data/papers.ts";
import { THEMES } from "../src/data/themes.ts";

const VENUE = "JMIR Metascience and Research Integrity";
const PUBLISHED_URL = "https://metascience.jmir.org/2026/1/e105907";
const LATEST_DOI = "10.1177/1468795x261518781";
const LATEST_URL = `https://doi.org/${LATEST_DOI}`;

const failures = [];
const check = (ok, message) => {
  if (!ok) failures.push(message);
};

check(
  PUBLICATIONS.length === JOURNAL_ARTICLES.length,
  `every record item should be a journal article (${JOURNAL_ARTICLES.length} of ${PUBLICATIONS.length})`,
);
check(
  JOURNAL_ARTICLES.length === 27,
  `expected 27 peer-reviewed 2026 journal articles verified in NVA, found ${JOURNAL_ARTICLES.length}`,
);
check(
  BOOK_CHAPTERS.length === 3,
  `expected 3 peer-reviewed 2026 Routledge book chapters verified in NVA, found ${BOOK_CHAPTERS.length}`,
);
check(
  EARLIER_ARTICLES.length === 13,
  `expected 13 earlier peer-reviewed empirical articles (1999–2025) verified in NVA, found ${EARLIER_ARTICLES.length}`,
);
check(
  TOTAL_PEER_REVIEWED_ARTICLES === JOURNAL_ARTICLES.length + EARLIER_ARTICLES.length,
  `TOTAL_PEER_REVIEWED_ARTICLES (${TOTAL_PEER_REVIEWED_ARTICLES}) should equal 2026 + earlier articles`,
);

const tas = ACCEPTED_FORTHCOMING.find((a) => a.venue === "Theology and Science");
check(
  tas?.titles.length === 4,
  `expected 4 accepted articles in Theology and Science, found ${tas?.titles.length}`,
);
check(
  !PUBLICATIONS.some((p) => p.venue === "Theology and Science"),
  "accepted Theology and Science articles must stay out of the published count until they are published",
);

const themeSlugs = new Set(THEMES.map((t) => t.slug));
const unmapped = JOURNAL_ARTICLES.filter(
  (p) => p.stream !== "empirical" && !themeSlugs.has(p.themeSlug),
);
check(
  unmapped.length === 0,
  `every 2026 journal article must map to a theme or stream="empirical" (unmapped: ${unmapped.map((p) => p.title).join(", ")})`,
);

const jmir = PUBLICATIONS.filter((p) => p.venue === VENUE);
check(
  jmir.length === 1,
  `expected exactly one ${VENUE} article, found ${jmir.length}`,
);
check(
  jmir[0]?.href === PUBLISHED_URL,
  `the ${VENUE} article should link to ${PUBLISHED_URL}, found ${jmir[0]?.href}`,
);
check(
  !/preprint/i.test(jmir[0]?.status ?? ""),
  `the ${VENUE} article should no longer carry a preprint status (found "${jmir[0]?.status}")`,
);
check(
  !PUBLICATIONS.some((p) => /preprint/i.test(p.status ?? "")),
  "no record item should carry a preprint status",
);

const latest = PUBLICATIONS.find((p) => p.doi === LATEST_DOI);
check(
  Boolean(latest),
  `expected the latest-article record item with DOI ${LATEST_DOI} in PUBLICATIONS`,
);
check(
  latest?.href === LATEST_URL,
  `the latest-article record item should link to ${LATEST_URL}, found ${latest?.href}`,
);
const orphanPapers = PUBLICATIONS.filter(
  (p) => p.paperSlug && !PAPERS.some((paper) => paper.slug === p.paperSlug),
);
check(
  orphanPapers.length === 0,
  `every record item with a paperSlug needs a paper page (missing: ${orphanPapers.map((p) => p.paperSlug).join(", ")})`,
);

if (failures.length) {
  console.error("Publication record check FAILED:");
  for (const f of failures) console.error(`  ✗ ${f}`);
  process.exit(1);
}

console.log(
  `Publication record check PASSED — ${JOURNAL_ARTICLES.length} peer-reviewed 2026 articles, ${BOOK_CHAPTERS.length} Routledge chapters, ${EARLIER_ARTICLES.length} earlier empirical articles (${TOTAL_PEER_REVIEWED_ARTICLES} total journal articles).`,
);
