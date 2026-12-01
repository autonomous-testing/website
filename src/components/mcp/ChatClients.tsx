import React from "react";
import Link from "@docusaurus/Link";
import { SiOpenai } from "@icons-pack/react-simple-icons";

import { CopyButton } from "@site/src/components/ui/CopyPrompt";
import { agentSetupLinkClass } from "@site/src/components/agent-setup/AgentSetupCard";

export const CONNECTOR_URL = "https://mcp.wopee.io/mcp";

// Claude's mark (simple-icons "claude", single path), shared with the client tiles on /mcp.
export const CLAUDE_PATH =
  "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z";

export const ClaudeMark = ({ size = 26 }: { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
    <path d={CLAUDE_PATH} />
  </svg>
);

/**
 * The two chat clients. `verified` stays false until the client passes its end-to-end check
 * (autonomous-testing/backlog#5191 for Claude, #5192 for ChatGPT); while false, the card says so.
 */
export const CHAT_CLIENTS = [
  {
    id: "claude",
    name: "Claude",
    where: "claude.ai on the web",
    steps: "Plugins › Add › Add custom connector, name it Wopee.io, then paste the URL.",
    guide: "https://docs.wopee.io/guides/wopee-mcp/claude/",
    icon: <ClaudeMark />,
    verified: true,
  },
  {
    id: "chatgpt",
    name: "ChatGPT",
    where: "chatgpt.com on the web",
    steps:
      "Plugins › Add › Add custom MCP server, paste the URL, then under Advanced OAuth settings set Registration method to Dynamic Client Registration (DCR).",
    guide: "https://docs.wopee.io/guides/wopee-mcp/chatgpt/",
    icon: <SiOpenai size={26} aria-hidden="true" />,
    verified: true,
  },
];

export const ChatClientCard = ({
  client,
  placement,
}: {
  client: (typeof CHAT_CLIENTS)[number];
  placement: string;
}) => (
  <li className="flex flex-col gap-4 rounded-2xl border border-solid border-gray-900/10 bg-white p-5 text-left sm:p-6 dark:border-white/10 dark:bg-[#181f2e]">
    <div className="flex items-center gap-4">
      <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[10px] bg-gray-100 text-gray-900 dark:bg-white/10 dark:text-white">
        {client.icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xl font-bold">{client.name}</span>
        <span className="block text-sm opacity-70">{client.where}</span>
      </span>
      {!client.verified && (
        <span className="ml-auto self-start whitespace-nowrap rounded-full border border-solid border-gray-900/15 px-2.5 py-1 text-xs font-medium text-gray-700 dark:border-white/20 dark:text-gray-300">
          Being verified
        </span>
      )}
    </div>
    <p className="m-0 text-base opacity-80">{client.steps}</p>
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap rounded-lg !border-0 bg-gray-100 px-3 py-2.5 font-mono text-sm text-gray-900 dark:bg-white/10 dark:text-white">
        {CONNECTOR_URL}
      </code>
      <CopyButton text={CONNECTOR_URL} label="Copy URL" id={`copy-connector-${client.id}-${placement}`} />
    </div>
    <p className="m-0 text-sm opacity-70">
      Sign in once and choose <strong>Read and write</strong> to run tests. Read only reads results.
    </p>
    <Link href={client.guide} className={agentSetupLinkClass}>
      {client.name} setup guide &rarr;
    </Link>
  </li>
);

export const ChatClientCards = ({ placement }: { placement: string }) => (
  <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 lg:grid-cols-2">
    {CHAT_CLIENTS.map((client) => (
      <ChatClientCard key={client.id} client={client} placement={placement} />
    ))}
  </ul>
);

/** Ten copy-ready prompts for testers and test managers (autonomous-testing/backlog#5204). */
export const PROMPT_PACK: { audience: string; prompts: string[] }[] = [
  {
    audience: "For testers",
    prompts: [
      "Is checkout working on staging? Run the checkout tests and tell me what failed.",
      "Here is a user story. Write test cases for its acceptance criteria and add them to my project: <paste the story>",
      "What failed last night, and why? Show the failing step for each test.",
      "Run the smoke tests and give me a pass/fail summary I can paste into Slack.",
      "Re-run the tests that failed in the last run and tell me whether they pass now.",
      "Explain this failure in plain words and tell me whether it looks like a bug in the app or in the test.",
    ],
  },
  {
    audience: "For test managers",
    prompts: [
      "Which tests are failing right now, and which suite and user story does each one belong to?",
      "Which tests have never been run? List them by suite.",
      "Which user stories in my project have no test cases yet?",
      "Summarise where testing stands for my test manager: how many tests we have, how many pass, what fails and what has never run.",
    ],
  },
];
