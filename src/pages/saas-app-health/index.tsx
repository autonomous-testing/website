import React, { useEffect, useRef, useState } from "react";

import { Link } from "../../components/ui/typedDocusaurus";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import UrlCheckForm, {
  BUTTON_PRIMARY,
  FOCUS,
  INPUT,
  TEXT_LINK,
  normalizeUrl,
} from "@site/src/components/hub-spot/UrlCheckForm";
import SocialCard, { cardFor } from "@site/src/components/seo/SocialCard";

const CAMPAIGN = "saas-app-health-2026";
const LINKEDIN = "https://www.linkedin.com/in/marcelveselka/";

const SIGNUP_URL = "https://cmd.wopee.io/signup";
const RUN_PROMPT =
  "Act as a new visitor. Find the sign-up or free trial, register, log in and try the core flows. Report anything that fails, misleads or needs a second try.";

const runHref = (url: string | null) =>
  url
    ? `${SIGNUP_URL}?url=${encodeURIComponent(url)}&prompt=${encodeURIComponent(RUN_PROMPT)}`
    : SIGNUP_URL;

const push = (event: string, params: Record<string, string> = {}) => {
  const w = window as typeof window & { dataLayer?: object[] };
  w.dataLayer?.push({ event, page_path: window.location.pathname, ...params });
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

type Tone = "strong" | "mid" | "light" | "neutral" | "empty";

type Viz =
  | {
      kind: "dots";
      layers: { count: number; tone: Tone; label: string }[];
      rest?: string;
    }
  | {
      kind: "bar";
      total: number;
      segments: { value: number; tone: Tone; label: string }[];
    };

const KEY_NUMBERS: { id: string; value: string; label: string; viz: Viz }[] = [
  {
    id: "signup-defects",
    value: "24 of 28",
    label:
      "had at least one open finding in sign-up, registration or the trial form, from a failed first submit down to a copy slip. 17 of them at High or Medium.",
    viz: {
      kind: "dots",
      layers: [
        { count: 17, tone: "strong", label: "17 at High or Medium" },
        { count: 7, tone: "mid", label: "24 with an open defect" },
      ],
      rest: "4 with no sign-up we could use or test",
    },
  },
  {
    id: "pricing-mismatch",
    value: "About 10 of 28",
    label:
      "showed a price or a saving on the page that didn't match what you're charged or get. A judgment call: between 9 and 11, depending on the borderline cases.",
    viz: {
      kind: "dots",
      layers: [
        {
          count: 10,
          tone: "strong",
          label: "10 with a price that didn't match",
        },
        { count: 9, tone: "mid", label: "19 with a pricing or number defect" },
      ],
    },
  },
  {
    id: "consent-tags",
    value: "10 of 28",
    label:
      "fired ad or analytics tags without consent: before the cookie banner was answered, or after “Reject all”.",
    viz: {
      kind: "dots",
      layers: [{ count: 10, tone: "strong", label: "10 of 28 products" }],
    },
  },
  {
    id: "account-enumeration",
    value: "12 of 28",
    label:
      "told a stranger, on login, sign-up or password reset, whether an e-mail address has an account.",
    viz: {
      kind: "dots",
      layers: [{ count: 12, tone: "strong", label: "12 of 28 products" }],
    },
  },
  {
    id: "before-login-findings",
    value: "About 55%",
    label: "of valid findings are visible before the user even logs in.",
    viz: {
      kind: "bar",
      total: 363,
      segments: [
        { value: 110, tone: "strong", label: "110 on the public website" },
        { value: 90, tone: "mid", label: "90 on sign-up, login and reset" },
        { value: 163, tone: "neutral", label: "The rest, inside the app" },
      ],
    },
  },
  {
    id: "core-flows-not-green",
    value: "67 of 250",
    label:
      "core app flows were not green (10 flows on each of 25 products). 60 of them failed on a real defect in the app.",
    viz: {
      kind: "bar",
      total: 250,
      segments: [
        { value: 183, tone: "neutral", label: "183 passed (73%)" },
        { value: 60, tone: "strong", label: "60 failed on a real defect" },
        { value: 1, tone: "mid", label: "1 our own wrong expectation" },
        { value: 6, tone: "empty", label: "6 couldn't run" },
      ],
    },
  },
];

const SEVERITY: { value: number; tone: Tone; label: string }[] = [
  { value: 37, tone: "strong", label: "37 High (10%)" },
  { value: 124, tone: "mid", label: "124 Medium (34%)" },
  { value: 202, tone: "light", label: "202 Low (56%)" },
];

const FACTS: { id: string; text: string }[] = [
  { id: "products-tested", text: "28 products tested" },
  { id: "findings-filed", text: "381 findings filed" },
  { id: "valid-findings", text: "363 of 381 still valid after our re-check (95%)" },
  { id: "median-findings", text: "Median 12 valid findings per product" },
  { id: "products-with-high", text: "25 of 28 with at least one High still open on 19 October" },
];

const PUBLISHED = "2026-10-19";
const UPDATED = "2026-12-03";
const PAGE_URL = "https://wopee.io/saas-app-health/";
const CSV_PATH = "/saas-app-health/saas-app-health-2026.csv";
const CITE =
  "Wopee.io, “We signed up for 28 SaaS products as strangers”, SaaS app health research, October 2026, n = 28, https://wopee.io/saas-app-health/";

const JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "We signed up for 28 SaaS products as strangers. 24 had a defect in sign-up.",
    description:
      "An AI testing agent signed up for 28 Czech and Slovak SaaS products and tried the ~10 flows that matter. 363 of 381 findings held up after a second pass by reviewer agents.",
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
      logo: { "@type": "ImageObject", url: "https://wopee.io/img/icon-512.png" },
    },
    mainEntityOfPage: PAGE_URL,
    image: `https://wopee.io${cardFor("/saas-app-health/")?.image ?? ""}`,
  },
  {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "Wopee.io SaaS app health, October 2026",
    description:
      "Aggregate results of testing 28 Czech and Slovak SaaS products as a new user between 14 and 17 October 2026: an AI agent read each website, signed up for the free trial and tried about 10 core flows, and reviewer agents re-checked the findings in a second pass. 381 findings were filed and 363 held up. Counts cover sign-up defects, pricing mismatches, tracking before consent, account enumeration, core-flow pass rates and severity. Product names are not published.",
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
  products: number;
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
    products: 10,
    short: "The price on the page is not the price you pay",
    seen: "About 10 of 28 products · 19 of 28 with a pricing or number defect",
    saw: "Two different products advertised “save 20%” on yearly billing. On both, the real saving was 16.7%.",
    blind:
      "Pricing lives in three places: the marketing site, the billing provider and the app. Nobody compares them after a price change.",
  },
  {
    title: "The banner asks. The tags already fired.",
    products: 10,
    short: "Tags fire without consent",
    seen: "10 of 28 products fired tags without consent · 18 privacy and consent findings in all, 13 of them High",
    saw: "Ad and analytics tags fired before the visitor answered the cookie banner, in some cases even after “Reject all”.",
    blind:
      "Marketing adds a tag through a tag manager. Nobody re-checks the network tab after the next campaign. (Observed network behaviour, not a legal opinion.)",
  },
  {
    title: "Your login screen answers strangers",
    products: 12,
    short: "Login tells a stranger who has an account",
    seen: "21 findings · 15 products · 12 of 28 reveal who has an account",
    saw: "Login, sign-up or reset screens that confirm whether an e-mail has an account. Weak passwords accepted. No e-mail verification. Mostly rated Medium, not High.",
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

const CMD = "my-1 block overflow-x-auto whitespace-pre px-3 py-2 text-xs";

const CHECKS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Sign up as a stranger after every release",
    body: (
      <>
        Incognito window, a new e-mail (
        <code className="break-all">you+release42@yourdomain.com</code>), no
        saved passwords. Submit once. Did it work the first time?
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
    body: "In the Network tab, filter by your ad and analytics domains. Load the page, click “Reject all” and reload. Anything that fires is a finding.",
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
          npx linkinator https://your-site.com --recurse
        </code>
        Then click every call-to-action at the end of your product tour by hand.
      </>
    ),
  },
  {
    title: "Run a quick accessibility pass on sign-up and pricing",
    body: (
      <code className={CMD}>
        npx lighthouse https://your-site.com/signup
        --only-categories=accessibility --view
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
      "We misread a setting, or couldn't reproduce it. We closed them ourselves. That's 4% noise, and it's why a person reviews findings before you see them.",
  },
  {
    lead: "Our pass/fail judge doubted 8 of 10 passes on one product",
    detail:
      "Every one was checked against the trace. The rule now: proof, or it isn't a pass.",
  },
  {
    lead: "Bot walls won some rounds",
    detail:
      "7 sign-ups stayed blocked for an unattended agent, and three app suites never ran.",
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
  "rounded-2xl border border-solid border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/[0.04]";
const ACCENT = "text-secondary-wopee dark:text-primary-wopee";
const MUTED = "text-gray-600 dark:text-gray-300";

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mt-12 scroll-mt-24 border-0 border-t border-solid border-gray-200 pt-12 dark:border-white/[0.14] sm:mt-14 sm:pt-14"
    >
      <header className="mb-8">
        {eyebrow ? (
          <span
            className={`text-xs font-semibold uppercase tracking-widest ${ACCENT}`}
          >
            {eyebrow}
          </span>
        ) : null}
        <h2 className="mt-2 text-2xl font-bold sm:text-3xl">{title}</h2>
        {intro ? (
          <p className={`mt-4 max-w-3xl text-base leading-relaxed ${MUTED}`}>
            {intro}
          </p>
        ) : null}
      </header>
      {children}
    </section>
  );
}

function LeadCard({ lead, detail }: { lead: string; detail: string }) {
  return (
    <li className={`${CARD} flex gap-3 px-5 py-4`}>
      <span
        aria-hidden="true"
        className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-secondary-wopee dark:bg-primary-wopee"
      />
      <span>
        <span className="block font-semibold">{lead}</span>
        <span className={`mt-1 block text-sm leading-relaxed ${MUTED}`}>
          {detail}
        </span>
      </span>
    </li>
  );
}

const TONE: Record<Tone, string> = {
  strong: "bg-secondary-wopee dark:bg-primary-wopee",
  mid: "bg-secondary-wopee/45 dark:bg-primary-wopee/50",
  light: "bg-secondary-wopee/20 dark:bg-primary-wopee/25",
  neutral: "bg-gray-300 dark:bg-white/25",
  empty:
    "border border-solid border-gray-300 bg-transparent dark:border-white/40",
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

function Legend({
  items,
  round,
}: {
  items: { tone: Tone; label: string; tones?: Tone[] }[];
  round?: boolean;
}) {
  return (
    <ul
      className={`m-0 mt-3 flex list-none flex-col gap-1 pl-0 text-xs ${MUTED}`}
    >
      {items.map((it) => (
        <li key={it.label} className="flex items-center gap-2">
          {it.tones ? (
            <span
              aria-hidden="true"
              className="inline-flex h-2.5 w-2.5 shrink-0 overflow-hidden rounded-full"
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

// One dot per product tested; layers fill in order, the rest stay empty.
function DotGrid({
  layers,
  rest,
  columns = 14,
  legend = true,
}: {
  layers: { count: number; tone: Tone; label: string }[];
  rest?: string;
  columns?: 14 | 28;
  legend?: boolean;
}) {
  const tones: Tone[] = [];
  layers.forEach((l) => {
    for (let i = 0; i < l.count; i++) tones.push(l.tone);
  });
  while (tones.length < 28) tones.push("empty");
  const filled = layers.reduce((n, l) => n + l.count, 0);
  return (
    <div>
      <div
        role="img"
        aria-label={`${filled} of 28 products`}
        className={`grid ${
          columns === 14
            ? "max-w-[15rem] grid-cols-[repeat(14,minmax(0,1fr))] gap-1"
            : "grid-cols-[repeat(28,minmax(0,1fr))] gap-[3px]"
        }`}
      >
        {tones.map((t, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`box-border block aspect-square rounded-full ${TONE[t]}`}
          />
        ))}
      </div>
      {legend && (layers.length > 1 || rest) ? (
        <Legend
          round
          items={[
            // Layer labels are cumulative: a later layer's label counts
            // every dot up to it, so its swatch shows all tones so far.
            ...layers.map((l, i) => ({
              tone: l.tone,
              label: l.label,
              tones:
                i > 0 ? layers.slice(0, i + 1).map((x) => x.tone) : undefined,
            })),
            ...(rest ? [{ tone: "empty" as Tone, label: rest }] : []),
          ]}
        />
      ) : null}
    </div>
  );
}

function StackBar({
  segments,
}: {
  segments: { value: number; tone: Tone; label: string }[];
}) {
  return (
    <div>
      <div
        role="img"
        aria-label={segments.map((s) => s.label).join(", ")}
        className="grid h-3.5 w-full gap-[2px]"
        style={{
          gridTemplateColumns: segments
            .map((seg) => `minmax(0, ${seg.value}fr)`)
            .join(" "),
        }}
      >
        {segments.map((seg) => (
          <span
            key={seg.label}
            title={seg.label}
            className={`box-border block rounded-[3px] ${TONE[seg.tone]}`}
          />
        ))}
      </div>
      <Legend items={segments} />
    </div>
  );
}

function NumberViz({ viz }: { viz: Viz }) {
  return viz.kind === "dots" ? (
    <DotGrid layers={viz.layers} rest={viz.rest} />
  ) : (
    <StackBar segments={viz.segments} />
  );
}

function PatternChart() {
  return (
    <figure className={`${CARD} m-0 mb-6 px-5 py-5 sm:px-6`}>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-bold">
          How many of the 28 products each pattern hit
          <span className="mt-1 block text-xs font-normal text-gray-500 dark:text-gray-400">
            Patterns 2 and 4 show the strict count; the wider count is in each
            card.
          </span>
        </span>
        <span className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1.5">
            <Swatch tone="strong" round /> one product
          </span>
          <span className="flex items-center gap-1.5">
            <Swatch tone="empty" round /> not seen
          </span>
        </span>
      </figcaption>
      <ol className="m-0 grid list-none gap-3 pl-0">
        {PATTERNS.map((p, i) => (
          <li
            key={p.title}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 lg:grid-cols-[16rem_minmax(0,1fr)_3rem]"
          >
            <a
              href={`#pattern-${i + 1}`}
              className="text-sm font-medium text-inherit no-underline hover:text-inherit hover:underline"
            >
              <span className={`mr-2 font-extrabold tabular-nums ${ACCENT}`}>
                #{i + 1}
              </span>
              {p.short}
            </a>
            <span className="text-right text-sm font-bold tabular-nums lg:order-last">
              {p.products}/28
            </span>
            <div className="col-span-2 min-w-0 lg:col-span-1">
              <DotGrid
                columns={28}
                legend={false}
                layers={[{ count: p.products, tone: "strong", label: p.short }]}
              />
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}

const BUTTON_YELLOW = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-solid border-primary-wopee bg-primary-wopee px-6 py-3 text-center text-base font-bold text-[#1a1124] no-underline transition ease-out hover:bg-[#ffd633] hover:text-[#1a1124] hover:no-underline motion-reduce:transition-none ${FOCUS}`;

function RunBlock({
  placement,
  anchor,
  as: Heading,
  heading,
  body,
  dark,
}: {
  placement: string;
  anchor?: string;
  as: "h2" | "h3";
  heading: string;
  body?: string;
  dark?: boolean;
}) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const started = useRef(false);
  const submitting = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = `run-url-${placement}`;
  const quiet = dark ? "text-white/80" : MUTED;

  useEffect(() => {
    if (error) inputRef.current?.focus();
  }, [error]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current) return;
    const raw = value.trim();
    const clean = raw ? normalizeUrl(raw) : null;
    if (raw && !clean) {
      setError("Enter your website address, e.g. https://yourapp.com");
      return;
    }
    setError("");
    submitting.current = true;
    push("cta_start_trial", { placement, has_url: String(Boolean(clean)) });
    window.setTimeout(() => window.location.assign(runHref(clean)), 150);
  };

  return (
    <div id={anchor} className="scroll-mt-24">
      <Heading className="m-0 text-xl font-bold sm:text-2xl">{heading}</Heading>
      {body ? (
        <p className={`m-0 mt-2 max-w-2xl text-base leading-relaxed ${quiet}`}>
          {body}
        </p>
      ) : null}
      <form
        action={SIGNUP_URL}
        method="get"
        noValidate
        onSubmit={submit}
        className="mt-4 flex max-w-2xl flex-col gap-3 sm:flex-row"
      >
        <label htmlFor={inputId} className="sr-only">
          Your product's URL
        </label>
        <input
          ref={inputRef}
          id={inputId}
          name="url"
          type="url"
          inputMode="url"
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
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`${INPUT} sm:flex-1`}
        />
        <input type="hidden" name="prompt" value={RUN_PROMPT} />
        <button
          type="submit"
          id={`cta-saas-health-run-${placement}`}
          className={`${dark ? BUTTON_YELLOW : BUTTON_PRIMARY} w-full sm:w-auto`}
        >
          Run the check, free
        </button>
      </form>
      {error ? (
        <p
          id={`${inputId}-error`}
          role="alert"
          className={`m-0 mt-2 text-sm font-semibold ${
            dark ? "text-red-200" : "text-red-700 dark:text-red-300"
          }`}
        >
          {error}
        </p>
      ) : null}
      <p className={`m-0 mt-3 max-w-2xl text-sm leading-relaxed ${quiet}`}>
        Sign in with GitHub, GitLab or Google. No credit card. We read your
        name, e-mail and avatar, not your code.
      </p>
      <p className={`m-0 mt-1 max-w-2xl text-sm leading-relaxed ${quiet}`}>
        No second review pass, so read its findings critically.
      </p>
    </div>
  );
}

function SendUrl() {
  const utm = useUtm("closing");
  return (
    <div className="mx-auto max-w-md text-left">
      <UrlCheckForm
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
              className={TEXT_LINK}
            >
              Don't want to wait? Run the agent on {host} now
            </a>
          );
        }}
        consent="We use your e-mail only to reply about your product and one follow-up. Nothing from the check is ever posted."
        className="text-gray-900 dark:text-white"
      />
    </div>
  );
}

function Tldr() {
  const items = [
    "24 of 28 products had an open defect in sign-up, registration or the trial form; counting only High and Medium, it is 17 of 28.",
    "About 55% of the 363 valid findings are visible before a user logs in. No error page, no downtime: an uptime check sees a green page.",
    "56% of findings are Low. The point is how many pile up where nobody owns the flow.",
  ];
  return (
    <aside
      id="tldr"
      aria-label="Summary"
      className={`${CARD} mx-auto mt-8 max-w-3xl px-6 py-5 text-left sm:px-8`}
    >
      <p className="m-0 text-xs font-semibold uppercase tracking-widest text-gray-500 dark:text-gray-400">
        In short
      </p>
      <ul className="m-0 mt-3 list-none space-y-3 pl-0 text-base leading-relaxed">
        {items.map((t) => (
          <li key={t} className="m-0 flex gap-3">
            <span
              aria-hidden="true"
              className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-secondary-wopee dark:bg-primary-wopee"
            />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

const METHOD_BRIEF = [
  "We picked the 28 ourselves from public lists of Czech and Slovak SaaS companies, as possible customers. It is not a random sample. We sell testing, so read this with that in mind.",
  "An AI agent did what a new customer does on each product between 14 and 17 October 2026: read the website, signed up for the free trial, logged in and tried about 10 core flows.",
  "We completed a sign-up on 20 of the 28. On the other 8 a CAPTCHA or another human check stopped us, there was no self-service sign-up, or we skipped it. We did not bypass any CAPTCHA or bot wall and used only free trials, public pages and our own e-mail addresses. We signed up under our own name and company, no fake identities.",
  "The 24 of 28 is broad. It includes copy and language slips on sign-up screens and problems in the first steps after sign-up. Counting only High and Medium it is 17 of 28.",
  "Findings were re-checked on 16 and 17 October in a second pass by separate reviewer agents in fresh sessions, supervised by one person. 341 of the 363 valid findings carry a re-check note; the other 22 were checked only when filed.",
  "363 of 381 findings are still valid (95%): 15 were our mistake and 3 looked fixed by the vendor.",
  "Each company got a private message from us, most with a three-minute video showing two of its findings and offering the full list. It was also a sales pitch for our testing service. By 1 December, 13 of 28 had replied in writing, most to say no. One said most of its findings were wrong and, when asked, did not say which. None of the counts on this page depend on a vendor's confirmation.",
  "Please don't guess at names in comments. We won't confirm or deny any.",
];

export default function SaasAppHealthPage() {
  return (
    <Layout
      title="28 SaaS sign-ups, tested as strangers"
      description="We signed up for 28 Czech and Slovak SaaS products as a new user. 24 had a defect in sign-up. Numbers, eight patterns, our mistakes, the method, a checklist."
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
        <header className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-solid border-secondary-wopee/40 bg-secondary-wopee/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-secondary-wopee dark:border-primary-wopee/40 dark:bg-primary-wopee/10 dark:text-primary-wopee">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-primary-wopee"
            />
            SaaS app health · October 2026 study
          </span>
          <h1 className="mx-auto mt-5 max-w-4xl text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            We signed up for 28 SaaS products as strangers.{" "}
            <span className={ACCENT}>24 had a defect in sign-up.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-xl font-semibold sm:text-2xl">
            In 24 of the 28, something in sign-up, registration or the trial
            form was still wrong. In 17 it was rated High or Medium.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-gray-500 dark:text-gray-400">
            By Marcel Veselka · data from 14 to 17 October 2026 · updated{" "}
            <time dateTime={UPDATED}>3 December 2026</time> ·{" "}
            <a href="#method" className="underline">
              Method
            </a>{" "}
            ·{" "}
            <a
              href={CSV_PATH}
              download
              onClick={() => push("saas_health_csv_download")}
              className="underline"
            >
              Summary numbers (CSV)
            </a>
          </p>
          <Tldr />
          <p className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#method" className={TEXT_LINK}>
              Read the method
            </a>
            <a
              href={CSV_PATH}
              download
              onClick={() => push("saas_health_csv_download")}
              className={TEXT_LINK}
            >
              Summary numbers (CSV)
            </a>
          </p>
        </header>

        <Section
          id="numbers"
          eyebrow="The numbers"
          title="Six numbers from 28 products"
          intro="All counts come from one export taken on 19 October 2026. How we counted is right below."
        >
          <ul className="grid list-none gap-4 pl-0 sm:grid-cols-2 lg:grid-cols-3">
            {KEY_NUMBERS.map((n, i) => (
              <li
                key={n.id}
                id={n.id}
                className={`${CARD} flex scroll-mt-24 flex-col px-5 py-5 ${
                  i === 0
                    ? "!border-secondary-wopee/50 !bg-secondary-wopee/[0.06] dark:!border-primary-wopee/40 dark:!bg-primary-wopee/[0.06]"
                    : ""
                }`}
              >
                <a
                  href={`#${n.id}`}
                  title="Link to this number"
                  className={`block text-3xl font-extrabold tracking-tight hover:no-underline ${ACCENT}`}
                >
                  {n.value}
                </a>
                <span className={`mt-2 block text-sm leading-relaxed ${MUTED}`}>
                  {n.label}
                </span>
                <div className="mt-auto pt-5 lg:min-h-[7.5rem]">
                  <NumberViz viz={n.viz} />
                </div>
              </li>
            ))}
          </ul>
          <ul
            className={`mt-6 flex list-none flex-wrap gap-x-5 gap-y-1 pl-0 text-sm ${MUTED}`}
          >
            {FACTS.map((f) => (
              <li key={f.id} id={f.id} className="flex scroll-mt-24 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-gray-400"
                />
                <a href={`#${f.id}`} className="text-inherit hover:underline">
                  {f.text}
                </a>
              </li>
            ))}
          </ul>
          <figure
            id="severity"
            className={`${CARD} m-0 mt-6 scroll-mt-24 px-5 py-5 sm:px-6`}
          >
            <figcaption className="mb-3 font-bold">
              The 363 valid findings by severity
            </figcaption>
            <StackBar segments={SEVERITY} />
            <p className={`m-0 mt-4 max-w-3xl text-sm ${MUTED}`}>
              Most are small. That's the point: small things pile up where
              nobody is looking.
            </p>
          </figure>
          <p className="mt-6 text-base">
            <a
              href="#run"
              id="cta-saas-health-run-tldr"
              className={TEXT_LINK}
            >
              Want this on your own app? Run the agent, free
            </a>
          </p>
        </Section>

        <Section
          id="method-in-brief"
          eyebrow="Method in brief"
          title="How this was done"
        >
          <ul
            className={`m-0 list-disc space-y-3 pl-5 text-base leading-relaxed ${MUTED}`}
          >
            {METHOD_BRIEF.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className={`mt-4 text-sm ${MUTED}`}>
            <a href="#method" className="underline">
              Full method and caveats
            </a>
          </p>
        </Section>

        <Section
          id="patterns"
          eyebrow="Eight patterns"
          title="What kept coming back"
          intro="Recurring patterns, anonymised across products: never one product's exact text, amount or screen."
        >
          <PatternChart />
          <ol className="grid list-none gap-4 pl-0 md:grid-cols-2">
            {PATTERNS.map((p, i) => (
              <li
                key={p.title}
                id={`pattern-${i + 1}`}
                className={`${CARD} flex scroll-mt-24 flex-col px-5 py-5`}
              >
                <div className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1 sm:grid-cols-[auto_minmax(0,1fr)_auto]">
                  <span
                    className={`text-sm font-extrabold tabular-nums ${ACCENT}`}
                  >
                    #{i + 1}
                  </span>
                  <h3 className="m-0 text-lg font-bold leading-snug">
                    {p.title}
                  </h3>
                  <span className="col-start-2 justify-self-start rounded-md bg-secondary-wopee px-2 py-0.5 sm:col-start-auto text-xs font-bold tabular-nums text-white dark:bg-primary-wopee dark:text-gray-900">
                    {p.products}/28
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                  {p.seen}
                </p>
                <p className={`mt-3 text-sm leading-relaxed ${MUTED}`}>
                  {p.saw}
                </p>
                <p className="mt-3 text-sm leading-relaxed">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    The blind spot:{" "}
                  </span>
                  {p.blind}
                </p>
              </li>
            ))}
          </ol>
          <p className={`mt-6 max-w-3xl ${MUTED}`}>
            And the small stuff that adds up: 25 of 28 had a language leftover
            or a typo. None of these will lose you a customer on its own.
            Together they tell a prospect how carefully the rest was built.
          </p>
        </Section>

        <section className="mt-12 rounded-2xl bg-gradient-to-br from-secondary-wopee to-[#451f6b] px-6 py-10 text-center text-white sm:mt-14">
          <p className="m-0 text-2xl font-bold leading-snug sm:text-3xl">
            If nobody signs up as a stranger,{" "}
            <span className="text-primary-wopee">
              a stranger finds your bugs first.
            </span>
          </p>
        </section>

        <Section
          id="checklist"
          eyebrow="Free, without us"
          title="What you can do this week"
          intro="Each item takes under an hour. Do 1, 2 and 3 before every release and you're ahead of most of the 28 products we tested."
        >
          <h3 className="text-lg font-bold">
            1. Write down your 10 critical flows
          </h3>
          <p className={`mt-1 text-sm ${MUTED}`}>
            The ones that would hurt if they broke silently. A starter list:
          </p>
          <div className={`${CARD} mt-4 overflow-x-auto`}>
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
                      className={`border-0 px-4 py-3 font-bold tabular-nums ${ACCENT}`}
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

          <h3 className="mt-10 text-lg font-bold">
            2 to 10. The one-hour checks
          </h3>
          <ol className="mt-4 grid list-none gap-3 pl-0 md:grid-cols-2">
            {CHECKS.map((c, i) => (
              <li
                key={c.title}
                className={`${CARD} flex min-w-0 gap-4 px-5 py-4`}
              >
                <span
                  className={`text-lg font-extrabold tabular-nums ${ACCENT}`}
                >
                  {i + 2}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold">{c.title}</span>
                  <span
                    className={`mt-1 block break-words text-sm leading-relaxed ${MUTED}`}
                  >
                    {c.body}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <div className={`${CARD} mt-10 px-5 py-6 sm:px-8`}>
            <RunBlock
              as="h3"
              placement="checklist"
              anchor="run"
              heading="Or let the agent sign up as a stranger for you"
              body="Give it your URL. It tries your sign-up and core flows as a new visitor and reports what broke."
            />
          </div>
        </Section>

        <Section
          id="what-we-got-wrong"
          eyebrow="What we got wrong"
          title="Our own mistakes, with the numbers"
          intro="Here's what went wrong during these 28 runs, and one thing on our own site."
        >
          <figure className={`${CARD} m-0 mb-6 max-w-3xl px-6 py-6 sm:px-8`}>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <img
                src={require("@site/static/img/team/marcel.jpg").default}
                alt="Marcel Veselka, founder of Wopee.io"
                width={72}
                height={72}
                className="hidden h-[72px] w-[72px] shrink-0 rounded-full object-cover sm:block"
              />
              <blockquote className="m-0 border-0 p-0">
                <p className="text-base leading-relaxed">
                  I run a small SaaS too, and I've spent 20+ years in testing.
                  Our own sign-up chart read zero for at least two months while
                  people were signing up. The sign-up worked. The event fired
                  on a page no sign-up path used. We merged the fix on 18 November. I
                  know the “we'll test it properly after this release” feeling
                  from the inside: we shipped 262 releases in the six weeks to
                  early October.
                </p>
                <p className="mt-3 text-lg font-bold">
                  Not careless teams. Unowned flows.
                </p>
              </blockquote>
            </div>
        <figcaption className="mt-4 flex sm:ml-[92px] items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
          <img
            src={require("@site/static/img/team/marcel.jpg").default}
            alt=""
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover sm:hidden"
          />
          Marcel Veselka, founder of Wopee.io
        </figcaption>
          </figure>
          <ul className="grid list-none gap-3 pl-0 md:grid-cols-2">
            {WRONG.map((w) => (
              <LeadCard key={w.lead} lead={w.lead} detail={w.detail} />
            ))}
          </ul>
          <p className={`mt-6 max-w-3xl ${MUTED}`}>
            What went right: from starting on a new product to its first filed
            findings with screenshots took a median of 1 hour 41 minutes (13
            products timed). 21 products got their first findings in one
            evening, with agents working in parallel and one person supervising.
          </p>
          <p className={`mt-4 max-w-3xl ${MUTED}`}>
            <strong className="text-gray-900 dark:text-white">
              What changed since October.
            </strong>{" "}
            The counts are still the 19 October snapshot; we have not re-run
            the study. 13 of the 28 companies have replied in writing to our
            private message, most to say no, and 3 findings looked fixed by the vendor within days of
            filing (already left out of the 363). We fixed our own sign-up chart
            on 18 November.
          </p>
        </Section>

        <Section
          id="method"
          eyebrow="Method and caveats"
          title="How we counted"
        >
          <ul
            className={`list-disc space-y-2 pl-5 text-sm leading-relaxed ${MUTED}`}
          >
            <li>
              We tested 28 products between 14 and 17 October 2026: 27 marketing
              websites (one was blocked), 28 sign-up and app tours, and the full
              10-flow app suite on 25 products, 5 of them on public surfaces
              only. Almost all are bilingual, which inflates the mixed-language
              numbers.
            </li>
            <li>
              Free or trial plans and public pages only, as any new user would.
              No paid tiers, real customer data, load tests or security probing
              beyond what a normal sign-up shows.
            </li>
            <li>
              Of 381 findings filed, 15 were closed as our mistake and 3 as
              apparently fixed by the vendor, which leaves 363 valid. All counts
              come from one export taken on 19 October 2026.
            </li>
            <li>
              Severity and validity are ours. “Valid” means it reproduced in our
              own re-check. High means it blocks or misleads a user in a key
              flow, or exposes data or tracking. Low means cosmetic or copy. 56%
              of valid findings are Low.
            </li>
            <li>
              Categories are ours: each finding has one primary category,
              assigned from its title by keyword rules plus 68 manual decisions,
              so counts per category could move by a few. Consent findings
              describe network behaviour only and aren't a legal opinion.
            </li>
            <li>
              We don't publish product names, screenshots of tested apps, quoted
              error texts, exact amounts or details that would identify a
              product. If you think you recognise yours, you probably recognise
              a pattern that 10 other products share.
            </li>
          </ul>
          <div
            id="data"
            className={`${CARD} mt-6 scroll-mt-24 px-5 py-5 text-sm leading-relaxed`}
          >
            <p className="m-0 font-bold">Data and citation</p>
            <p className={`m-0 mt-2 ${MUTED}`}>
              <a
                href={CSV_PATH}
                download
                onClick={() => push("saas_health_csv_download")}
                className="font-semibold underline"
              >
                Download the summary numbers (CSV)
              </a>{" "}
              (the figures shown on this page, one row each, with the anchor id
              that links to it, such as{" "}
              <a href="#signup-defects" className="underline">
                #signup-defects
              </a>
              ). There is no per-finding file, and products are not named.
            </p>
            <p className={`m-0 mt-3 ${MUTED}`}>How to cite:</p>
            <p className="m-0 mt-1 font-mono text-xs break-words">{CITE}</p>
          </div>
        </Section>

        <Section id="how-it-works" title="If you'd rather hand it off">
          <p className={`m-0 max-w-3xl text-base leading-relaxed ${MUTED}`}>
            We run your ~10 critical flows from
            your CI or on demand for six weeks, and a person reviews every
            failure before you see it. How it works:{" "}
            <Link
              to="/managed-testing/"
              onClick={() => track("managed-testing")}
              className="font-semibold text-secondary-wopee underline underline-offset-4 dark:text-primary-wopee"
            >
              managed testing, starting with a 6-week pilot
            </Link>
            .
          </p>
        </Section>

        <section
          id="closing"
          className="mt-12 scroll-mt-24 rounded-2xl bg-gradient-to-br from-secondary-wopee to-[#451f6b] px-6 py-12 text-white sm:mt-14"
        >
          <div className="mx-auto max-w-2xl">
            <img
              src="/img/wopee_head_1_2023-10-10-640.webp"
              alt="Wopee.io monkey"
              width={96}
              height={124}
              className="h-16 w-auto"
            />
            <div className="mt-4">
              <RunBlock
                dark
                as="h2"
                placement="closing"
                heading="Run the agent on your own sign-up"
              />
            </div>
          </div>
          <div
            id="send-your-url"
            className="mx-auto mt-10 max-w-2xl scroll-mt-24 border-0 border-t border-solid border-white/20 pt-10"
          >
            <h3 className="m-0 text-xl font-bold">
              Rather have a person look first?
            </h3>
            <p className="m-0 mt-2 max-w-xl leading-relaxed text-white/80">
              Send your URL below. I'll tell you which of the eight patterns I'd
              check first on your product. No deck.
            </p>
            <div className="mt-6">
              <SendUrl />
            </div>
            <p className="m-0 mt-8 text-sm text-white/80">
              Rather talk?{" "}
              <a
                href={LINKEDIN}
                onClick={() => track("linkedin-closing")}
                className="font-semibold text-primary-wopee underline underline-offset-4 hover:text-white"
              >
                Message me on LinkedIn
              </a>{" "}
              or{" "}
              <Link
                to="/book-demo/"
                id="cta-saas-health-closing"
                onClick={() => track("book-call")}
                className="font-semibold text-primary-wopee underline underline-offset-4 hover:text-white"
              >
                book 30 minutes
              </Link>
              .
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
