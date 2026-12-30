import { createFileRoute, Link } from "@tanstack/react-router";
import portrait from "../assets/ake-elden-portrait.jpg.asset.json";
import { Button } from "../components/ui/button";
import { LatestArticle } from "../components/LatestArticle";
import {
  BOOK_CHAPTERS,
  EARLIER_ARTICLES,
  JOURNAL_ARTICLES,
  SELECTED,
  TOTAL_PEER_REVIEWED_ARTICLES,
  ACCEPTED_FORTHCOMING,
} from "../data/publications";

const TITLE =
  "Åke Elden, PhD — Philosophy of Technology, Social Epistemology, Theological-Anthropology";
const DESCRIPTION =
  "Åke Elden, PhD (Dr.psychol.), is a Researcher and Research Advisor at NLA University College. His work spans philosophy of technology, social epistemology, theological-anthropology, and empirical research in psychology, health sciences, and education.";
const URL_SELF = "https://akeelden.com/";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: URL_SELF },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          url: URL_SELF,
          name: TITLE,
          description: DESCRIPTION,
          mainEntity: {
            "@type": "Person",
            name: "Åke Elden",
            url: URL_SELF,
            identifier: "https://orcid.org/0009-0003-0965-7666",
            sameAs: [
              "https://orcid.org/0009-0003-0965-7666",
              "https://nva.sikt.no/research-profile/57416",
            ],
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-6 px-6 py-8 sm:grid-cols-[1.3fr_1fr] sm:gap-12 sm:py-12 lg:gap-20 lg:px-8 lg:py-16">
        <div className="max-w-xl">
          <p className="text-sm text-muted-foreground">Philosophy · Technology · Theology · Anthropology</p>
          <h1 className="mt-4 font-display text-4xl leading-tight tracking-normal text-foreground md:text-5xl">
            Åke Elden<span className="mt-2 block font-sans text-base text-muted-foreground">PhD (Dr.psychol.) · Researcher and Research Advisor, NLA University College</span>
          </h1>
          <p className="mt-7 text-lg leading-relaxed text-foreground">
            What makes it possible for us to judge, act freely, and take responsibility?
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            I explore how technology changes these possibilities — and what we need to preserve them.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button asChild><Link to="/inquiry">Explore my research →</Link></Button>
            <Button asChild variant="link"><Link to="/academic-profile">About me</Link></Button>
          </div>
          <p className="mt-5 text-xs text-muted-foreground">
            ORCID:{" "}
            <a
              href="https://orcid.org/0009-0003-0965-7666"
              target="_blank"
              rel="me noopener noreferrer"
              className="underline decoration-dotted underline-offset-4 hover:text-foreground"
            >
              0009-0003-0965-7666
            </a>
          </p>
        </div>
        <figure className="mx-auto w-full max-w-[240px] sm:max-w-[350px]">
          <img
            src={portrait.url}
            alt="Portrait of Åke Elden in black and white"
            width={350}
            height={350}
            className="aspect-square w-full object-contain grayscale"
            fetchPriority="high"
          />
        </figure>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-10 lg:px-8">
          <LatestArticle />
          <p className="mt-4 text-sm text-muted-foreground">
            <Link to="/blog/$slug" params={{ slug: "when-institutions-cannot-answer" }} className="underline decoration-dotted underline-offset-4 hover:text-foreground">
              Read a plain-language introduction to the article →
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-20">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl leading-snug tracking-normal text-foreground">
                The Philosophy of Exercisable Human Capacities
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Having a capacity is not the same as being able to exercise it.
                My research asks what must be in place for human knowledge, judgment,
                freedom, and responsibility to become real possibilities.
              </p>
              <Button asChild variant="link" className="mt-4 h-auto px-0">
                <Link to="/research-premises">Read the philosophical framework →</Link>
              </Button>
            </div>
            <div className="divide-y divide-border border-y border-border">
              <Link to="/publications" className="flex items-center justify-between gap-4 py-5 text-foreground hover:underline underline-offset-4">
                <span><span className="block font-display text-lg tracking-normal">Peer-reviewed publications</span><span className="mt-1 block text-sm text-muted-foreground">{TOTAL_PEER_REVIEWED_ARTICLES} journal articles (1999–2026) and {BOOK_CHAPTERS.length} Routledge chapters in NVA{ACCEPTED_FORTHCOMING.map((a) => ` · ${a.titles.length} accepted in ${a.venue}`).join("")}</span></span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/blog" className="flex items-center justify-between gap-4 py-5 text-foreground hover:underline underline-offset-4">
                <span><span className="block font-display text-lg tracking-normal">Reflective notes &amp; essays</span><span className="mt-1 block text-sm text-muted-foreground">Public writing and working reflections — separate from peer-reviewed research</span></span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/contact" className="flex items-center justify-between gap-4 py-5 text-foreground hover:underline underline-offset-4">
                <span><span className="block font-display text-lg tracking-normal">Get in touch</span><span className="mt-1 block text-sm text-muted-foreground">akeeld@nla.no</span></span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl leading-snug tracking-normal text-foreground">
              Empirical and interdisciplinary breadth
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              The philosophical programme grows out of more than two decades of empirical and regulated research — spanning experimental psychology and psychophysiology (Dr.psychol.), clinical and health sciences, and education research. Alongside {JOURNAL_ARTICLES.length} peer-reviewed journal articles and {BOOK_CHAPTERS.length} Routledge book chapters in 2026, the verified NVA record includes {EARLIER_ARTICLES.length} earlier empirical articles (1999–2025).
            </p>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div className="border-t border-border pt-4">
              <p className="font-display text-base text-foreground">Psychology &amp; psychophysiology</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Experimental work on attention, prepulse inhibition, colour vision, and clinical assessment (UiT, 1999–2010).</p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="font-display text-base text-foreground">Health &amp; life sciences</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Clinical rheumatology trials (PREMIER) and 2026 systematic reviews in rehabilitation, paediatrics, and health communication.</p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="font-display text-base text-foreground">Education &amp; technology</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Human skills in STEM engineering education, Routledge chapters on physical education, and AI governance.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display text-2xl tracking-normal text-foreground">Selected peer-reviewed articles (2026)</h2>
            <Button asChild variant="link" className="px-0"><Link to="/publications">Full publication record →</Link></Button>
          </div>
          <ol className="mt-6 grid gap-x-12 md:grid-cols-2">
            {SELECTED.map((p) => (
              <li key={p.title} className="border-t border-border py-6">
                <h3 className="font-display text-lg leading-snug tracking-normal text-foreground">
                  {p.href ? (
                    <a href={p.href} target="_blank" rel="noopener noreferrer" className="underline decoration-dotted underline-offset-4 hover:text-muted-foreground">{p.title}</a>
                  ) : p.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{p.venue}{p.year ? ` · ${p.year}` : ""}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
