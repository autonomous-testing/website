import React from "react";
import Head from "@docusaurus/Head";
import Link from "@docusaurus/Link";
import Layout from "@theme/Layout";
import Icon from "@mdi/react";
import {
  mdiKeyboardOutline,
  mdiCursorDefaultClickOutline,
  mdiCompare,
  mdiWindowRestore,
  mdiEyeCheckOutline,
  mdiShieldCheckOutline,
  mdiChartBar,
  mdiMapOutline,
  mdiDrawPen,
} from "@mdi/js";
import { Check, X } from "lucide-react";
import AnswerFirst from "@site/src/components/ui/AnswerFirst";
import SocialCard from "@site/src/components/seo/SocialCard";
import { cmdBaseUrl } from "../../../cmdBaseUrl";

/* Canvas and game testing: what the agent does on a canvas and how it proves it. Claims are
   backed by the changelog (canvas-iframe-testing, game-keys-count-when-the-screen-moves,
   verdict-integrity-gates) and docs.wopee.io/concepts/tools-and-assertions/. The hero
   visual is a schematic, not a product screenshot. */

const ACCENT = "text-secondary-wopee dark:text-primary-wopee";
const MUTED = "text-gray-600 dark:text-gray-300";
const CARD =
  "rounded-2xl border border-solid border-gray-200 bg-gray-50 dark:border-white/10 dark:bg-white/[0.04]";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-wopee dark:focus-visible:outline-primary-wopee";
const BUTTON =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-solid px-6 py-3 text-center text-base font-bold no-underline transition ease-out hover:no-underline motion-reduce:transition-none";
const BUTTON_PRIMARY = `${BUTTON} border-secondary-wopee bg-secondary-wopee text-white hover:bg-[#5e2786] hover:text-white dark:border-primary-wopee dark:bg-primary-wopee dark:text-[#1a1124] dark:hover:bg-[#ffd633] dark:hover:text-[#1a1124] ${FOCUS}`;
const BUTTON_OUTLINE = `${BUTTON} border-secondary-wopee bg-transparent text-secondary-wopee hover:bg-secondary-wopee/10 hover:text-secondary-wopee dark:border-primary-wopee dark:text-primary-wopee dark:hover:bg-primary-wopee/10 dark:hover:text-primary-wopee ${FOCUS}`;
const TEXT_LINK = `rounded-sm font-semibold underline decoration-1 underline-offset-4 ${ACCENT} ${FOCUS}`;

function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 pt-16 sm:pt-24">
      <header className="mb-8 max-w-3xl sm:mb-10">
        <span className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] ${ACCENT}`}>
          <span aria-hidden="true" className="h-px w-6 bg-secondary-wopee dark:bg-primary-wopee" />
          {eyebrow}
        </span>
        <h2 className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
          {title}
        </h2>
        {intro ? <p className={`mt-4 text-base leading-relaxed sm:text-lg ${MUTED}`}>{intro}</p> : null}
      </header>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------ hero visual */

// Three reel symbols drawn as plain shapes, so the schematic never looks like a real game.
const Reel = ({ shift }: { shift: number }) => {
  const shapes = ["circle", "triangle", "square"];
  return (
    <div className="flex gap-1.5">
      {[0, 1, 2].map((i) => {
        const s = shapes[(i + shift) % 3];
        return (
          <div
            key={i}
            className="flex h-11 w-9 items-center justify-center rounded-md bg-white/10 sm:h-14 sm:w-12"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
              {s === "circle" && <circle cx="12" cy="12" r="8" fill="#ffcc00" />}
              {s === "triangle" && <path d="M12 4 L20 19 L4 19 Z" fill="#c084fc" />}
              {s === "square" && <rect x="5" y="5" width="14" height="14" rx="2" fill="#f9fafb" />}
            </svg>
          </div>
        );
      })}
    </div>
  );
};

const Frame = ({ label, balance, shift }: { label: string; balance: string; shift: number }) => (
  <figure className="m-0 flex min-w-0 flex-1 flex-col gap-2">
    <figcaption className="text-xs font-semibold uppercase tracking-widest text-gray-400">{label}</figcaption>
    <div className="flex flex-col items-center gap-3 rounded-xl bg-[#1f1530] px-2 py-4 sm:px-3">
      <Reel shift={shift} />
      <p className="m-0 whitespace-nowrap font-mono text-xs text-gray-200 sm:text-sm">
        Balance <span className="font-bold text-white">{balance}</span>
      </p>
    </div>
  </figure>
);

const CHECKS: { ok: boolean; action: string; result: string }[] = [
  { ok: true, action: "Press Space", result: "The frame changed. The spin counts." },
  { ok: false, action: "Press ArrowUp", result: "Nothing changed. Reported as no effect, the sequence stops." },
  { ok: true, action: "Check the balance", result: "Read from the frame after the spin: 99.80." },
];

const FrameCheck = () => (
  <div className="w-full max-w-xl rounded-2xl bg-[#111827] p-4 text-left text-white shadow-[0_24px_50px_rgba(76,29,149,0.18)] sm:p-6 dark:shadow-none dark:ring-1 dark:ring-white/10">
    <div className="flex items-end gap-3 sm:gap-4">
      <Frame label="Before" balance="100.00" shift={0} />
      <span aria-hidden="true" className="shrink-0 pb-10 text-2xl text-primary-wopee">
        &rarr;
      </span>
      <Frame label="After" balance="99.80" shift={1} />
    </div>
    <ul className="m-0 mt-5 flex list-none flex-col gap-3 border-0 border-t border-solid border-white/10 p-0 pt-5">
      {CHECKS.map((c) => (
        <li key={c.action} className="flex items-start gap-3 text-sm sm:text-base">
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
              c.ok ? "bg-primary-wopee text-[#111827]" : "bg-white/15 text-white"
            }`}
          >
            {c.ok ? <Check size={16} strokeWidth={3} /> : <X size={16} strokeWidth={3} />}
          </span>
          <span className="min-w-0">
            <span className="font-semibold">{c.action}.</span>{" "}
            <span className="text-gray-300">{c.result}</span>
          </span>
        </li>
      ))}
    </ul>
    <p className="m-0 mt-4 text-xs text-gray-400">Schematic of how each key press is judged.</p>
  </div>
);

const Hero = () => (
  <div className="container flex flex-col items-center gap-10 px-5 pb-8 pt-12 text-center lg:px-10 lg:pt-16">
    <div className="flex max-w-4xl flex-col gap-6">
      <div className="flex justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-solid border-gray-900/10 bg-gray-900/5 px-3 py-1.5 text-sm font-medium text-gray-700 dark:border-primary-wopee/20 dark:bg-primary-wopee/10 dark:text-primary-wopee">
          <span className="h-1.5 w-1.5 rounded-full bg-gray-900 dark:bg-primary-wopee" aria-hidden="true" />
          Canvas and game testing
        </span>
      </div>
      <h1 className="text-[40px] leading-tight sm:text-6xl lg:text-[64px]">
        <span className="hero-key">Canvas games</span>, tested the way a player plays
      </h1>
      <p className="mx-auto max-w-2xl text-balance text-xl opacity-80 sm:text-2xl">
        Wopee.io&apos;s agent plays canvas and WebGL games with keys and on-screen clicks, and a key
        press counts only if the game reacted. A pass it can&apos;t prove doesn&apos;t show green.
      </p>
      <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link to="/book-demo/" className={BUTTON_PRIMARY} id="cta-canvas-hero">
          Book a pilot on one of your games
        </Link>
        <Link href={`${cmdBaseUrl}/login`} className={BUTTON_OUTLINE} id="cta-canvas-hero-free">
          Start for free
        </Link>
      </div>
    </div>
    <FrameCheck />
  </div>
);

/* --------------------------------------------------------------- sections */

const PROBLEMS: [string, string][] = [
  ["Reels, tables and buttons are", "pixels, not page elements"],
  ["A key press can reach the browser", "while the game ignores it"],
  ["Games and wallets run inside", "iframes from other domains"],
  ["Banners and pop-ups", "come and go mid-test"],
];

const ProblemBand = () => (
  <section
    className="mt-16 bg-[#111827] px-5 py-20 text-balance lg:px-10"
    style={{
      backgroundImage:
        "radial-gradient(circle at 15% 30%, rgba(112, 48, 160, 0.30) 0%, transparent 45%), radial-gradient(circle at 85% 70%, rgba(236, 72, 153, 0.10) 0%, transparent 45%)",
    }}
  >
    <div className="container flex flex-col gap-10">
      <h2 className="m-0 text-center text-4xl font-bold text-white sm:text-5xl">
        A canvas gives a test nothing to hold on to
      </h2>
      <ul className="m-0 mx-auto grid w-full max-w-5xl list-none grid-cols-1 gap-6 p-0 text-left text-xl text-white sm:text-2xl lg:grid-cols-2 lg:gap-x-12">
        {PROBLEMS.map(([lead, key]) => (
          <li key={key} className="flex items-center gap-4">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-primary-wopee text-[#111827]"
              aria-hidden="true"
            >
              <X size={20} strokeWidth={3} />
            </span>
            <p className="m-0">
              {lead} <span className="font-bold text-primary-wopee">{key}</span>
            </p>
          </li>
        ))}
      </ul>
      <p className="m-0 mx-auto max-w-3xl border-0 border-t border-solid border-white/15 pt-8 text-center text-2xl font-bold text-white sm:text-3xl">
        A script can still click and press keys. It can&apos;t tell whether the game reacted.
      </p>
    </div>
  </section>
);

const CAPABILITIES: { icon: string; title: string; body: React.ReactNode }[] = [
  {
    icon: mdiKeyboardOutline,
    title: "Keys first",
    body: "The agent plays with the keys a player uses, with a hold duration for press-and-hold controls such as autoplay.",
  },
  {
    icon: mdiCursorDefaultClickOutline,
    title: "Clicks by screen position",
    body: "When a control has no key, the agent clicks its position on screen, given as a share of the viewport so it survives resolution changes.",
  },
  {
    icon: mdiCompare,
    title: "Each key press checked",
    body: (
      <>
        The game frame is compared before and after every press, with idle animation masked out. A
        press that changes nothing is reported as having no effect, and a sequence stops there.{" "}
        <Link to="/changelog/game-keys-count-when-the-screen-moves/" className={TEXT_LINK}>
          Changelog
        </Link>
      </>
    ),
  },
  {
    icon: mdiWindowRestore,
    title: "Iframes from other domains",
    body: (
      <>
        Games, wallets and payment forms inside cross-origin iframes resolve without manual frame
        switching in your test steps.{" "}
        <Link to="/changelog/canvas-iframe-testing/" className={TEXT_LINK}>
          Changelog
        </Link>
      </>
    ),
  },
  {
    icon: mdiEyeCheckOutline,
    title: "Checks on what the player sees",
    body: "Visual assertions read the balance, the stake or a win line from the screen after the action, not from an earlier frame.",
  },
  {
    icon: mdiShieldCheckOutline,
    title: "No proof, no pass",
    body: (
      <>
        Integrity gates check every run for an input that never reached the game or an assertion that
        never ran. Such a pass is flagged in amber, or becomes Incomplete when you switch a project to
        Enforce.{" "}
        <Link to="/no-proof-no-pass/" className={TEXT_LINK}>
          See it on a real run
        </Link>
      </>
    ),
  },
];

const HowItWorks = () => (
  <Section
    id="how-it-works"
    eyebrow="How it works"
    title="Play the game, then prove what happened"
    intro="The agent drives the game like a player and checks every step against the screen."
  >
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
      {CAPABILITIES.map((c) => (
        <div key={c.title} className={`${CARD} flex flex-col gap-3 p-5 sm:p-6`}>
          <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-primary-wopee">
            <Icon path={c.icon} size={1.2} className="text-[#111827]" />
          </div>
          <h3 className="m-0 text-xl font-bold">{c.title}</h3>
          <p className={`m-0 text-base leading-relaxed ${MUTED}`}>{c.body}</p>
        </div>
      ))}
    </div>
  </Section>
);

const LESSONS: [string, string][] = [
  [
    "Delivered is not done",
    "Ten arrow presses could reach the browser while the stake on screen never moved. That is why every key press is checked against the frame.",
  ],
  [
    "The key has to reach the game's own frame",
    "A game nested several iframes deep ignores a key sent to the page around it. Keys go into the frame the game runs in.",
  ],
  [
    "Read the screen after the action",
    "A balance read from the frame before the spin gives a wrong verdict. Visual checks wait for the frame the action produced.",
  ],
  [
    "Assert the record, not the banner",
    "Deposit and withdrawal banners disappear within seconds. A test that checks the account history afterwards stays reliable.",
  ],
];

const Lessons = () => (
  <Section
    id="lessons"
    eyebrow="Learned on real games"
    title="What testing real canvas games taught us"
    intro="These checks came out of pilots on slot games and the player platforms around them. Each one is now part of the agent or of how we write the tests."
  >
    <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 md:grid-cols-2">
      {LESSONS.map(([title, body], i) => (
        <li key={title} className={`${CARD} flex gap-4 p-5 sm:p-6`}>
          <span
            aria-hidden="true"
            className={`text-3xl font-extrabold tabular-nums leading-none ${ACCENT}`}
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <h3 className="m-0 text-lg font-bold">{title}</h3>
            <p className={`m-0 mt-2 text-base leading-relaxed ${MUTED}`}>{body}</p>
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

const OTHER_UIS: { icon: string; title: string; body: string }[] = [
  { icon: mdiChartBar, title: "Charts and dashboards", body: "Bars, lines and tooltips drawn on a canvas." },
  { icon: mdiMapOutline, title: "Maps", body: "Pins, layers and panning on a rendered map." },
  { icon: mdiDrawPen, title: "Editors and whiteboards", body: "Shapes, drag and drop, and keyboard shortcuts." },
];

const OtherUis = () => (
  <Section
    id="beyond-games"
    eyebrow="Beyond games"
    title="Any UI drawn on a canvas"
    intro="The same keys, screen-position clicks and visual checks apply wherever the interface is pixels rather than page elements."
  >
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
      {OTHER_UIS.map((u) => (
        <div key={u.title} className={`${CARD} flex items-start gap-4 p-5`}>
          <Icon path={u.icon} size={1.2} className={`shrink-0 ${ACCENT}`} />
          <div className="min-w-0">
            <h3 className="m-0 text-lg font-bold">{u.title}</h3>
            <p className={`m-0 mt-1 text-base ${MUTED}`}>{u.body}</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

const LIMITS = [
  "It does not test RNG, RTP or game fairness. That certification stays with accredited labs.",
  "Use play-for-fun mode or test accounts, never real money.",
  "Card payments that ask for a one-time code need test cards or a flow without the code.",
  "Split long sequences, such as many spins in a row, into several shorter tests.",
];

const Limits = () => (
  <Section id="limits" eyebrow="Limits" title="What it does not do">
    <ul className="m-0 flex max-w-3xl list-none flex-col gap-3 p-0">
      {LIMITS.map((l) => (
        <li key={l} className="flex items-start gap-3 text-base sm:text-lg">
          <span aria-hidden="true" className={`mt-1 font-bold ${ACCENT}`}>
            &ndash;
          </span>
          <span className="min-w-0">{l}</span>
        </li>
      ))}
    </ul>
  </Section>
);

type Qa = { q: string; a: string };

const FAQS: Qa[] = [
  {
    q: "Can Wopee.io test HTML5 canvas and WebGL games?",
    a: "Yes, the parts a player sees and controls. The agent plays with keys and clicks by screen position, checks that the game reacted to each key press, and asserts values such as the balance or the stake from the screen.",
  },
  {
    q: "Why keys before clicks?",
    a: "A key press can be checked against the game frame before and after. A click on a position can land without hitting the control under it, so the agent uses a screen-position click only when a control has no key.",
  },
  {
    q: "Does it work when the game runs in an iframe from another domain?",
    a: "Yes. Games, wallets and payment forms inside cross-origin iframes resolve automatically, without manual frame switching in your test steps.",
  },
  {
    q: "What if the agent cannot prove a spin happened?",
    a: "The run does not show a clean pass. In the default Report only mode it is flagged for review in amber with the gate named; in Enforce mode the pass becomes Incomplete.",
  },
  {
    q: "Does it replace game certification?",
    a: "No. Wopee.io tests that the game UI, the player flows and the responsible-gaming controls render and work. RNG, RTP and fairness certification stays with accredited labs.",
  },
];

const JSON_LD_FAQ = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

const Faq = () => (
  <Section id="faq" eyebrow="FAQ" title="Questions about canvas testing">
    <div className="flex max-w-4xl flex-col gap-3">
      {FAQS.map((f) => (
        <details key={f.q} className={`${CARD} group`}>
          <summary
            className={`flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-base font-semibold sm:px-6 [&::-webkit-details-marker]:hidden ${FOCUS}`}
          >
            <span>{f.q}</span>
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary-wopee/10 text-lg text-secondary-wopee transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none dark:bg-primary-wopee/10 dark:text-primary-wopee"
            >
              +
            </span>
          </summary>
          <p className={`mb-0 max-w-3xl px-5 pb-5 text-base leading-relaxed sm:px-6 ${MUTED}`}>{f.a}</p>
        </details>
      ))}
    </div>
    <p className={`mt-8 text-base ${MUTED}`}>
      More:{" "}
      <Link to="/ai-testing-igaming/" className={TEXT_LINK}>
        AI testing for iGaming
      </Link>
      {" · "}
      <Link href="https://docs.wopee.io/guides/test-canvas-apps-and-games/" className={TEXT_LINK}>
        Guide: test canvas apps and games
      </Link>
      {" · "}
      <Link href="https://docs.wopee.io/concepts/tools-and-assertions/" className={TEXT_LINK}>
        Agent tools and assertions in the docs
      </Link>
    </p>
  </Section>
);

const CanvasTestingPage = () => (
  <Layout
    title="Canvas and Game Testing with AI"
    description="Test canvas and HTML5 games with an AI agent that plays with keys, checks the game reacted to every press, and never shows an unproven pass as green."
  >
    <SocialCard permalink="/canvas-testing/" />
    <Head>
      <script type="application/ld+json">{JSON.stringify(JSON_LD_FAQ)}</script>
    </Head>
    <Hero />
    <AnswerFirst
      question="Can you automate testing of canvas and HTML5 games?"
      lastChecked="1 December 2026"
      className="pb-4"
    >
      Yes. A canvas draws the game as pixels, so a test script finds no buttons or text to select.
      Wopee.io&apos;s AI agent plays the game with keys and clicks by screen position, compares the
      game frame before and after every key press, and asserts what the player sees, such as the
      balance after a spin. A press the game ignored is reported as having no effect, and a pass the
      agent can&apos;t prove is flagged instead of shown as green.
    </AnswerFirst>
    <ProblemBand />
    <div className="container px-5 lg:px-10">
      <HowItWorks />
      <Lessons />
      <OtherUis />
      <Limits />
      <Faq />
    </div>
    {/* The page's yellow field (DESIGN.md, Components): flat yellow, ink type, an ink primary button. */}
    <section className="mt-16 bg-primary-wopee text-gray-900 sm:mt-24">
      <div className="container flex flex-col items-center gap-6 px-5 py-16 text-center lg:py-20">
        <h2 className="m-0 text-balance text-3xl font-bold text-gray-900 lg:text-4xl">
          Run a pilot on one of your games
        </h2>
        <p className="m-0 max-w-2xl text-balance text-xl text-gray-900 lg:text-2xl">
          We pick a game and its player flows with you, and you see every verdict with its proof.
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/book-demo/"
            id="cta-canvas-footer"
            className={`${BUTTON} border-gray-900 bg-gray-900 text-white hover:bg-gray-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900`}
          >
            Book a pilot
          </Link>
          <Link
            href={`${cmdBaseUrl}/login`}
            id="cta-canvas-footer-free"
            className={`${BUTTON} border-gray-900 bg-transparent text-gray-900 hover:bg-gray-900/10 hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gray-900`}
          >
            Start for free
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default CanvasTestingPage;
