import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { LanguageToggle } from "@/components/LanguageToggle";

import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { BLOG_POSTS } from "../data/blog";
import { supabase } from '@/integrations/supabase/client';

/** Freshness signal derived from the most recent dated content item. */
const LAST_UPDATED = (() => {
  const dates = BLOG_POSTS.map((p) => p.date).filter(Boolean).sort();
  const latest = dates[dates.length - 1];
  const d = latest ? new Date(latest) : new Date();
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
})();


function NotFoundComponent() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          Error 404
        </p>
        <h1 className="mt-4 font-display text-5xl leading-tight text-foreground sm:text-6xl">
          Page not found
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground">
          The page you requested does not exist or has been moved. If you are looking for Dr. Elden’s research, try one of the paths below.
        </p>
        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/inquiry"
            className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Research Programme
          </Link>
          <Link
            to="/concept-graph"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Research Map
          </Link>
        </div>
        <div className="mt-8 text-sm text-muted-foreground">
          Or return to the{" "}
          <Link to="/" className="underline decoration-dotted underline-offset-4 hover:text-foreground">
            homepage
          </Link>
          .
        </div>
      </div>
    </section>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const SITE_URL = "https://akeelden.com";
const SITE_TITLE =
  "Åke Elden, PhD — Philosophy of Technology, Social Epistemology, Theological-Anthropology";
const SITE_DESCRIPTION =
  "Åke Elden studies the conditions under which judgment, responsibility, agency, and explanation become possible, and how technological and institutional systems reorganize them.";

const PERSON_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Åke Elden",
  honorificSuffix: "PhD",
  jobTitle: "Researcher and Research Advisor",
  hasOccupation: {
    "@type": "Occupation",
    name: "Researcher and Research Advisor, NLA University College",
  },
  description:
    "Researcher in philosophy of technology, social epistemology, and theological-anthropology.",
  url: SITE_URL,
  identifier: "https://orcid.org/0009-0003-0965-7666",
  sameAs: [
    "https://orcid.org/0009-0003-0965-7666",
    "https://philpeople.org/profiles/aake-elden",
    "https://philpapers.org/s/Aake%20Elden",
    "https://nva.sikt.no/research-profile/57416",
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "NLA University College",
    url: "https://www.nla.no/",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Oslo",
      addressCountry: "NO",
    },
  },
  knowsAbout: [
    "Philosophy of Artificial Intelligence",
    "Philosophy of Technology",
    "Theological-Anthropology",
    "Ethics",
    "Epistemology",
  ],
};

const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_TITLE,
  url: SITE_URL,
  inLanguage: "en",
  author: { "@type": "Person", name: "Åke Elden" },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "google-site-verification", content: "sdn560UWN_kQRliNum7DXJIhoNwotxqq6wmw0C02Oys" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: SITE_TITLE },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "author", content: "Åke Elden" },
      { property: "og:site_name", content: "Dr. Åke Elden" },
      { property: "og:title", content: SITE_TITLE },
      { property: "og:description", content: SITE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: SITE_TITLE },
      { name: "twitter:description", content: SITE_DESCRIPTION },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=Libre+Baskerville:wght@400;700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "me", href: "https://orcid.org/0009-0003-0965-7666" },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(PERSON_JSONLD) },
      { type: "application/ld+json", children: JSON.stringify(WEBSITE_JSONLD) },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const RESEARCH_MENU = [
  { to: "/inquiry", label: "Overview" },
  { to: "/research-premises", label: "Core ideas" },
  { to: "/current-research", label: "Current work" },
  { to: "/research-notes", label: "Working papers" },
] as const;

const NAV = [
  { to: "/publications", label: "Publications" },
  { to: "/academic-profile", label: "About" },
  { to: "/blog", label: "Notes" },
  { to: "/ki-oversikt", label: "AI in Norway" },
  { to: "/cv", label: "CV" },
  { to: "/contact", label: "Contact" },
] as const;

function ResearchMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Button
        type="button"
        variant="ghost"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className="h-auto p-0 text-xs font-normal text-foreground/70 hover:bg-transparent md:text-sm"
      >
        Research <span aria-hidden>▾</span>
      </Button>
      {open && (
        <div className="absolute right-0 top-full z-50 w-56 rounded-md border border-border bg-background p-2 shadow-md">
          {RESEARCH_MENU.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => setOpen(false)}
              activeProps={{ className: "font-semibold text-foreground" }}
              className="block rounded px-3 py-2 text-sm text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
            >
              {n.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-6 py-2 sm:gap-6 lg:px-8">
        <Link to="/" className="shrink-0 font-display text-base tracking-tight text-foreground">
          Åke Elden
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-xs sm:gap-x-5 md:text-sm">
          <ResearchMenu />
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeProps={{ className: "font-semibold text-foreground" }}
              activeOptions={{ exact: true }}
              className="text-foreground/70 transition-colors hover:text-foreground"
            >
              {n.label}
            </Link>
          ))}
          <LanguageToggle />
        </nav>

      </div>
    </header>
  );
}


function Footer() {
  const router = useRouter();
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => { supabase.auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user))); }, [router.state.location.pathname]);
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Affiliation & contact */}
          <div className="space-y-4">
            <div>
              <p className="font-display text-sm text-foreground">Dr. Åke Elden</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Researcher and Research Advisor · NLA University College · Oslo, Norway
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Email:{" "}
              <a
                href="mailto:akeeld@nla.no"
                className="underline decoration-dotted underline-offset-4 hover:text-foreground"
              >
                akeeld@nla.no
              </a>
            </p>
            <p className="text-xs text-muted-foreground">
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

          {/* Scholarly profiles */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Scholarly profiles
            </p>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <a
                  href="https://orcid.org/0009-0003-0965-7666"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  ORCID
                </a>
              </li>

              <li>
                <a
                  href="https://philpapers.org/s/Aake%20Elden"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  PhilPapers
                </a>
              </li>
              <li>
                <a
                  href="https://philpeople.org/profiles/aake-elden"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  PhilPeople
                </a>
              </li>
              <li>
                <a
                  href="https://nva.sikt.no/research-profile/57416"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  NVA Filter — Nasjonalt vitenarkiv
                </a>
              </li>
            </ul>
          </div>

          {/* Professional */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Professional
            </p>
            <ul className="mt-4 space-y-2 text-xs">
              <li>
                <Link
                  to="/academic-profile"
                  className="text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  Academic profile
                </Link>
              </li>

              <li>
                <Link
                  to="/cv"
                  className="text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  Download CV
                </Link>
              </li>
              <li>
                <Link
                  to="/news"
                  className="text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground"
                >
                  Updates
                </Link>
              </li>
            </ul>
          </div>

          {/* Copyright & last updated */}
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Site
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              © {new Date().getFullYear()} Åke Elden
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Last updated: {LAST_UPDATED}
            </p>
            <Button asChild variant="link" className="mt-3 h-auto p-0 text-xs text-muted-foreground"><Link to={signedIn ? '/editor-ai' : '/auth'}>{signedIn ? 'Editorial workspace' : 'Editor sign-in'}</Link></Button>

          </div>
        </div>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(event => {
      if (!['SIGNED_IN', 'SIGNED_OUT', 'USER_UPDATED'].includes(event)) return;
      void router.invalidate();
      if (event !== 'SIGNED_OUT') void queryClient.invalidateQueries();
    });
    return () => data.subscription.unsubscribe();
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 pt-16">
          <Outlet />
        </main>
        <Footer />
      </div>
    </QueryClientProvider>
  );
}
