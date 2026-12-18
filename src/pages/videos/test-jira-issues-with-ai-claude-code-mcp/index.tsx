import React, { useState } from "react";

import { Head, Layout, Link } from "../../../components/ui/typedDocusaurus";
import SocialCard from "@site/src/components/seo/SocialCard";

const VIDEO_ID = "L0QHaeMGdz8";
const TITLE = "Test Jira issues with AI: Claude Code + Wopee.io MCP";
const PAGE_URL =
  "https://wopee.io/videos/test-jira-issues-with-ai-claude-code-mcp/";
const WATCH_URL = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const EMBED_URL = `https://www.youtube.com/embed/${VIDEO_ID}`;
const DOCS_MCP = "https://docs.wopee.io/guides/wopee-mcp/";
const DOCS_JIRA =
  "https://docs.wopee.io/guides/wopee-mcp/issue-trackers/jira/?utm_source=website&utm_medium=video-page&utm_campaign=integrations-ticketing&utm_content=jira-longform";
const BOOK_DEMO = "/book-demo/";
const DURATION_SECONDS = 527;

const SUMMARY =
  "Claude Code reads a Jira ticket through Atlassian's MCP server, Wopee.io tests each acceptance criterion in a real browser, and the result goes back on the same ticket: a comment, the screenshots, a label and a status. The demo ticket has three acceptance criteria and one seeded bug: the first round ends with 1 of 3 passed, and after the fix the re-test ends with 3 of 3. The agent does not close the ticket.";

type Chapter = { start: number; title: string; text: string };

const CHAPTERS: Chapter[] = [
  {
    start: 0,
    title: "A Jira ticket, tested by an agent",
    text: "One prompt, and a Jira ticket gets tested against its acceptance criteria, with the result written back on the ticket.",
  },
  {
    start: 46,
    title: "Connect Atlassian MCP v2 and Wopee.io MCP",
    text: "Add the Atlassian MCP server and the Wopee.io MCP server to Claude Code, then sign in to each.",
  },
  {
    start: 107,
    title: "The ticket and the prompt",
    text: "The demo ticket DEMO-4, Checkout: apply promo code, has three acceptance criteria. One prompt tells the agent what to read, test and post.",
  },
  {
    start: 189,
    title: "One test per acceptance criterion",
    text: "The agent turns each acceptance criterion into one Wopee.io test case, with the exact values from the ticket.",
  },
  {
    start: 258,
    title: "The runs in a real browser",
    text: "Wopee.io runs the test cases in a real browser. The agent waits until every run has a verdict.",
  },
  {
    start: 305,
    title: "Verdicts and one real failure",
    text: "On the demo shop with a seeded bug, the promo code FREESHIP is accepted but takes $0.00 off. The round ends with 1 of 3 acceptance criteria passed.",
  },
  {
    start: 376,
    title: "The result goes back on the ticket",
    text: "The agent posts a results comment, attaches the screenshots, sets the label wopee-failed and moves the ticket to QA failed. After the fix, the re-test ends with 3 of 3 and QA passed.",
  },
  {
    start: 471,
    title: "Recap and limits",
    text: "The agent does not close the ticket, and a run it could not confirm is reported as not confirmed, not as passed.",
  },
];

function clock(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

const JSON_LD_VIDEO = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "@id": `${PAGE_URL}#video`,
  name: TITLE,
  description: SUMMARY,
  thumbnailUrl: [
    `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`,
    `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`,
  ],
  uploadDate: "2026-12-18T09:00:00+00:00",
  duration: "PT8M47S",
  contentUrl: WATCH_URL,
  embedUrl: EMBED_URL,
  inLanguage: "en",
  publisher: {
    "@type": "Organization",
    "@id": "https://wopee.io/#organization",
    name: "Wopee.io",
    url: "https://wopee.io/",
  },
  hasPart: CHAPTERS.map((c, i) => ({
    "@type": "Clip",
    name: c.title,
    startOffset: c.start,
    endOffset: CHAPTERS[i + 1]?.start ?? DURATION_SECONDS,
    url: `${WATCH_URL}&t=${c.start}s`,
  })),
};

const ACCENT = "text-secondary-wopee dark:text-primary-wopee";
const MUTED = "text-gray-600 dark:text-gray-300";
const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary-wopee dark:focus-visible:outline-primary-wopee";
const BUTTON = `inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-solid px-6 py-3 text-center text-base font-bold no-underline transition ease-out hover:no-underline motion-reduce:transition-none ${FOCUS}`;
const BUTTON_PRIMARY = `${BUTTON} border-secondary-wopee bg-secondary-wopee text-white hover:bg-[#5e2786] hover:text-white dark:border-primary-wopee dark:bg-primary-wopee dark:text-[#1a1124] dark:hover:bg-[#ffd633] dark:hover:text-[#1a1124]`;
const BUTTON_SECONDARY = `${BUTTON} border-gray-300 bg-transparent text-inherit hover:border-secondary-wopee hover:text-secondary-wopee dark:border-white/20 dark:hover:border-primary-wopee dark:hover:text-primary-wopee`;

export default function JiraLongFormVideo(): JSX.Element {
  const [start, setStart] = useState<number | null>(null);
  const src =
    start === null ? EMBED_URL : `${EMBED_URL}?start=${start}&autoplay=1`;

  const seek = (
    event: React.MouseEvent<HTMLAnchorElement>,
    seconds: number,
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    setStart(seconds);
    document
      .getElementById("player")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Layout
      title="Test Jira Issues with AI: Claude Code and MCP"
      description="Watch Claude Code test a Jira ticket against its acceptance criteria with Wopee.io MCP and post the result back on the ticket. Chapters included."
    >
      <SocialCard
        card={{
          image: `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`,
          width: 1280,
          height: 720,
          alt: TITLE,
        }}
      />
      <Head>
        <meta property="og:type" content="video.other" />
        <meta property="og:video" content={EMBED_URL} />
        <script type="application/ld+json">
          {JSON.stringify(JSON_LD_VIDEO)}
        </script>
      </Head>
      <main className="mx-auto w-full max-w-4xl px-4 pb-20 pt-8 sm:px-6 sm:pt-12">
        <nav aria-label="Breadcrumb" className={`mb-4 text-sm ${MUTED}`}>
          <Link to="/videos/">Videos</Link> <span aria-hidden="true">/</span>{" "}
          <span aria-current="page">Test Jira issues with AI</span>
        </nav>
        <p
          className={`mb-2 text-sm font-semibold uppercase tracking-wide ${ACCENT}`}
        >
          Video · 8:47
        </p>
        <h1 className="mt-balance mb-4 text-[28px] font-extrabold leading-[1.15] tracking-tight sm:mb-6 sm:text-4xl">
          {TITLE}
        </h1>

        <div
          id="player"
          className="scroll-mt-24 aspect-video w-full overflow-hidden rounded-xl bg-black"
        >
          <iframe
            className="block h-full w-full border-0"
            src={src}
            title={TITLE}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <p className="mb-0 mt-5 text-base leading-relaxed sm:mt-6 sm:text-lg">
          {SUMMARY}
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link className={BUTTON_PRIMARY} to={BOOK_DEMO}>
            Book a demo
          </Link>
          <Link className={BUTTON_SECONDARY} to={DOCS_JIRA}>
            Test your own Jira ticket
          </Link>
        </div>

        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-extrabold">Chapters</h2>
          <ol className="m-0 list-none p-0">
            {CHAPTERS.map((c) => (
              <li key={c.start}>
                <a
                  className={`grid min-h-11 grid-cols-[3rem_1fr] items-start gap-4 rounded-md px-2 py-2 text-inherit no-underline hover:bg-secondary-wopee/5 hover:text-inherit hover:no-underline dark:hover:bg-primary-wopee/5 ${FOCUS}`}
                  href={`${WATCH_URL}&t=${c.start}s`}
                  onClick={(e) => seek(e, c.start)}
                >
                  <span
                    className={`font-mono font-semibold tabular-nums ${ACCENT}`}
                  >
                    {clock(c.start)}
                  </span>
                  <span>
                    <span className="block font-semibold">{c.title}</span>
                    <span className={`block text-sm ${MUTED}`}>{c.text}</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12 border-0 border-t border-solid border-gray-200 pt-8 dark:border-white/10">
          <h2 className="mb-4 text-2xl font-extrabold">Try it yourself</h2>
          <ul className="mb-0 space-y-2 pl-5 leading-relaxed">
            <li>
              <Link to={DOCS_JIRA}>The Jira recipe with the full prompt</Link>,
              as used in this video.
            </li>
            <li>
              <Link to="/integrations/jira/">Wopee.io for Jira</Link>
            </li>
            <li>
              <Link to="https://github.com/Wopee-io/jira-qa-loop">
                Example repo with the skill
              </Link>
            </li>
            <li>
              <Link to={DOCS_MCP}>Wopee.io MCP server docs</Link>
            </li>
            <li>
              <Link to="/mcp/">What the Wopee.io MCP server does</Link>
            </li>
            <li>
              <Link to={BOOK_DEMO}>Book a demo</Link> to see it on your own app.
            </li>
            <li>
              <Link to={WATCH_URL}>Watch on YouTube</Link>
            </li>
            <li>
              <Link to="/videos/">More Wopee.io videos</Link>
            </li>
          </ul>
        </section>
      </main>
    </Layout>
  );
}
