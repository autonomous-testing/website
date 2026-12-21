import React from "react";
import Link from "@docusaurus/Link";
import Head from "@docusaurus/Head";
import Layout from "@theme/Layout";

import SocialCard from "@site/src/components/seo/SocialCard";
import AnswerFirst from "@site/src/components/ui/AnswerFirst";
import VideoCallout from "@site/src/components/ui/VideoCallout";
import { CopyButton, focusRing } from "@site/src/components/ui/CopyPrompt";
import { agentSetupLinkClass } from "@site/src/components/agent-setup/AgentSetupCard";
import { videos, videoPath } from "@site/src/data/videos";
import {
  ISSUE_TRACKERS_DOCS_URL,
  architectureLine,
  trackerLink,
  trackerPath,
} from "@site/src/data/issue-trackers";
import type { IssueTracker, TrackerShot } from "@site/src/data/issue-trackers";
import { cmdBaseUrl } from "../../../cmdBaseUrl";

const SITE = "https://wopee.io";
const TRACKERS_ANCHOR = "/integrations/#issue-trackers";

const CARD =
  "rounded-2xl border border-solid border-gray-900/10 bg-white dark:border-white/10 dark:bg-[#181f2e]";
const CTA =
  "inline-flex h-[50px] w-60 items-center justify-center rounded-lg border border-solid px-5 py-2.5 text-center text-sm font-semibold transition ease-out hover:no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 md:text-base xl:text-lg";
const CODE =
  "block min-w-0 whitespace-pre-wrap break-words rounded-lg !border-0 bg-gray-100 px-3 py-2.5 text-left font-mono text-sm text-gray-900 dark:bg-white/10 dark:text-white";

const Shot = ({ shot, eager = false }: { shot: TrackerShot; eager?: boolean }) => (
  <figure className="m-0 flex flex-col gap-3">
    <a href={shot.src} className={`block rounded-xl ${focusRing}`}>
      <img
        src={shot.src}
        alt={shot.alt}
        width={shot.width}
        height={shot.height}
        loading={eager ? "eager" : "lazy"}
        className="block h-auto w-full rounded-xl border border-solid border-gray-900/10 bg-white dark:border-white/10"
      />
    </a>
    <figcaption className="text-left text-base opacity-80">{shot.caption}</figcaption>
  </figure>
);

/** The page for one issue tracker, /integrations/<slug>/. All copy comes from the tracker's entry. */
const IssueTrackerPage = ({ tracker }: { tracker: IssueTracker }) => {
  const path = trackerPath(tracker);
  const docs = trackerLink(tracker.docsUrl, tracker);
  const repo = tracker.repoUrl ? trackerLink(tracker.repoUrl, tracker) : null;
  const allTrackers = trackerLink(ISSUE_TRACKERS_DOCS_URL, tracker);
  const video = tracker.videoSlug ? videos.find((v) => v.slug === tracker.videoSlug) : undefined;
  // Hero media: the write-back GIF once it exists, the still until then, nothing while both are null.
  const heroMedia = tracker.writeBackGif ?? tracker.still;

  const jsonLdFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tracker.faq.map(({ q, a, link }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: link ? `${a} ${link.label}` : a },
    })),
  };
  const jsonLdBreadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Integrations", item: `${SITE}/integrations/` },
      { "@type": "ListItem", position: 2, name: "Issue trackers", item: `${SITE}${TRACKERS_ANCHOR}` },
      { "@type": "ListItem", position: 3, name: tracker.name, item: `${SITE}${path}` },
    ],
  };

  return (
    <Layout title={tracker.metaTitle} description={tracker.metaDescription}>
      <SocialCard permalink={path} />
      <Head>
        {tracker.draftNote && <meta name="robots" content="noindex, nofollow" />}
        <script type="application/ld+json">{JSON.stringify(jsonLdFaq)}</script>
        <script type="application/ld+json">{JSON.stringify(jsonLdBreadcrumb)}</script>
      </Head>

      <section className="container flex flex-col items-center gap-8 px-6 pt-12 pb-10 text-center lg:px-10 lg:pt-16">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="m-0 flex list-none flex-wrap items-center justify-center gap-2 p-0">
            <li>
              <Link href="/integrations/" className={agentSetupLinkClass}>
                Integrations
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-60">
              ›
            </li>
            <li>
              <Link href={TRACKERS_ANCHOR} className={agentSetupLinkClass}>
                Issue trackers
              </Link>
            </li>
            <li aria-hidden="true" className="opacity-60">
              ›
            </li>
            <li aria-current="page" className="opacity-80">
              {tracker.name}
            </li>
          </ol>
        </nav>
        {tracker.draftNote && (
          <p
            role="note"
            className="m-0 max-w-3xl rounded-xl border border-solid border-gray-900/10 bg-gray-900/5 px-5 py-3 text-left text-base dark:border-white/15 dark:bg-white/[0.06]"
          >
            <strong>Draft.</strong> {tracker.draftNote}
          </p>
        )}
        <h1 className="m-0 max-w-4xl text-[40px] leading-tight sm:text-6xl lg:text-[64px]">
          <span className="hero-key">Test {tracker.name} issues</span> with Wopee.io
        </h1>
        <p className="m-0 max-w-3xl text-xl opacity-80 text-balance sm:text-2xl">{tracker.lede}</p>
        <p className="m-0 max-w-2xl rounded-xl border border-solid border-gray-900/10 bg-gray-900/5 px-5 py-3 text-base font-medium dark:border-white/15 dark:bg-white/[0.06]">
          {architectureLine(tracker.name)}
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href={`${cmdBaseUrl}/login`}
            id={`cta-${tracker.slug}-hero`}
            className={`${CTA} border-primary-wopee bg-primary-wopee text-gray-900 hover:bg-[#ffd633] hover:text-gray-900 focus-visible:outline-secondary-wopee dark:focus-visible:outline-primary-wopee`}
          >
            Start for free
          </Link>
          <Link href={docs} id={`link-${tracker.slug}-docs-hero`} className={agentSetupLinkClass}>
            Read the {tracker.name} recipe &rarr;
          </Link>
        </div>
        {heroMedia && (
          <div className="w-full max-w-4xl">
            <Shot shot={heroMedia} eager />
          </div>
        )}
      </section>

      <AnswerFirst
        question={tracker.shortAnswer.question}
        lastChecked={tracker.lastChecked}
        className="!px-6 pb-12 lg:!px-10"
      >
        {tracker.shortAnswer.answer}
      </AnswerFirst>

      <section id="steps" className="container px-6 py-8 lg:px-10 lg:py-12">
        <h2 className="mb-10 text-center text-4xl font-bold lg:text-5xl">Three steps</h2>
        <ol className="m-0 grid list-none grid-cols-1 gap-8 p-0 lg:grid-cols-3">
          {tracker.steps.map((step, i) => (
            <li key={step.title} className="flex min-w-0 flex-col gap-3 text-left">
              <span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-primary-wopee text-xl font-bold text-[#111827]">
                {i + 1}
              </span>
              <h3 className="m-0 text-2xl font-bold">{step.title}</h3>
              <p className="m-0 text-lg opacity-70">{step.text}</p>
              {step.commands?.map((item, n) => (
                <div key={item.command} className="flex min-w-0 flex-col gap-2">
                  <code className={CODE}>
                    {item.command}
                  </code>
                  <CopyButton
                    text={item.command}
                    label={`Copy ${item.label}`}
                    id={`copy-${tracker.slug}-step-${i + 1}-${n + 1}`}
                    className="self-start"
                  />
                </div>
              ))}
              {step.note && <p className="m-0 text-base opacity-70">{step.note}</p>}
            </li>
          ))}
        </ol>
      </section>

      <section id="prompt" className="container px-6 py-8 lg:px-10 lg:py-12">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          <div className="text-center">
            <h2 className="mb-4 text-4xl font-bold lg:text-5xl">The prompt</h2>
            {repo ? (
              <p className="m-0 mx-auto max-w-2xl text-xl text-gray-900/70 dark:text-white/70">
                With the skill from{" "}
                <Link href={repo} id={`link-${tracker.slug}-repo-prompt`} className={agentSetupLinkClass}>
                  {tracker.repoLabel}
                </Link>{" "}
                in your repository, one sentence is enough.
              </p>
            ) : (
              <p className="m-0 mx-auto max-w-2xl text-xl text-gray-900/70 dark:text-white/70">
                Paste the whole procedure into your coding agent, or save it as a skill or a rule in your repository.
              </p>
            )}
          </div>
          {repo && (
            <>
              <div className={`${CARD} flex flex-col gap-3 p-5 text-left sm:flex-row sm:items-center`}>
                <p className="m-0 flex-1 font-mono text-base">{tracker.shortPrompt}</p>
                <CopyButton text={tracker.shortPrompt} label="Copy short prompt" id={`copy-${tracker.slug}-prompt-short`} />
              </div>
              <p className="m-0 text-center text-lg opacity-70">
                In an agent without the skill, paste the whole procedure.
              </p>
            </>
          )}
          <div className="overflow-hidden rounded-xl text-left shadow-[0_24px_50px_rgba(76,29,149,0.14)] dark:shadow-none">
            <div className="flex flex-col items-start gap-3 bg-gray-900 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="font-mono text-sm text-gray-300">Prompt for your coding agent</span>
              <CopyButton
                text={tracker.prompt}
                label="Copy full prompt"
                primary
                id={`copy-${tracker.slug}-prompt`}
              />
            </div>
            <pre
              tabIndex={0}
              role="region"
              aria-label={`The ${tracker.name} prompt`}
              className="m-0 max-h-[60svh] overflow-auto focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary-wopee sm:max-h-[28rem] whitespace-pre-wrap break-words rounded-none border-0 bg-gray-950 p-5 font-mono text-sm leading-relaxed text-gray-200"
            >
              {tracker.prompt}
            </pre>
          </div>
          {tracker.promptWarning && (
            <p
              role="note"
              className="m-0 rounded-xl border border-solid border-gray-900/10 bg-gray-900/5 px-5 py-3 text-left text-base dark:border-white/15 dark:bg-white/[0.06]"
            >
              {tracker.promptWarning}
            </p>
          )}
          <p className="m-0 text-center text-base opacity-70">{tracker.promptNote}</p>
        </div>
      </section>

      <section id="what-gets-posted" className="container px-6 py-12 lg:px-10 lg:py-16">
        <h2 className="mb-10 text-center text-4xl font-bold lg:text-5xl">
          What gets posted on the issue
        </h2>
        <div
          className={`mx-auto grid grid-cols-1 items-start gap-10 ${
            tracker.postedShot ? "max-w-5xl lg:grid-cols-2" : "max-w-3xl"
          }`}
        >
          <div className="flex flex-col gap-6 text-left">
            <ul className="m-0 flex list-none flex-col gap-4 p-0 text-lg">
              {tracker.posted.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}.</strong> <span className="opacity-80">{item.text}</span>
                </li>
              ))}
            </ul>
            <p className="m-0 border-0 border-t border-solid border-gray-900/10 pt-6 text-lg opacity-80 dark:border-white/15">
              {tracker.postedNote}
            </p>
          </div>
          {tracker.postedShot && <Shot shot={tracker.postedShot} />}
        </div>
      </section>

      {/* VIDEO SLOT: renders only when the tracker has a watch page (videoSlug in src/data/issue-trackers.ts). */}
      {video && <VideoCallout slug={video.slug} heading="Watch the loop" text={tracker.videoText} />}

      <section id="faq" className="container px-6 py-12 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-4xl font-bold lg:text-5xl">Questions</h2>
          <div className="flex flex-col gap-4">
            {tracker.faq.map((item) => (
              <details key={item.q} className={`${CARD} text-left`}>
                <summary className={`min-h-11 cursor-pointer rounded-xl p-5 text-lg font-bold ${focusRing}`}>
                  {item.q}
                </summary>
                <p className="m-0 break-words px-5 pb-5 text-base text-gray-900/80 dark:text-white/80">
                  {item.a}
                  {item.link && (
                    <>
                      {" "}
                      <Link href={trackerLink(item.link.href, tracker)} className={agentSetupLinkClass}>
                        {item.link.label}
                      </Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
          <p className="m-0 mt-6 text-center text-sm opacity-70">
            Checked against the docs recipe on {tracker.lastChecked}.
          </p>
        </div>
      </section>

      <section id="resources" className="container px-6 py-12 lg:px-10 lg:py-16">
        <h2 className="mb-8 text-center text-4xl font-bold lg:text-5xl">Go deeper</h2>
        <ul className="m-0 mx-auto grid max-w-5xl list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
          <li className={`${CARD} flex flex-col gap-2 p-5 text-left`}>
            <span className="text-xl font-bold">The {tracker.name} recipe</span>
            <span className="flex-1 text-base opacity-80">
              Setup for each coding agent, the tools in order, the comment template and troubleshooting.
            </span>
            <Link href={docs} id={`link-${tracker.slug}-docs`} className={agentSetupLinkClass}>
              Open the docs &rarr;
            </Link>
          </li>
          {repo && (
            <li className={`${CARD} flex flex-col gap-2 p-5 text-left`}>
              <span className="text-xl font-bold">The example repository</span>
              <span className="flex-1 text-base opacity-80">
                {tracker.repoText}
              </span>
              <Link href={repo} id={`link-${tracker.slug}-repo`} className={agentSetupLinkClass}>
                {tracker.repoLabel} on GitHub &rarr;
              </Link>
            </li>
          )}
          <li className={`${CARD} flex flex-col gap-2 p-5 text-left`}>
            <span className="text-xl font-bold">Every issue tracker</span>
            <span className="flex-1 text-base opacity-80">
              The recipe that holds for any tracker with an MCP server: prerequisites, the prompt and the re-run by ticket key.
            </span>
            <Link href={allTrackers} id={`link-${tracker.slug}-docs-trackers`} className={agentSetupLinkClass}>
              Open the docs &rarr;
            </Link>
          </li>
          {video && (
            <li className={`${CARD} flex flex-col gap-2 p-5 text-left md:col-span-3`}>
              <span className="text-xl font-bold">The video</span>
              <span className="flex-1 text-base opacity-80">{tracker.videoText}</span>
              <Link href={videoPath(video)} id={`link-${tracker.slug}-video`} className={agentSetupLinkClass}>
                Watch the {video.duration} video &rarr;
              </Link>
            </li>
          )}
        </ul>
      </section>

      {/* The page's yellow field (DESIGN.md, Components): flat yellow, ink type, an ink primary button. */}
      <section className="bg-primary-wopee text-gray-900">
        <div className="container flex flex-col items-center justify-center gap-6 py-16 text-center lg:py-20">
          <h2 className="m-0 text-3xl font-bold text-gray-900 lg:text-4xl">
            Put the test result on the {tracker.name} issue
          </h2>
          <p className="m-0 text-xl text-gray-900">
            The free plan never expires. No credit card required.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <Link
              href={`${cmdBaseUrl}/login`}
              id={`cta-${tracker.slug}-footer`}
              className={`${CTA} border-gray-900 bg-gray-900 text-white hover:border-gray-700 hover:bg-gray-700 hover:text-white focus-visible:outline-gray-900`}
            >
              Start for free
            </Link>
            <Link href={docs} className="font-semibold text-gray-900 underline hover:text-gray-900">
              Read the {tracker.name} recipe &rarr;
            </Link>
          </div>
        </div>
      </section>

      <p className="container mx-auto my-0 px-6 py-6 text-center text-sm opacity-70 lg:px-10">{tracker.trademarkNote}</p>
    </Layout>
  );
};

export default IssueTrackerPage;
