import React, { useEffect, useRef, useState } from "react";

import { Link } from "../../components/ui/typedDocusaurus";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import UrlCheckForm, {
  FOCUS,
  INPUT_BASE,
  TEXT_LINK,
  normalizeUrl,
} from "@site/src/components/hub-spot/UrlCheckForm";
import SocialCard, { cardFor } from "@site/src/components/seo/SocialCard";

const CAMPAIGN = "saas-app-health-2026";
const LINKEDIN = "https://www.linkedin.com/in/marcelveselka/";

const SIGNUP_URL = "https://cmd.wopee.io/signup";
const RUN_PROMPT =
  "Act as a new visitor. Find the sign-up or free trial, register, log in and try the core flows. Report anything that fails, misleads or needs a second try. If the form rejects your test e-mail or asks you to confirm it, report where you stopped; that is not a defect.";

const runHref = (url: string | null) =>
  url
    ? `${SIGNUP_URL}?url=${encodeURIComponent(url)}&prompt=${encodeURIComponent(RUN_PROMPT)}`
    : SIGNUP_URL;

const push = (event: string, params: Record<string, string> = {}) => {
  const w = window as typeof window & { dataLayer?: object[] };
  // GTM data layer variables keep the last value pushed, so every event
  // clears the parameters it does not set itself (undefined resets them).
  w.dataLayer?.push({
    event,
    placement: undefined,
    cta: undefined,
    has_url: undefined,
    page_path: window.location.pathname,
    ...params,
  });
};
const track = (cta: string) => push("saas_health_cta", { cta });

// The visitor's utm_* params for the HubSpot payload only. The page's own
// campaign fills in when the visitor arrived without one.
function useUtm(cta: string) {
  const fallback = `utm_source=wopee.io&utm_medium=landing-page&utm_campaign=${CAMPAIGN}&utm_content=${cta}`;
  const [query, setQuery] = useState(fallback);
  useEffect(() => {
    const incoming = new URLSearchParams(window.location.search);
    const params = new URLSearchParams();
    incoming.forEach((value, key) => {
      if (key.startsWith("utm_")) params.set(key, value);
    });
    if (!params.has("utm_source")) params.set("utm_source", "wopee.io");
    if (!params.has("utm_medium")) params.set("utm_medium", "landing-page");
    if (!params.has("utm_campaign")) params.set("utm_campaign", CAMPAIGN);
    if (!params.has("utm_content")) params.set("utm_content", cta);
    setQuery(params.toString());
  }, [cta]);
  return query;
}

type Tone = "strong" | "mid" | "light" | "empty" | "dashed";

type Seg = {
  value: number;
  tone: Tone;
  label: string;
  /** Printed inside the segment. Default: the value, when the segment is wide enough. "" prints nothing. */
  text?: string;
  /** The legend swatch shows every tone up to this one (labels that count cumulatively). */
  cumulative?: boolean;
};

type Viz = { total: number; segments: Seg[]; bracket?: { upTo: number; label: string } };

const KEY_NUMBERS: {
  id: string;
  value: string;
  of: string;
  label: string;
  viz: Viz;
}[] = [
  {
    id: "signup-defects",
    value: "24",
    of: "of 28",
    label:
      "had at least one open finding in sign-up, registration or the trial form, from a failed first submit down to a copy slip. 17 of them at High or Medium.",
    viz: {
      total: 28,
      bracket: { upTo: 2, label: "24 with an open defect" },
      segments: [
        { value: 17, tone: "strong", label: "17 at High or Medium" },
        {
          value: 7,
          tone: "mid",
          label: "24 with an open defect",
          text: "",
          cumulative: true,
        },
        {
          value: 4,
          tone: "dashed",
          label: "4 with no sign-up we could use or test",
        },
      ],
    },
  },
  {
    id: "before-login-findings",
    value: "About 55%",
    of: "",
    label: "of valid findings are visible before the user even logs in.",
    viz: {
      total: 363,
      bracket: { upTo: 2, label: "before login" },
      segments: [
        { value: 110, tone: "strong", label: "110 on the public website" },
        { value: 90, tone: "mid", label: "90 on sign-up, login and reset" },
        { value: 163, tone: "light", label: "The rest, inside the app" },
      ],
    },
  },
  {
    id: "core-flows-not-green",
    value: "67",
    of: "of 250",
    label:
      "core app flows were not green (10 flows on each of 25 products). 60 of them failed on a real defect in the app.",
    viz: {
      total: 250,
      segments: [
        { value: 183, tone: "light", label: "183 passed (73%)" },
        { value: 60, tone: "strong", label: "60 failed on a real defect" },
        { value: 1, tone: "mid", label: "1 our own wrong expectation" },
        { value: 6, tone: "dashed", label: "6 couldn't run" },
      ],
    },
  },
];

const SEVERITY: Seg[] = [
  { value: 37, tone: "strong", label: "37 High (10%)", text: "37" },
  { value: 124, tone: "mid", label: "124 Medium (34%)" },
  { value: 202, tone: "light", label: "202 Low (56%)" },
];

const FACTS: { id: string; figure: string; label: string }[] = [
  { id: "products-tested", figure: "28", label: "products tested" },
  { id: "findings-filed", figure: "381", label: "findings filed" },
  {
    id: "valid-findings",
    figure: "363 of 381",
    label: "still valid, not closed by us (95%)",
  },
  {
    id: "median-findings",
    figure: "12",
    label: "median valid findings per product",
  },
  {
    id: "products-with-high",
    figure: "25 of 28",
    label: "with at least one High still open on 19 October",
  },
];

const PUBLISHED = "2026-10-19";
const UPDATED = "2026-12-03";
const PAGE_URL = "https://wopee.io/saas-app-health/";
const CSV_PATH = "/saas-app-health/saas-app-health-2026.csv";
const CITE =
  "Wopee.io, “We tried to sign up for 28 SaaS products as strangers”, SaaS app health research, October 2026, n = 28, https://wopee.io/saas-app-health/";

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline:
      "We tried to sign up for 28 SaaS products as strangers. 24 had a defect in sign-up.",
    description:
      "An AI testing agent tried to sign up for 28 Czech and Slovak SaaS products and tried the ~10 flows that matter. 363 of 381 findings are still valid (not closed by us); 341 of them were re-checked in a second pass.",
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    author: {
      "@type": "Person",
      name: "Marcel Veselka",
      url: "https://wopee.io/marcel/",
    },
    publisher: {
      "@type": "Organization",
      name: "Wopee.io",
      url: "https://wopee.io/",
      logo: {
        "@type": "ImageObject",
        url: "https://wopee.io/img/icon-512.png",
      },
    },
    mainEntityOfPage: PAGE_URL,
    image: `https://wopee.io${cardFor("/saas-app-health/")?.image ?? ""}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Wopee.io SaaS app health, October 2026",
    description:
      "Aggregate results of testing 28 Czech and Slovak SaaS products as a new user between 14 and 17 October 2026: an AI agent read each website, tried to sign up for the free trial and tried about 10 core flows, and reviewer agents re-checked 341 of the 363 valid findings in a second pass. 381 findings were filed and 363 are still valid (not closed by us). Counts cover sign-up defects, pricing mismatches, tracking before consent, account enumeration, core-flow pass rates and severity. Product names are not published.",
    url: PAGE_URL,
    creator: {
      "@type": "Organization",
      name: "Wopee.io",
      url: "https://wopee.io/",
    },
    datePublished: PUBLISHED,
    dateModified: UPDATED,
    temporalCoverage: "2026-10-14/2026-10-17",
    spatialCoverage: "Czech Republic and Slovakia",
    isAccessibleForFree: true,
    keywords: [
      "SaaS",
      "sign-up defects",
      "software quality",
      "AI testing agent",
      "web app testing",
    ],
    variableMeasured: [
      "Products with an open sign-up defect",
      "Products with a price mismatch",
      "Products firing tags without consent",
      "Products revealing whether an e-mail has an account",
      "Core flows passed",
      "Findings by severity",
    ],
    distribution: [
      {
        "@type": "DataDownload",
        encodingFormat: "text/csv",
        contentUrl: `https://wopee.io${CSV_PATH}`,
      },
    ],
  },
];
const PATTERNS: {
  title: string;
  chartId?: string;
  products: number;
  approx?: boolean;
  short: string;
  seen: string;
  saw: string;
  blind: string;
}[] = [
  {
    title: "The front door: sign-up, registration, trial form",
    products: 24,
    short: "A defect in sign-up or the trial form",
    seen: "24 of 28 products · 17 at High or Medium",
    saw: "One trial form failed on every first submit and worked on the second. In another, the e-mailed sign-in link didn't work, so the only way in was “Forgot password”.",
    blind:
      "The last person to test sign-up is usually the person who built it, on their own logged-in machine.",
  },
  {
    title: "The price on the page is not the price you pay",
    chartId: "pricing-mismatch",
    products: 10,
    approx: true,
    short: "The price on the page is not the price you pay",
    seen: "About 10 of 28 products (a judgment call: between 9 and 11, depending on the borderline cases) · 19 of 28 with a pricing or number defect",
    saw: "Two different products advertised “save 20%” on yearly billing. On both, the real saving was 16.7%.",
    blind:
      "Pricing lives in three places: the marketing site, the billing provider and the app. Nobody compares them after a price change.",
  },
  {
    title: "The banner asks. The tags already fired.",
    chartId: "consent-tags",
    products: 10,
    short: "Tags fire without consent",
    seen: "10 of 28 products fired tags without consent · 18 privacy and consent findings in all, 13 of them High (pre-ticked newsletter boxes and e-mail addresses in URLs count here too)",
    saw: "Ad and analytics tags fired before the visitor answered the cookie banner, in some cases even after the visitor declined.",
    blind:
      "Marketing adds a tag through a tag manager. Nobody re-checks the network tab after the next campaign. (Observed network behaviour, not a legal opinion.)",
  },
  {
    title: "Your login screen answers strangers",
    chartId: "account-enumeration",
    products: 12,
    short: "Login tells a stranger who has an account",
    seen: "21 findings · 15 products · 12 of 28 reveal who has an account",
    saw: "Login, sign-up or reset screens that confirm whether an e-mail has an account. Weak passwords accepted. No e-mail verification. All 12 findings that reveal who has an account were rated Medium, none High.",
    blind:
      "Each screen was written to be helpful. Nobody looked at all three together from an attacker's point of view.",
  },
  {
    title: "Failures that stay silent or unclear",
    products: 14,
    short: "Silent or unclear errors",
    seen: "22 findings · 14 products",
    saw: "Generic error messages where the real cause was simple and known, endless spinners instead of a result or a message, and edits that weren't saved, with no warning.",
    blind:
      "Error paths get clicked least, so they get tested least. The page stays up, so an uptime check has nothing to catch.",
  },
  {
    title: "The trial that leaves you stuck",
    products: 13,
    short: "Onboarding dead ends in a fresh trial",
    seen: "21 findings · 13 products",
    saw: "New accounts that opened on empty lists with no next step, features locked with no word on how to unlock them, and trials that didn't include what the pricing page promised.",
    blind:
      "Teams test onboarding with their own account, which has data, a paid plan and history. Nobody sees a fresh, empty trial.",
  },
  {
    title: "Data that shows up wrong",
    products: 14,
    short: "Dates, statuses and contact data shown wrong",
    seen: "23 findings · 14 products",
    saw: "Date formats and time zones that changed from screen to screen, one status word meaning two things on two screens, and different contact details for the same company on the website and in the app.",
    blind:
      "Each screen formats its own data. Nobody compares the same record across screens, or the website with the app.",
  },
  {
    title: "Broken links, sometimes on the money button",
    products: 19,
    short: "A broken or wrong link",
    seen: "33 findings · 19 products · 3 with a call or trial button that opened a 404",
    saw: "Links to pages that no longer exist, across navigation, help and policy pages. In 3 products, it was the button that books a call or starts a trial.",
    blind:
      "The site and the app are deployed separately. URLs change on one side, and the other side never hears about it.",
  },
];

const FLOWS: { flow: string; done: string }[] = [
  {
    flow: "Sign up with a fresh e-mail",
    done: "You're inside the app on the first submit",
  },
  { flow: "Verify e-mail / magic link", done: "The link logs you in" },
  {
    flow: "Log in with a wrong password, then the right one",
    done: "The error stays visible, then you get in",
  },
  { flow: "Reset password", done: "The new password works" },
  {
    flow: "Pick a plan and pay (sandbox)",
    done: "The invoice matches the pricing page",
  },
  {
    flow: "First “aha” action in an empty account",
    done: "It works with zero data",
  },
  { flow: "Invite a teammate", done: "They can log in" },
  {
    flow: "Your core action (send, publish, export...)",
    done: "The result arrives",
  },
  { flow: "Upgrade or downgrade", done: "Plan and price change correctly" },
  { flow: "Cancel", done: "It actually cancels" },
];

const CMD =
  "my-2 block whitespace-pre-wrap rounded-md bg-gray-100 px-3 py-2 text-xs [overflow-wrap:anywhere] dark:bg-white/[0.06]";

const CHECKS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Sign up as a stranger after every release",
    body: (
      <>
        Incognito window, a new e-mail (
        <code className="[overflow-wrap:anywhere]">
          you+release42@yourdomain.com
        </code>
        ), no saved passwords. Submit once. Did it work the first time?
      </>
    ),
  },
  {
    title: "Do the pricing math",
    body: (
      <>
        For every “save X%”, compute{" "}
        <code className="whitespace-nowrap">1 − yearly ÷ (12 × monthly)</code>.
        Pay for 10 months and get 12: that saves 16.7%, not 20%. Then compare
        the pricing card, the comparison table, the checkout button and the
        invoice.
      </>
    ),
  },
  {
    title: "Open DevTools before you touch the cookie banner",
    body: "In the Network tab, filter by your ad and analytics domains. Load the page, click “Reject all” and reload. Anything that sets a cookie or fires an ad or analytics tag is a finding. Loading the tag manager or the consent tool itself is not.",
  },
  {
    title: "Ask your login screens who exists",
    body: "Try login, sign-up and reset with an e-mail that has no account, then with one that does. If any message differs, a stranger can tell them apart.",
  },
  {
    title: "Crawl your links",
    body: (
      <>
        <code className={CMD}>
          npx linkinator{" "}
          <span className="whitespace-nowrap">https://your-site.com</span>{" "}
          <span className="whitespace-nowrap">--recurse</span>
        </code>
        Then click every call-to-action at the end of your product tour by hand.
      </>
    ),
  },
  {
    title: "Run a quick accessibility pass on sign-up and pricing",
    body: (
      <code className={CMD}>
        npx lighthouse{" "}
        <span className="whitespace-nowrap">https://your-site.com/signup</span>{" "}
        <span className="whitespace-nowrap">--only-categories=accessibility</span>{" "}
        --view
      </code>
    ),
  },
  {
    title: "Mistype the password and look away for 10 seconds",
    body: "Is the error still there when you look back?",
  },
  {
    title: "Open the dashboard of a brand-new account",
    body: "Do the numbers make sense with zero data? Does any percentage divide by zero?",
  },
  {
    title: "Switch the language and read only the buttons",
    body: "Leftovers hide in buttons, e-mails and error messages, not in headlines.",
  },
];

const WRONG: { lead: string; detail: string }[] = [
  {
    lead: "Our first round was only 56% green",
    detail:
      "On the 18 products with a full first round, 101 of 180 passed. After we fixed our own test wording and test data, 123 of 180 (68%). 20 of the 22 extra passes came from fixing our own tests; 2 came after the vendor apparently fixed the bug.",
  },
  {
    lead: "15 of 381 findings were our mistake",
    detail:
      "We misread a setting, or couldn't reproduce it. We closed them ourselves. That's 4% noise, and it's why we re-checked the findings in a second pass.",
  },
  {
    lead: "Our pass/fail judge doubted 8 of 10 passes on one product",
    detail:
      "Every one was checked against the trace. The rule now: proof, or it isn't a pass.",
  },
  {
    lead: "Agent walls and sales-only sign-ups stopped us",
    detail:
      "7 sign-ups stayed blocked for an unattended agent: a CAPTCHA or another human check on some, no self-service sign-up on the others. Three app suites never ran.",
  },
  {
    lead: "We forgot a file",
    detail:
      "5 tests on one product couldn't run because our sample file was missing. Not their bug. Ours.",
  },
  {
    lead: "The cookie banner comes first",
    detail:
      "Banners blocked clicks until we made “accept cookies” the first step of every test. Obvious in hindsight.",
  },
];

const CARD =
  "rounded-2xl border border-solid border-gray-900/10 bg-white shadow-[0_24px_50px_rgba(76,29,149,0.14)] dark:border-white/10 dark:bg-white/[0.04] dark:shadow-none";
const MUTED = "text-gray-600 dark:text-gray-300";
const LABEL = "text-gray-500 dark:text-primary-wopee";
const PROSE = "max-w-[68ch]";
const H2 =
  "m-0 text-3xl font-bold leading-[1.1] tracking-tight text-gray-900 dark:text-white sm:text-[40px]";
const LINK = `inline-block py-2 ${TEXT_LINK}`;
// Key phrase: yellow text on dark, ink on a yellow marker on light (DESIGN.md).
const MARKER =
  "box-decoration-clone -ml-[0.1em] px-[0.1em] bg-[linear-gradient(transparent_58%,#FFCC00_58%,#FFCC00_92%,transparent_92%)] dark:ml-0 dark:bg-none dark:px-0 dark:text-primary-wopee";

function Section({
  id,
  title,
  intro,
  children,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mt-12 scroll-mt-24 border-0 border-t border-solid border-gray-200 pt-12 dark:border-white/[0.14] sm:mt-16 sm:pt-16"
    >
      <header className="mb-8">
        <h2 className={H2}>{title}</h2>
        {intro ? (
          <p className={`mt-4 ${PROSE} text-base leading-relaxed ${MUTED}`}>
            {intro}
          </p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

const TONE: Record<Tone, string> = {
  strong: "bg-gray-900 text-white dark:bg-primary-wopee dark:text-gray-900",
  mid: "bg-gray-500 text-white dark:bg-white/60 dark:text-gray-900",
  light: "bg-gray-300 text-gray-900 dark:bg-white/30 dark:text-white",
  empty: "border border-solid border-gray-400 bg-transparent dark:border-white/55",
  dashed:
    "border border-dashed border-gray-500 bg-transparent text-gray-700 dark:border-white/55 dark:text-gray-200",
};

function Swatch({ tone, round }: { tone: Tone; round?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`box-border inline-block h-2.5 w-2.5 shrink-0 ${
        round ? "rounded-full" : "rounded-sm"
      } ${TONE[tone]}`}
    />
  );
}

type LegendItem = { tone: Tone; label: string; tones?: Tone[] };

function Legend({
  items,
  round,
  row,
}: {
  items: LegendItem[];
  round?: boolean;
  row?: boolean;
}) {
  return (
    <ul
      className={`mb-0 mt-3 flex list-none gap-x-4 gap-y-1 pl-0 text-xs ${MUTED} ${
        row ? "flex-wrap" : "flex-col"
      }`}
    >
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2">
          {it.tones ? (
            <span
              aria-hidden="true"
              className={`inline-flex h-2.5 w-2.5 shrink-0 overflow-hidden ${
                round ? "rounded-full" : "rounded-sm"
              }`}
            >
              {it.tones.map((t) => (
                <span key={t} className={`block h-full w-1/2 ${TONE[t]}`} />
              ))}
            </span>
          ) : (
            <Swatch tone={it.tone} round={round} />
          )}
          {it.label}
        </li>
      ))}
    </ul>
  );
}

const legendOf = (segments: Seg[]): LegendItem[] =>
  segments.map((s, i) => ({
    tone: s.tone,
    label: s.label,
    tones: s.cumulative
      ? segments.slice(0, i + 1).map((x) => x.tone)
      : undefined,
  }));

// One dot per product tested; layers fill in order, the rest stay empty.
function DotGrid({
  layers,
  rest,
  restTone = "empty",
  legend = true,
  ariaLabel,
  className = "",
}: {
  layers: { count: number; tone: Tone; label: string; cumulative?: boolean }[];
  rest?: string;
  restTone?: Tone;
  legend?: boolean;
  ariaLabel?: string;
  className?: string;
}) {
  const tones: Tone[] = [];
  layers.forEach((l) => {
    for (let i = 0; i < l.count; i++) tones.push(l.tone);
  });
  while (tones.length < 28) tones.push(restTone);
  const filled = layers.reduce((n, l) => n + l.count, 0);
  const items = [
    ...legendOf(
      layers.map((l) => ({
        value: l.count,
        tone: l.tone,
        label: l.label,
        cumulative: l.cumulative,
      })),
    ),
    ...(rest ? [{ tone: restTone, label: rest }] : []),
  ];
  return (
    <div className={className}>
      <div
        role="img"
        aria-label={
          ariaLabel ?? `${filled} of 28 products: ${items.map((i) => i.label).join(", ")}`
        }
        className="grid grid-cols-[repeat(28,minmax(0,1fr))] gap-[3px]"
      >
        {tones.map((t, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`box-border block aspect-square rounded-full ${TONE[t]}`}
          />
        ))}
      </div>
      {legend ? <Legend round row items={items} /> : null}
    </div>
  );
}

function StackBar({
  total,
  segments,
  bracket,
  legend = true,
}: Viz & { legend?: boolean }) {
  const bracketWidth = bracket
    ? (segments.slice(0, bracket.upTo).reduce((n, s) => n + s.value, 0) /
        total) *
      100
    : 0;
  return (
    <div>
      {bracket ? (
        <div
          aria-hidden="true"
          className="mb-1 text-center text-xs text-gray-500 dark:text-gray-400"
          style={{ width: `${bracketWidth}%` }}
        >
          {bracket.label}
          <span className="mt-0.5 block h-1.5 border-0 border-x border-t border-solid border-gray-400 dark:border-white/40" />
        </div>
      ) : null}
      <div
        role="img"
        aria-label={segments.map((s) => s.label).join(", ")}
        className="grid h-6 w-full gap-[2px]"
        style={{
          gridTemplateColumns: segments
            .map((seg) => `minmax(4px, ${seg.value}fr)`)
            .join(" "),
        }}
      >
        {segments.map((seg) => {
          const wide = seg.value / total >= 0.12;
          const text = seg.text ?? (wide ? String(seg.value) : "");
          return (
            <span
              key={seg.label}
              title={seg.label}
              className={`box-border flex min-w-[4px] items-center justify-center overflow-hidden rounded-md text-xs font-semibold tabular-nums ${TONE[seg.tone]}`}
            >
              {text}
            </span>
          );
        })}
      </div>
      {legend ? <Legend items={legendOf(segments)} /> : null}
    </div>
  );
}

function PatternChart() {
  return (
    <figure className={`${CARD} mx-0 mt-0 mb-10 px-5 py-5 sm:px-6`}>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-bold">
          How many of the 28 products each pattern hit
          <span className="mt-1 block text-xs font-normal text-gray-500 dark:text-gray-400">
            Patterns 2 and 4 show the strict count; the wider count is in each
            pattern below.
          </span>
        </span>
        <span className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1.5">
            <Swatch tone="strong" round /> one product
          </span>
          <span className="flex items-center gap-1.5">
            <Swatch tone="empty" round /> not seen
          </span>
          <span className="flex items-center gap-1.5">
            <Swatch tone="dashed" round /> not testable
          </span>
        </span>
      </figcaption>
      <ol className="m-0 grid list-none gap-3 pl-0">
        {PATTERNS.map((p, i) => (
          <li
            key={p.title}
            id={p.chartId}
            className="grid scroll-mt-24 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 lg:grid-cols-[16rem_minmax(0,1fr)_6rem]"
          >
            <a
              href={`#pattern-${i + 1}`}
              className={`rounded-sm py-1 text-sm font-medium text-inherit no-underline hover:text-inherit hover:underline ${FOCUS}`}
            >
              <span className={`mr-2 font-extrabold tabular-nums ${LABEL}`}>
                #{i + 1}
              </span>
              {p.short}
            </a>
            <span className="whitespace-nowrap text-right text-sm font-bold tabular-nums lg:order-last">
              {p.approx ? "about " : ""}
              {p.products}/28
            </span>
            <div className="col-span-2 min-w-0 lg:col-span-1">
              <DotGrid
                legend={false}
                ariaLabel={
                  i === 0
                    ? `${p.products} of 28 products; the other 4 had no sign-up we could use or test`
                    : `${p.approx ? "About " : ""}${p.products} of 28 products`
                }
                layers={[
                  { count: p.products, tone: "strong", label: p.short },
                  ...(i === 0
                    ? [
                        {
                          count: 28 - p.products,
                          tone: "dashed" as Tone,
                          label: "no sign-up we could use or test",
                        },
                      ]
                    : []),
                ]}
              />
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const FOCUS_ON_INK =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-wopee";
const BUTTON_YELLOW = `font-[inherit] inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-solid border-primary-wopee bg-primary-wopee px-6 py-3 text-center text-base font-bold text-gray-900 no-underline transition ease-out hover:bg-[#ffd633] hover:text-gray-900 hover:no-underline motion-reduce:transition-none ${FOCUS_ON_INK}`;
const LINK_DARK = `rounded-sm font-semibold text-primary-wopee underline decoration-1 underline-offset-4 hover:text-primary-wopee ${FOCUS_ON_INK}`;

function RunBlock() {
  const placement = "closing";
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [reveal, setReveal] = useState<string | null>(null);
  const started = useRef(false);
  const submitting = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => {
      if (e.persisted) submitting.current = false;
    };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((en) => en.isIntersecting)) {
          push("saas_health_run_view", { placement });
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current) return;
    const raw = value.trim();
    const clean = raw ? normalizeUrl(raw) : null;
    if (raw && !clean) {
      setError("Enter your website address, e.g. https://yourapp.com");
      push("saas_health_run_error", { placement });
      inputRef.current?.focus();
      return;
    }
    setError("");
    submitting.current = true;
    push("cta_start_trial", { placement, has_url: String(Boolean(clean)) });
    window.setTimeout(() => window.location.assign(runHref(clean)), 150);
  };

  const quiet = "text-gray-300";
  return (
    <div ref={rootRef}>
      <h2 className="m-0 text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-[40px]">
        Run the agent on your own sign-up
      </h2>
      <p className={`mb-0 mt-4 max-w-2xl text-base leading-relaxed ${quiet}`}>
        Sign in with GitHub, GitLab or Google. No credit card. We read your
        name, e-mail and avatar, not your code.
      </p>
      <p className={`mb-0 mt-2 max-w-2xl text-base leading-relaxed ${quiet}`}>
        The agent opens your URL and tries your sign-up and core flows as a new
        visitor, then reports what broke.
      </p>
      <form
        action={SIGNUP_URL}
        method="get"
        noValidate
        onSubmit={submit}
        className="mt-6 flex max-w-2xl flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="run-url" className="sr-only">
          Your product's URL
        </label>
        <input
          ref={inputRef}
          id="run-url"
          name="url"
          type="url"
          inputMode="url"
          enterKeyHint="go"
          autoComplete="url"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="https://yourapp.com"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            if (error) setError("");
            if (!started.current) {
              started.current = true;
              push("saas_health_run_start", { placement });
            }
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "run-url-error" : undefined}
          className={`${INPUT_BASE} ${FOCUS_ON_INK} sm:flex-1`}
        />
        <input type="hidden" name="prompt" value={RUN_PROMPT} />
        <button
          type="submit"
          id="cta-saas-health-run-closing"
          className={`${BUTTON_YELLOW} w-full sm:w-auto`}
        >
          Run the check, free
        </button>
      </form>
      {error ? (
        <p
          id="run-url-error"
          role="alert"
          className="mb-0 mt-2 text-sm font-semibold text-red-300"
        >
          {error}
        </p>
      ) : null}
      <p className={`mb-0 mt-3 max-w-2xl text-sm leading-relaxed ${quiet}`}>
        It creates a real account in your app, with an e-mail address it makes
        up and can't open. So it stops where your form rejects that address or
        asks to confirm the e-mail. Use a staging URL if you don't want test
        accounts in production. Unlike the study, nobody re-checks this run, so
        read its findings critically.
      </p>
      <div className="mt-5 max-w-2xl">
        <p className="m-0 text-xs font-semibold uppercase tracking-widest text-gray-400">
          The agent gets this prompt:
        </p>
        <code className="mt-2 block whitespace-pre-wrap rounded-lg bg-black/30 px-3 py-2 font-mono text-xs leading-relaxed text-gray-200 [overflow-wrap:anywhere]">
          {RUN_PROMPT}
        </code>
      </div>

      <div id="send-your-url" className="mt-6 max-w-2xl scroll-mt-24">
        {reveal === null ? (
          <button
            type="button"
            onClick={() => {
              setReveal(value.trim());
              window.requestAnimationFrame(() =>
                document.getElementById("sah-url")?.focus(),
              );
              push("saas_health_cta", { cta: "send-url-reveal" });
            }}
            className={`cursor-pointer border-0 bg-transparent p-0 py-2 text-left font-[inherit] text-base ${LINK_DARK}`}
          >
            Rather have a person look first? Send me your URL instead
          </button>
        ) : (
          <>
            <p className="mt-0 mb-3 text-sm leading-relaxed text-gray-300">
              Send your URL below. I'll tell you which of the eight patterns I'd
              check first on your product.
            </p>
            <div className="max-w-md">
              <SendUrl initialUrl={reveal} />
            </div>
          </>
        )}
      </div>

      <p
        id="how-it-works"
        className="mb-0 mt-8 scroll-mt-24 border-0 border-t border-solid border-white/10 pt-6 text-sm leading-loose text-gray-300"
      >
        Rather hand it off?{" "}
        <Link
          to="/managed-testing/"
          onClick={() => track("managed-testing")}
          className={LINK_DARK}
        >
          Managed testing: how it works
        </Link>
        . Rather talk?{" "}
        <a
          href={LINKEDIN}
          onClick={() => track("linkedin-closing")}
          className={LINK_DARK}
        >
          Message me on LinkedIn
        </a>{" "}
        or{" "}
        <Link
          to="/book-demo/"
          id="cta-saas-health-closing"
          onClick={() => track("book-call")}
          className={LINK_DARK}
        >
          book 30 minutes
        </Link>
        .
      </p>
    </div>
  );
}

function SendUrl({ initialUrl }: { initialUrl: string }) {
  const utm = useUtm("closing");
  return (
    <UrlCheckForm
      dark
      initialUrl={initialUrl}
      secondaryNext
      utm={utm}
      fallbackHref="/book-demo/"
      fieldId="sah"
      ctaId="cta-saas-health"
      trackPrefix="saas_health"
      submitLabel="Send me your URL"
      successText="Thanks. I'll reply by e-mail with the patterns I'd check first on your product."
      successAction={(url) => {
        let host = url;
        try {
          host = new URL(url).host;
        } catch {
          /* keep the raw value */
        }
        return (
          <a
            href={runHref(url)}
            id="cta-saas-health-run-after-form"
            onClick={() =>
              push("cta_start_trial", {
                placement: "after-form",
                has_url: "true",
              })
            }
            className={LINK_DARK}
          >
            Don't want to wait? Run the agent on {host} now
          </a>
        );
      }}
      consent="We use your e-mail only to reply about your product and one follow-up. Nothing from the check is ever posted."
    />
  );
}

function Tldr() {
  const items = [
    "56% of valid findings are Low. The point is how many pile up where nobody owns the flow.",
    "10 of 28 fired ad or analytics tags without consent, and about 10 of 28 showed a price or saving that didn't match what you pay.",
    "About 55% of the 363 valid findings are visible before a user logs in. Most of it never crashes: an uptime check sees a green page.",
  ];
  return (
    <aside
      id="tldr"
      aria-label="Summary"
      className={`${CARD} mt-8 max-w-3xl px-6 py-5 text-left sm:px-8`}
    >
      <p className="m-0 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
        In short
      </p>
      <ul className="mb-0 mt-3 list-none space-y-3 pl-0 text-base leading-relaxed">
        {items.map((t) => (
          <li key={t} className="m-0 flex gap-3">
            <span
              aria-hidden="true"
              className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gray-900 dark:bg-primary-wopee"
            />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

const METHOD_BRIEF: { lead: string; text: string }[] = [
  {
    lead: "Not a random sample.",
    text: "We picked the 28 ourselves from public lists of Czech and Slovak SaaS companies, as possible customers. It is not a random sample. We sell testing, so read this with that in mind.",
  },
  {
    lead: "What the agent did.",
    text: "An AI agent did what a new customer does on each product between 14 and 17 October 2026: read the website, tried to sign up for the free trial, logged in where it got through and tried about 10 core flows. No CAPTCHA-solving service, no fake identities.",
  },
  {
    lead: "How it was checked.",
    text: "Findings were re-checked on 17 October in a second pass by separate reviewer agents in fresh sessions. One person started the pass and decided the borderline cases. 341 of the 363 valid findings carry a note from that re-check; the other 22 were checked only when filed.",
  },
];

const METHOD_FULL: { lead: string; text: React.ReactNode }[] = [
  {
    lead: "Scope.",
    text: "We tested 28 products between 14 and 17 October 2026: 27 marketing websites (one was blocked), 28 sign-up and app tours, and the full 10-flow app suite on 25 products, 5 of them on public surfaces only. Almost all are bilingual, which inflates the mixed-language numbers.",
  },
  {
    lead: "Access.",
    text: "Free or trial plans and public pages only, as any new user would. No paid tiers, real customer data, load tests or security probing beyond what a normal sign-up shows. We completed a sign-up on 20 of the 28. On the other 8, a CAPTCHA or another human check stopped us, there was no self-service sign-up, or we skipped it. On a few products a check against automated agents blocked the agent's headless browser, so it ran in a normal, visible browser, where the check passed on its own. On one product a person completed the sign-up by hand. We used no CAPTCHA-solving service, and only free trials, public pages and our own e-mail addresses. We signed up under our own name and company, no fake identities.",
  },
  {
    lead: "Counting.",
    text: "Of 381 findings filed, 15 were closed as our mistake and 3 as apparently fixed by the vendor, which leaves 363 valid. The 24 of 28 is broad. It includes copy and language slips on sign-up screens and problems in the first steps after sign-up. The 24 include all 20 products where we completed a sign-up, plus 4 where the defect was on the sign-up form itself, before a CAPTCHA or another check stopped us. Counting only High and Medium it is 17 of 28.",
  },
  {
    lead: "Severity.",
    text: "Severity and validity are ours. “Valid” means we did not close it: 341 of the 363 carry a note from our 17 October re-check, and the other 22 were checked only when filed. High means it blocks or misleads a user in a key flow, or exposes data or tracking. Low means cosmetic or copy. 56% of valid findings are Low.",
  },
  {
    lead: "Categories.",
    text: "Categories are ours: each finding has one primary category, assigned from its title by keyword rules plus 68 manual decisions, so counts per category could move by a few. Consent findings describe network behaviour only and aren't a legal opinion.",
  },
  {
    lead: "Timing.",
    text: "A median of 1 hour 41 minutes from starting on a product to its first filed findings (13 products timed, wall-clock, agents in parallel, one person supervising).",
  },
  {
    lead: "Outreach.",
    text: "Each company got a private message from us, most with a short video showing two of its findings and offering the full list. It was also a sales pitch for our testing service. By 1 December, 13 of 28 had replied in writing, most to decline the offer or say not now. One said most of its findings were wrong and, when asked, did not say which. None of the counts on this page depend on a vendor's confirmation.",
  },
  {
    lead: "Anonymity.",
    text: "We don't publish product names, screenshots of tested apps, quoted error texts, exact amounts or details that would identify a product. If you think you recognise yours, you probably recognise a pattern other products share too. Please don't guess at names in comments. We won't confirm or deny any.",
  },
  {
    lead: "Data.",
    text: "All counts come from one export taken on 19 October 2026, and we have not re-run the study since.",
  },
];


const TOC: { href: string; label: string }[] = [
  { href: "#numbers", label: "Numbers" },
  { href: "#method-in-brief", label: "Method" },
  { href: "#patterns", label: "Patterns" },
  { href: "#what-we-got-wrong", label: "Our mistakes" },
  { href: "#checklist", label: "Checklist" },
  { href: "#method", label: "How we counted" },
];

// On this page the navbar's "Start for free" scrolls to the run block and
// focuses its input instead of leaving for cmd.
function useNavbarRunCta() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const a = (e.target as Element | null)?.closest?.(
        '.navbar a[href^="https://cmd.wopee.io/signup"]',
      );
      if (!a) return;
      e.preventDefault();
      e.stopPropagation();
      track("navbar");
      (
        document.querySelector(".navbar-sidebar__close") as HTMLElement | null
      )?.click();
      window.setTimeout(() => {
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        document
          .getElementById("run")
          ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
        (document.getElementById("run-url") as HTMLInputElement | null)?.focus({
          preventScroll: true,
        });
      }, 60);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
}

export default function SaasAppHealthPage() {
  useNavbarRunCta();
  return (
    <Layout
      title="An AI agent tried to sign up for 28 SaaS products"
      description="An AI agent tried to sign up for 28 Czech and Slovak SaaS products as a new user. 24 had a defect in sign-up. Numbers, eight patterns, our mistakes, checklist."
    >
      <SocialCard permalink="/saas-app-health/" />
      <Head>
        {JSON_LD.map((d) => (
          <script key={d["@type"]} type="application/ld+json">
            {JSON.stringify(d)}
          </script>
        ))}
      </Head>
      <main className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
        <header className="max-w-3xl text-left">
          <p className="m-0 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
            Research · October 2026
          </p>
          <h1 className="mb-0 mt-4 text-[40px] font-bold leading-[1.05] tracking-tight text-gray-900 dark:text-white lg:text-[56px]">
            We tried to sign up for 28 SaaS products as strangers.{" "}
            <span className={MARKER}>
              24 had a defect in{" "}
              <span className="whitespace-nowrap">sign-up.</span>
            </span>
          </h1>
          <p
            className={`mb-0 mt-6 text-lg font-normal leading-relaxed sm:text-xl ${MUTED}`}
          >
            An AI agent, 28 Czech and Slovak SaaS products, 14 to 17 October
            2026. The 24 counts anything wrong in sign-up, registration or the
            trial form when we checked; in 17 it was rated High or Medium. We
            got through sign-up on 20 of the 28.
          </p>
          <p className="mb-0 mt-4 text-sm text-gray-500 dark:text-gray-400">
            By{" "}
            <Link to="/marcel/" className={TEXT_LINK}>
              Marcel Veselka
            </Link>
            , founder of Wopee.io · data from 14 to 17 October 2026
            <span className="hidden sm:inline"> · </span>
            <span className="block sm:inline">
              updated <time dateTime={UPDATED}>3 December 2026</time>
            </span>
          </p>
          <DotGrid
            className="mt-6 max-w-[34rem]"
            layers={[
              { count: 17, tone: "strong", label: "17 at High or Medium" },
              {
                count: 7,
                tone: "mid",
                label: "24 with an open defect",
                cumulative: true,
              },
            ]}
            rest="4 with no sign-up we could use or test"
            restTone="dashed"
          />
          <Tldr />
          <nav
            aria-label="Contents"
            className="mt-6 flex flex-wrap gap-x-5 gap-y-0 text-sm"
          >
            {TOC.map((t) => (
              <a key={t.href} href={t.href} className={LINK}>
                {t.label}
              </a>
            ))}
            <a
              href={CSV_PATH}
              download
              onClick={() => push("saas_health_csv_download")}
              className={LINK}
            >
              Data (CSV)
            </a>
          </nav>
        </header>

        <Section id="numbers" title="The numbers">
          <p className={`mb-8 ${PROSE} text-base leading-relaxed ${MUTED}`}>
            All counts come from one export taken on 19 October 2026. How we
            counted is further down.
          </p>
          <ul className="grid list-none gap-4 pl-0 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_NUMBERS.map((n) => (
              <li
                key={n.id}
                id={n.id}
                className={`${CARD} flex scroll-mt-24 flex-col px-5 py-5`}
              >
                <a
                  href={`#${n.id}`}
                  title="Link to this number"
                  className={`block rounded-sm text-gray-900 hover:text-gray-900 hover:no-underline dark:text-white dark:hover:text-white ${FOCUS}`}
                >
                  <span className="text-4xl font-extrabold tabular-nums">
                    {n.value}
                  </span>
                  {n.of ? (
                    <>
                      {" "}
                      <span className="text-lg font-semibold text-gray-500 dark:text-gray-400">
                        {n.of}
                      </span>
                    </>
                  ) : null}
                </a>
                <span className={`mt-2 block text-sm leading-relaxed ${MUTED}`}>
                  {n.label}
                </span>
                <div className="mt-auto pt-5">
                  <StackBar {...n.viz} />
                </div>
              </li>
            ))}
          </ul>
          <dl className="mb-0 mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5">
            {FACTS.map((f) => (
              <div key={f.id} id={f.id} className="scroll-mt-24">
                <dt className="text-lg font-bold tabular-nums">
                  <a
                    href={`#${f.id}`}
                    className={`rounded-sm text-inherit hover:text-inherit hover:underline ${FOCUS}`}
                  >
                    {f.figure}
                  </a>
                </dt>
                <dd className={`mb-0 mt-0.5 text-sm leading-snug ${MUTED}`}>
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
          <figure
            id="severity"
            className={`${CARD} mb-0 mt-8 scroll-mt-24 px-5 py-5 sm:px-6`}
          >
            <figcaption className="mb-3 font-bold">
              The 363 valid findings by severity
            </figcaption>
            <StackBar
              total={SEVERITY.reduce((n, s) => n + s.value, 0)}
              segments={SEVERITY}
            />
          </figure>
        </Section>

        <Section id="method-in-brief" title="How this was done">
          <ul
            className={`m-0 list-none space-y-4 pl-0 text-base leading-relaxed ${MUTED} lg:grid lg:grid-cols-3 lg:gap-x-10 lg:space-y-0`}
          >
            {METHOD_BRIEF.map((m) => (
              <li key={m.lead}>
                <strong className="text-gray-900 dark:text-white">
                  {m.lead}
                </strong>{" "}
                {m.text}
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-2">
            <a href="#method" className={LINK}>
              Full method and caveats
            </a>
          </p>
        </Section>

        <Section
          id="patterns"
          title="Eight patterns that kept coming back"
          intro="Recurring patterns across products, without names, screens or quoted error texts."
        >
          <PatternChart />
          <ol className="m-0 list-none p-0">
            {PATTERNS.map((p, i) => (
              <li
                key={p.title}
                id={`pattern-${i + 1}`}
                className="scroll-mt-24 border-0 border-t border-solid border-gray-200 py-6 dark:border-white/10 md:grid md:grid-cols-[3rem_minmax(0,1fr)]"
              >
                <span
                  className={`block text-sm font-extrabold tabular-nums md:pt-1.5 ${LABEL}`}
                >
                  #{i + 1}
                </span>
                <div>
                  <h3 className="m-0 text-xl font-bold leading-snug text-gray-900 dark:text-white">
                    {p.title}
                  </h3>
                  <p className="mb-0 mt-1 max-w-[68ch] text-sm font-medium text-gray-500 dark:text-gray-400">
                    {p.seen}
                  </p>
                  <div className="lg:grid lg:grid-cols-2 lg:gap-x-10">
                    <p
                      className={`mb-0 mt-3 max-w-[68ch] text-base leading-relaxed ${MUTED}`}
                    >
                      {p.saw}
                    </p>
                    <p className="mb-0 mt-3 max-w-[68ch] text-base leading-relaxed">
                      <span className="font-semibold text-gray-900 dark:text-white">
                        The blind spot:{" "}
                      </span>
                      {p.blind}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <p className={`mb-0 mt-6 ${PROSE} ${MUTED}`}>
            And the small stuff that adds up: 25 of 28 had a language leftover
            or a typo. None of these will lose you a customer on its own.
            Together they tell a prospect how carefully the rest was built.
          </p>
        </Section>

        <Section
          id="what-we-got-wrong"
          title="Our own mistakes, with the numbers"
          intro="Here's what went wrong during these 28 runs, and one on our own product."
        >
          <figure className="mx-0 mt-0 mb-8 max-w-3xl">
            <blockquote className="m-0 border-0 border-l-2 border-solid border-gray-300 p-0 pl-4 dark:border-white/30">
              <p className="m-0 text-base leading-relaxed">
                I run a small SaaS too, and I've spent 20+ years in testing. Our
                own sign-up chart has read zero for months while people signed
                up every week. The sign-up worked. The tracking event was only
                sent from a page that no sign-up path reached. We merged a fix
                on 18 November; it is not switched on yet. I know the “we'll
                test it properly after this release” feeling from the inside: we
                shipped 262 releases across our repositories in the six weeks to
                early October.
              </p>
              <p className="mb-0 mt-3 text-lg font-bold">
                Not careless teams. Unowned flows.
              </p>
            </blockquote>
            <figcaption className="mt-3 flex items-center gap-3 pl-4 text-sm text-gray-500 dark:text-gray-400">
              <img
                src={require("@site/static/img/team/marcel.jpg").default}
                alt="Marcel Veselka"
                width={40}
                height={40}
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
              Marcel Veselka, founder of Wopee.io
            </figcaption>
          </figure>
          <ul
            className="m-0 list-none pl-0 text-base leading-relaxed lg:columns-2 lg:gap-x-12 [&>li]:mb-5 [&>li]:break-inside-avoid"
          >
            {WRONG.map((w) => (
              <li key={w.lead}>
                <strong className="text-gray-900 dark:text-white">
                  {w.lead}.
                </strong>{" "}
                <span className={MUTED}>{w.detail}</span>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-6">
            <a
              href="#run"
              onClick={() => track("mistakes-run-link")}
              className={LINK}
            >
              The same kind of agent, with the same weaknesses, is free to run
              on your own sign-up.
            </a>
          </p>
        </Section>

        <Section
          id="checklist"
          title="What you can do this week"
          intro="Each item takes under an hour. Start with the first three: write down your flows once, then sign up as a stranger and do the pricing math before every release. Those two check for patterns 1 and 2, the front door and the price."
        >
          <ol className="m-0 list-decimal pl-8 text-base leading-relaxed marker:font-bold marker:text-gray-500 dark:marker:text-primary-wopee lg:columns-2 lg:gap-x-12 [&>li]:mb-6 [&>li]:break-inside-avoid">
            <li className={`${PROSE} pl-2`}>
              <strong className="text-gray-900 dark:text-white">
                Write down your 10 critical flows
              </strong>
              <span className={`mt-1 block ${MUTED}`}>
                The ones that would hurt if they broke silently.
              </span>
              <details className="mt-3">
                <summary className={`cursor-pointer py-2 ${TEXT_LINK}`}>
                  Starter list of 10 critical flows
                </summary>
                <div className={`${CARD} mt-2 overflow-x-auto`}>
                  <table className="m-0 table w-full border-collapse text-left text-sm">
                    <thead>
                      <tr>
                        <th className="w-10 border-0 bg-transparent px-4 py-3 font-semibold">
                          #
                        </th>
                        <th className="border-0 bg-transparent px-4 py-3 font-semibold">
                          Flow
                        </th>
                        <th className="hidden border-0 bg-transparent px-4 py-3 font-semibold sm:table-cell">
                          Done when
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {FLOWS.map((f, i) => (
                        <tr
                          key={f.flow}
                          className="border-0 border-t border-solid border-gray-200 bg-transparent dark:border-white/10"
                        >
                          <td
                            className={`border-0 px-4 py-3 font-bold tabular-nums ${LABEL}`}
                          >
                            {i + 1}
                          </td>
                          <td className="border-0 px-4 py-3 font-medium">
                            {f.flow}
                            <span
                              className={`mt-1 block text-sm font-normal sm:hidden ${MUTED}`}
                            >
                              Done when: {f.done}
                            </span>
                          </td>
                          <td
                            className={`hidden border-0 px-4 py-3 sm:table-cell ${MUTED}`}
                          >
                            {f.done}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </li>
            {CHECKS.map((c) => (
              <li key={c.title} className={`${PROSE} min-w-0 pl-2`}>
                <strong className="text-gray-900 dark:text-white">
                  {c.title}
                </strong>
                <span className={`mt-1 block ${MUTED}`}>{c.body}</span>
              </li>
            ))}
          </ol>
          <p className={`mb-0 mt-8 ${PROSE} text-base leading-relaxed ${MUTED}`}>
            Or{" "}
            <a
              href="#run"
              id="cta-saas-health-run-checklist-link"
              onClick={() => track("checklist-run-link")}
              className={TEXT_LINK}
            >
              let the agent sign up as a stranger for you
            </a>
            : it walks your sign-up and core flows like a new visitor. The
            pricing math, the consent check and the link crawl are still yours.
          </p>
        </Section>

        <Section id="method" title="How we counted">
          <ul
            className={`m-0 list-none pl-0 text-base leading-relaxed ${MUTED} lg:columns-2 lg:gap-x-12 [&>li]:mb-3 [&>li]:break-inside-avoid`}
          >
            {METHOD_FULL.map((m) => (
              <li key={m.lead}>
                <strong className="text-gray-900 dark:text-white">
                  {m.lead}
                </strong>{" "}
                {m.text}
              </li>
            ))}
          </ul>
          <div
            id="data"
            className={`${CARD} mt-8 max-w-3xl scroll-mt-24 px-5 py-5 text-sm leading-relaxed`}
          >
            <p className="m-0 font-bold">Data and citation</p>
            <p className={`mb-0 mt-2 ${MUTED}`}>
              <a
                href={CSV_PATH}
                download
                onClick={() => push("saas_health_csv_download")}
                className="font-semibold underline"
              >
                Download the summary numbers (CSV)
              </a>{" "}
              (the figures on this page plus a few supporting counts, one row each, with a stable id;
              the headline numbers link by that id, such as{" "}
              <a href="#signup-defects" className="underline">
                #signup-defects
              </a>
              ). There is no per-finding file, and products are not named.
            </p>
            <p className={`mb-0 mt-3 ${MUTED}`}>How to cite:</p>
            <p className="mb-0 mt-1 break-words font-mono text-xs">{CITE}</p>
          </div>
        </Section>

        <section
          id="closing"
          className="mt-12 scroll-mt-24 rounded-2xl border border-solid border-white/10 bg-gray-900 sm:mt-16 px-6 py-12 text-white dark:bg-[#181F2E] sm:px-10"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 560px 320px at 88% 0%, rgba(112,48,160,.38) 0%, rgba(112,48,160,.12) 55%, transparent 100%)",
          }}
        >
          <div id="run" className="scroll-mt-24">
            <RunBlock />
          </div>
        </section>
      </main>
    </Layout>
  );
}
