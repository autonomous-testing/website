import React from "react";
import Link from "@docusaurus/Link";
import { Check } from "lucide-react";

import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import ExplainerVideo from "@site/src/components/ui/ExplainerVideo";
import SocialCard from "@site/src/components/seo/SocialCard";
import AnswerFirst from "@site/src/components/ui/AnswerFirst";
import ButtonPrimary from "@site/src/components/buttons/ButtonPrimary";
import { CopyButton, focusRing } from "@site/src/components/ui/CopyPrompt";
import { agentSetupLinkClass } from "@site/src/components/agent-setup/AgentSetupCard";
import {
  CHAT_LANDING_PATH,
  CONNECTOR_URL,
  ChatClientCards,
  PROMPT_PACK,
} from "@site/src/components/mcp/ChatClients";
import { cmdBaseUrl } from "../../../cmdBaseUrl";

type Shot = { src: string; width: number; height: number; alt: string; caption: string };

// Captured on claude.ai on 1 Dec 2026 (tool list on 8 Dec 2026); the demo project's name is blurred.
const CLAUDE_SHOTS: Shot[] = [
  {
    src: "/img/mcp/claude/add-connector.webp",
    width: 414,
    height: 322,
    alt: "Claude's Add custom connector dialog with the name Wopee.io and the URL https://mcp.wopee.io/mcp",
    caption: "Plugins › Add › Add custom connector. Name it Wopee.io and paste the URL.",
  },
  {
    src: "/img/mcp/claude/consent-read-write.webp",
    width: 1000,
    height: 860,
    alt: "Wopee.io sign-in page: Claude wants to connect to Wopee.io, with a project picker and Read and write selected",
    caption: "Sign in to Wopee.io, pick the project and choose Read and write. The sign-in creates no API key.",
  },
  {
    src: "/img/mcp/claude/permissions.webp",
    width: 268,
    height: 360,
    alt: "The Wopee.io write tools in Claude: Create an empty analysis, Create GitHub issue, Run tests, Analyze the app, Generate analysis content, Edit analysis content, Update run variables",
    caption: "With Read and write, Claude also gets the tools that start runs. Choose per tool whether it may run without asking.",
  },
];

// Captured on chatgpt.com (ChatGPT Plus) on 1 Dec 2026 against the Demo Shop demo project.
const CHATGPT_SHOTS: Shot[] = [
  {
    src: "/img/mcp/chatgpt/add-server-dcr.webp",
    width: 452,
    height: 260,
    alt: "ChatGPT's Advanced OAuth settings in the Add custom MCP server dialog, with Registration method set to Dynamic Client Registration (DCR)",
    caption:
      "Plugins › Add › Add custom MCP server. Paste the URL, then under Advanced OAuth settings choose Dynamic Client Registration (DCR).",
  },
  {
    src: "/img/mcp/chatgpt/consent-read-write.webp",
    width: 545,
    height: 540,
    alt: "Wopee.io sign-in page: ChatGPT wants to connect to Wopee.io, with the Demo Shop project and Read and write selected",
    caption: "Sign in to Wopee.io, pick the project and choose Read and write.",
  },
  {
    src: "/img/mcp/chatgpt/verdict.webp",
    width: 1138,
    height: 962,
    alt: "A Wopee.io test verdict in ChatGPT: PASSED, execution time 51.8 s, with the agent's findings and a link to the results in Commander",
    caption: "Ask for a run. ChatGPT starts it, waits and shows the verdict with a link to the results.",
  },
];

const SHOT_STRIPS = [
  { client: "Claude", shots: CLAUDE_SHOTS },
  { client: "ChatGPT", shots: CHATGPT_SHOTS },
];

// HERO VIDEO: the Claude episode (backlog#5201), files in static/video/claude-chatgpt-hero*
// (see ExplainerVideo). Recorded on claude.ai with the Demo Shop project on 8 Dec 2026.
const HERO_VIDEO: { base: string; title: string; duration: string } | null = {
  base: "claude-chatgpt-hero",
  title: "Test your web app from Claude",
  duration: "1:16",
};

const JSON_LD_VIDEO = HERO_VIDEO && {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: HERO_VIDEO.title,
  description:
    "Add Wopee.io to Claude as a custom connector, sign in once and choose Read and write, then ask Claude to run the checkout tests. Wopee.io's testing agent runs them in the cloud and the verdict comes back into the same chat.",
  thumbnailUrl: `https://wopee.io/video/${HERO_VIDEO.base}-poster.jpg`,
  uploadDate: "2026-12-08T21:30:00+01:00",
  duration: "PT1M16S",
  contentUrl: `https://wopee.io/video/${HERO_VIDEO.base}.mp4`,
};

const STEPS = [
  {
    title: "Add the connector",
    text: "In Claude or ChatGPT, add a custom connector and paste the Wopee.io URL.",
  },
  {
    title: "Sign in once",
    text: "Pick your project and choose Read and write, so the chat can run tests. Read only reads results.",
  },
  {
    title: "Ask in plain words",
    text: "\"Is checkout working on staging?\" The chat finds the tests and starts the run.",
  },
  {
    title: "Get the verdict",
    text: "Wopee.io's testing agent runs the tests in the cloud. The verdict comes back into the chat.",
  },
];

const TRUE_FACTS = [
  "No IDE, repository or install.",
  "Tests run in Wopee.io's cloud on your public or staging URL. Apps on localhost can't be reached.",
  "You choose whether the chat asks before it starts a run: per tool in Claude, per plugin in ChatGPT.",
  "You can disconnect at any time, in the chat client or in Commander.",
  "The sign-in creates no API key.",
];

const CONVERSATION = [
  { who: "You", text: "Is checkout working on staging?" },
  { who: "Chat", text: "I can run the 6 checkout tests in your Demo Shop project against staging. Start the run?" },
  { who: "You", text: "Yes." },
  { who: "Chat", text: "5 of 6 passed. \"Apply a promo code\" failed: the discount isn't applied to the delivery fee. The failing step and its screenshot are in the run." },
];

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Which Claude plans can add the connector?",
    a: "Claude's Free plan can add one custom connector; Pro and Max can add more. On Team and Enterprise, an owner adds the connector under Organization settings, then each member connects and signs in. Anthropic says a connector added on the web is also available in the desktop and mobile apps; we checked the web.",
  },
  {
    q: "Which ChatGPT plans work?",
    a: "We checked ChatGPT Plus: sign-in, a test run and its verdict all work. OpenAI's help centre also lists full MCP support for Business and Enterprise/Edu, and read-only access for Pro. Running tests needs write access. When you add the server, choose Dynamic Client Registration (DCR) under Advanced OAuth settings.",
  },
  {
    q: "Why do I need Read and write?",
    a: "Starting a test run changes something in your project, so it needs Read and write. A Read only connection can still read results, failures and test inventory.",
  },
  {
    q: "Can I test an app on localhost?",
    a: "No. Wopee.io runs the tests in the cloud, so it needs a URL it can reach: your staging environment or the public site.",
  },
  {
    q: "Is a key stored somewhere?",
    a: "The sign-in creates no API key. Claude or ChatGPT holds a token for the project you picked, and you can disconnect it at any time under More › Settings › MCP Connections in Commander.",
  },
  {
    q: "Why not let the chat's own browser agent click through my app?",
    a: "You can, for a one-off look. Wopee.io gives you repeatable tests, run history, screenshots and verdicts you can share, and the same tests run nightly in CI.",
  },
];

const PromptCard = ({ text, id }: { text: string; id: string }) => (
  <li className="flex flex-col gap-3 rounded-2xl border border-solid border-gray-900/10 bg-white p-5 text-left dark:border-white/10 dark:bg-[#181f2e]">
    <p className="m-0 flex-1 text-base">{text}</p>
    <CopyButton text={text} label="Copy prompt" id={id} className="self-start" />
  </li>
);

const ChatFromClaudeOrChatGptPage = () => (
  <Layout
    title="Test Your Web App from Claude or ChatGPT"
    description="Add Wopee.io as a connector in Claude or ChatGPT, sign in once and ask in plain words. Tests run in the cloud and the verdict comes back into the chat."
  >
    <SocialCard permalink={CHAT_LANDING_PATH} />
    {JSON_LD_VIDEO && (
      <Head>
        <script type="application/ld+json">{JSON.stringify(JSON_LD_VIDEO)}</script>
      </Head>
    )}
    <section className="container flex flex-col items-center gap-8 px-6 pt-12 pb-10 text-center lg:px-10 lg:pt-16">
      <span className="inline-flex items-center gap-2 rounded-full border border-solid border-gray-900/10 bg-gray-900/5 px-3 py-1.5 text-sm font-medium text-gray-700 dark:border-primary-wopee/20 dark:bg-primary-wopee/10 dark:text-primary-wopee">
        <span className="h-1.5 w-1.5 rounded-full bg-gray-900 dark:bg-primary-wopee" aria-hidden="true" />
        Wopee.io MCP · Claude and ChatGPT
      </span>
      <h1 className="m-0 max-w-4xl text-[40px] leading-tight sm:text-6xl lg:text-[64px]">
        <span className="hero-key">Test your web app</span> from Claude or ChatGPT
      </h1>
      <p className="m-0 max-w-2xl text-xl opacity-80 text-balance sm:text-2xl">
        Ask the chat you already use whether your app works. Add Wopee.io as a
        connector, sign in once with Read and write, and ask in plain words.
        The verdict comes back into the chat.
      </p>
      <div className="flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:items-center">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap rounded-lg !border-0 bg-gray-100 px-4 py-3 text-left font-mono text-base text-gray-900 dark:bg-white/10 dark:text-white">
          {CONNECTOR_URL}
        </code>
        <CopyButton text={CONNECTOR_URL} label="Copy connector URL" primary id="copy-connector-hero" />
      </div>
      <p className="m-0 text-sm opacity-80">
        No IDE, repository or install &middot;{" "}
        <Link href="https://docs.wopee.io/guides/wopee-mcp/claude/" className={agentSetupLinkClass}>
          Claude guide
        </Link>{" "}
        &middot;{" "}
        <Link href="https://docs.wopee.io/guides/wopee-mcp/chatgpt/" className={agentSetupLinkClass}>
          ChatGPT guide
        </Link>
      </p>
    </section>

    <AnswerFirst
      question="Can I test my web app from Claude or ChatGPT?"
      lastChecked="2 December 2026"
      className="pb-12"
    >
      Yes. Add Wopee.io&apos;s hosted MCP server, {CONNECTOR_URL}, as a custom
      connector in Claude or ChatGPT and sign in with Read and write. Then ask
      in plain words, for example &ldquo;Is checkout working on staging?&rdquo;
      Wopee.io&apos;s testing agent runs the tests in the cloud against your
      staging or public URL, and the verdict comes back into the chat.
    </AnswerFirst>

    <section className="container px-5 py-12 lg:px-10 lg:py-16">
      <h2 className="mb-10 text-center text-4xl font-bold lg:text-5xl">One loop, four steps</h2>
      <ol className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.title} className="flex flex-col gap-3 text-left">
            <span className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-primary-wopee text-xl font-bold text-[#111827]">
              {i + 1}
            </span>
            <h3 className="m-0 text-2xl font-bold">{step.title}</h3>
            <p className="m-0 text-lg opacity-70">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>

    <section
      className={
        HERO_VIDEO
          ? "container grid grid-cols-1 items-center gap-10 px-5 py-12 lg:grid-cols-2 lg:px-10 lg:py-16"
          : "container px-5 py-12 lg:px-10 lg:py-16"
      }
    >
      <div
        className={`overflow-hidden rounded-xl text-left shadow-[0_24px_50px_rgba(76,29,149,0.14)] dark:shadow-none${HERO_VIDEO ? "" : " mx-auto max-w-3xl"}`}
      >
        <div className="flex items-center justify-between bg-gray-900 px-4 py-3">
          <span className="font-mono text-sm text-gray-400">Example conversation</span>
          <span className="font-mono text-xs text-gray-300">Demo Shop project</span>
        </div>
        <div className="flex flex-col gap-3 bg-gray-950 p-5 text-sm leading-relaxed sm:text-base">
          {CONVERSATION.map((line, i) => (
            <p key={i} className="m-0">
              <span className={line.who === "You" ? "font-semibold text-blue-400" : "font-semibold text-green-400"}>
                {line.who}:
              </span>{" "}
              <span className="text-gray-200">{line.text}</span>
            </p>
          ))}
        </div>
      </div>
      {HERO_VIDEO && <ExplainerVideo {...HERO_VIDEO} pendingNote="" />}
    </section>

    <section className="container px-5 py-12 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-6 text-center text-4xl font-bold lg:text-5xl">What you can count on</h2>
        <ul className="m-0 flex list-none flex-col gap-4 p-0 text-left text-lg">
          {TRUE_FACTS.map((fact) => (
            <li key={fact} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[8px] bg-primary-wopee text-[#111827]" aria-hidden="true">
                <Check size={18} strokeWidth={3} />
              </span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>
        <p className="m-0 mt-8 border-0 border-t border-solid border-gray-900/10 pt-6 text-lg opacity-80 dark:border-white/15">
          <strong>Why not let the chat&apos;s own browser agent click through the app?</strong>{" "}
          Wopee.io gives you repeatable tests, run history, screenshots and
          verdicts you can share, and the same tests run nightly in CI.
        </p>
      </div>
    </section>

    <section id="connect" className="container flex flex-col gap-8 px-5 py-12 text-center lg:px-10 lg:py-16">
      <h2 className="m-0 text-4xl font-bold lg:text-5xl">Connect your chat</h2>
      <ChatClientCards placement="landing" />
      {SHOT_STRIPS.map(({ client, shots }) => (
        <div key={client} className="flex flex-col gap-6 pt-4">
          <h3 className="m-0 text-2xl font-bold">What it looks like in {client}</h3>
          <ol className="m-0 grid list-none grid-cols-1 gap-6 p-0 text-left lg:grid-cols-3">
            {shots.map((shot, i) => (
              <li key={shot.src} className="flex min-w-0 flex-col gap-3">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  className="h-auto w-full rounded-xl border border-solid border-gray-900/10 dark:border-white/10"
                />
                <p className="m-0 text-base opacity-80">
                  <strong>{i + 1}.</strong> {shot.caption}
                </p>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>

    <section id="prompts" className="container flex flex-col gap-8 px-5 py-12 lg:px-10 lg:py-16">
      <div className="text-center">
        <h2 className="mb-4 text-4xl font-bold lg:text-5xl">Ten prompts to start with</h2>
        <p className="m-0 mx-auto max-w-2xl text-xl opacity-70">
          Copy one into Claude or ChatGPT. Add &ldquo;in Wopee.io&rdquo; when
          the chat has other tools too; in ChatGPT, start with @Wopee.io.
          Prompts that start a run need a Read and write connection.
        </p>
      </div>
      {PROMPT_PACK.map((group) => (
        <div key={group.audience} className="flex flex-col gap-4">
          <h3 className="m-0 text-2xl font-bold">{group.audience}</h3>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
            {group.prompts.map((text, i) => (
              <PromptCard key={text} text={text} id={`copy-prompt-${group.audience.split(" ").pop()}-${i + 1}`} />
            ))}
          </ul>
        </div>
      ))}
      <p className="m-0 mx-auto max-w-2xl text-center text-base opacity-70">
        Tests run against the app URL set in your Wopee.io project, so point the
        project at your staging or public URL. Naming an environment in the
        prompt does not change it.
      </p>
    </section>

    <section id="faq" className="container px-5 py-12 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-center text-4xl font-bold lg:text-5xl">Questions</h2>
        <div className="flex flex-col gap-4">
          {FAQ.map((item) => (
            <details
              key={item.q}
              className="rounded-xl border border-solid border-gray-900/10 bg-white text-left dark:border-white/10 dark:bg-[#181f2e]"
            >
              <summary className={`min-h-11 cursor-pointer rounded-xl p-5 text-lg font-bold ${focusRing}`}>{item.q}</summary>
              <p className="m-0 px-5 pb-5 text-base opacity-80">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>

    {/* The page's yellow field (DESIGN.md, Components): flat yellow, ink type, an ink primary button. */}
    <section className="bg-primary-wopee text-gray-900">
      <div className="container flex flex-col items-center justify-center gap-6 py-16 text-center lg:py-20">
        <h2 className="m-0 text-3xl font-bold text-gray-900 lg:text-4xl">
          Ask your chat whether your app works
        </h2>
        <p className="m-0 text-xl text-gray-900">
          The free plan never expires. No credit card required.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <ButtonPrimary
            label="Start for free"
            href={`${cmdBaseUrl}/login`}
            className="w-60 h-[50px] !bg-gray-900 !border-gray-900 !text-white group-hover:!bg-gray-700 group-hover:!border-gray-700"
            id="cta-chat-clients-footer"
          />
          <Link
            href="https://docs.wopee.io/guides/wopee-mcp/"
            className="font-semibold text-gray-900 underline hover:text-gray-900"
          >
            Read the setup guides &rarr;
          </Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default ChatFromClaudeOrChatGptPage;
