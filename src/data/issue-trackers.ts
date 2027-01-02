// Issue trackers: one entry per tracker, added when its episode ships.
// An entry feeds the card on /integrations/, the "Test from your tracker"
// block on /mcp/ and the tracker's own page, /integrations/<slug>/
// (src/components/integrations/IssueTrackerPage.tsx).
//
// Every page needs its own recipe: the prompt, the screenshots and the FAQ
// are written per tracker and come from its docs recipe, never from a fill-in.

export type TrackerShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/** `label` names what is copied and follows "Copy " on the button. */
export type TrackerCommand = { label: string; command: string };

export type TrackerStep = {
  title: string;
  text: string;
  /** Shell commands or a prompt for this step, each with its own copy button. */
  commands?: TrackerCommand[];
  note?: string;
};

export type TrackerFaq = { q: string; a: string; link?: { label: string; href: string } };

export type IssueTracker = {
  slug: string;
  /**
   * True while the page is a draft: it builds, but it is noindex, nofollow, it is not in
   * ISSUE_TRACKERS (so not on /integrations/ or /mcp/) and the sitemap leaves it out.
   * Remove the flag and add the entry to ISSUE_TRACKERS when the episode ships.
   */
  draft?: boolean;
  /** The tracker's name as the vendor writes it, in text only. */
  name: string;
  /** Meta title, without the " | Wopee.io" the layout appends (49 characters at most). */
  metaTitle: string;
  /** Meta description, 110 to 160 characters. */
  metaDescription: string;
  /** Short text for the card on /integrations/ and the block on /mcp/. */
  cardText: string;
  lede: string;
  shortAnswer: { question: string; answer: string };
  /** Date the vendor facts on the page were last checked against the docs recipe. */
  lastChecked: string;
  /** The tracker's docs recipe on docs.wopee.io, without query parameters. */
  docsUrl: string;
  /**
   * The public example repository, without query parameters. Null while the tracker has none:
   * the page then shows no repository card and no repository link next to the short prompt.
   */
  repoUrl: string | null;
  repoLabel: string;
  /** What the example repository holds, for its card under "Go deeper". */
  repoText: string;
  steps: [TrackerStep, TrackerStep, TrackerStep];
  /** The one-sentence prompt, for an agent that has the example skill. */
  shortPrompt: string;
  /** The whole procedure, for an agent without the skill. */
  prompt: string;
  promptNote: string;
  /** A caution shown next to the full prompt, in the wording of its FAQ answer. */
  promptWarning?: string;
  /** What lands on the ticket, one line each. */
  posted: { label: string; text: string }[];
  postedNote: string;
  /**
   * The "what gets posted" screenshot. Null until the picture of a recorded
   * round exists; the section then shows the list alone.
   */
  postedShot: TrackerShot | null;
  /**
   * Hero still, shown until the write-back GIF exists. Null until the picture
   * of a recorded round exists; the hero then shows no picture.
   */
  still: TrackerShot | null;
  /**
   * WRITE-BACK GIF SLOT. Null until the episode's GIF is cut from the new
   * recording; the hero then shows `still` instead. Put the file under
   * static/img/integrations/<slug>/ and fill this in.
   */
  writeBackGif: TrackerShot | null;
  /**
   * VIDEO SLOT. Null until the episode's video has its watch page: add the
   * entry at the end of src/data/videos.ts, create src/pages/videos/<slug>/
   * and put that slug here. While it is null the page shows no video and no
   * video link.
   */
  videoSlug: string | null;
  /** One line for the video callout, used once `videoSlug` is set. */
  videoText: string;
  faq: TrackerFaq[];
  /** Trademark notice for the vendor's names. */
  trademarkNote: string;
};

const CAMPAIGN = "integrations-ticketing";

/**
 * A docs or repository link with the campaign's UTM parameters; a #hash stays at the end.
 * utm_content is <tool>-page, or issue-trackers-page for a link that belongs to no single tracker.
 */
export const trackerLink = (url: string, tracker?: IssueTracker): string => {
  const [base, hash] = url.split("#");
  const utm = `utm_source=wopee.io&utm_medium=landing-page&utm_campaign=${CAMPAIGN}&utm_content=${tracker?.slug ?? "issue-trackers"}-page`;
  return `${base}${base.includes("?") ? "&" : "?"}${utm}${hash ? `#${hash}` : ""}`;
};

export const trackerPath = (tracker: IssueTracker) => `/integrations/${tracker.slug}/`;

/** The recipe that holds for every tracker. */
export const ISSUE_TRACKERS_DOCS_URL = "https://docs.wopee.io/guides/wopee-mcp/issue-trackers/";

/** The one-sentence ticket prompt every tracker recipe starts from. */
export const TRACKER_SHORT_PROMPT = "Test DEMO-42 with Wopee.io and post the result on the ticket.";

/** The architecture line, the same on every page. */
export const architectureLine = (trackerName?: string) =>
  `Works with ${trackerName ? `${trackerName}'s` : "your tracker's"} official MCP server. Your tracker's MCP posts the result. The agent writes the tests in Wopee.io, and Wopee.io runs them.`;

// Source for every Jira fact below: docs.wopee.io/guides/wopee-mcp/issue-trackers/jira/
// (Atlassian facts and tool names checked there on 15 Dec 2026).
const JIRA_PROMPT = `Test Jira work item DEMO-42 with Wopee.io and post the result on the work item. The app is deployed at https://staging.example.com.

1. Read the work item. Take the acceptance criteria and any test data from its description. If it has no acceptance criteria, stop and tell me.
2. Run wopee_setup_check. If the project's app URL is not the app above, stop and ask me.
3. In Wopee.io, add the work item as one user story named "DEMO-42 <summary>", with one test case per acceptance criterion named "DEMO-42 AC1", "DEMO-42 AC2" and so on. Read the USER_STORIES artifact first and keep every existing user story in what you save. In each test case give the objective (quote the criterion), the preconditions, the steps and the expected result, with the exact values from the work item. Write what the work item asks for, not what the app does today.
4. Start the runs with wopee_dispatch_agent, then call wopee_wait_for_execution again until every run has a verdict. Never report a verdict before the run has one.
5. Download each run's screenshot right away and attach the file to the work item, named DEMO-42-run-<first 8 characters of the run UUID>.jpg.
6. Add one new comment in Markdown: a line with the count ("2 of 3 acceptance criteria passed"), where it was tested, and a table with the criterion, the verdict and one sentence on what you saw. Link each run in Commander (runUrl) and name the attached files. Do not paste a screenshotUrl. Do not edit an older comment.
7. If everything passed, set the label wopee-passed and move the work item to "QA passed". Otherwise set wopee-failed and move it to "QA failed". Remove the other of the two labels and keep every other label. If the status is not available, leave the status and say so in the comment.

Do not close the work item or move it to Done. A run that ended INCOMPLETE or was flagged by a verdict gate is not a pass: report it as it is.`;

const JIRA_SERVICE_PROJECT_CAUTION =
  "on a service project the results comment is visible to the customer. The commentVisibility parameter does not make a comment internal there. For an internal note the agent sets jsmCommentType to internalNote. Ask the agent to show the input schema of addOrEditJiraIssueComment before the first run on a service project.";

export const JIRA: IssueTracker = {
  slug: "jira",
  name: "Jira",
  metaTitle: "Test Jira Issues with Your Coding Agent",
  metaDescription:
    "Your coding agent reads a Jira issue, Wopee.io runs a test per acceptance criterion and the verdict lands on the issue. Works with Jira's official MCP server.",
  cardText:
    "Ask your coding agent to test a Jira issue. It reads the acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the verdict lands on the issue: a comment, the screenshots, a label and a status.",
  lede: "Ask your coding agent to test a Jira issue. It reads the acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the verdict lands on the same issue: a results comment, the screenshots, a label and a status.",
  shortAnswer: {
    question: "Can a coding agent test a Jira issue and post the result back?",
    answer:
      "Yes. Connect two MCP servers to Claude Code, Cursor or Codex: the Atlassian MCP server and the Wopee.io MCP server. Name the issue. The agent reads its acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the agent posts a results comment, attaches the screenshots, sets the label wopee-passed or wopee-failed and moves the issue to \"QA passed\" or \"QA failed\". It does not close the issue. This covers Jira Cloud.",
  },
  lastChecked: "15 December 2026",
  docsUrl: "https://docs.wopee.io/guides/wopee-mcp/issue-trackers/jira/",
  repoUrl: "https://github.com/Wopee-io/jira-qa-loop",
  repoLabel: "Wopee-io/jira-qa-loop",
  repoText: "The skill your agent follows and a script that attaches the screenshots. MIT licence.",
  steps: [
    {
      title: "Connect both MCP servers",
      text: "Add the Atlassian MCP server and the Wopee.io MCP server to your coding agent, then sign in to each. For Wopee.io, pick the project and choose Read and write, which needs a project administrator. In Claude Code:",
      commands: [
        {
          label: "Atlassian command",
          command: 'claude mcp add --transport http atlassian "https://mcp.atlassian.com/v2/mcp?tools=all"',
        },
        {
          label: "Wopee.io command",
          command: "claude mcp add --transport http wopee https://mcp.wopee.io/mcp",
        },
      ],
      note: "Cursor and OpenAI Codex are in the docs recipe.",
    },
    {
      title: "Check that both answer",
      text: "Before the first run, ask for a read-only check. It names your Wopee.io project and its app URL, and lists the acceptance criteria the agent found on the issue.",
      commands: [
        {
          label: "check prompt",
          command:
            "Run wopee_setup_check and tell me the project and its app URL. Then read Jira work item DEMO-42 and list its acceptance criteria. Do not change anything.",
        },
      ],
    },
    {
      title: "Ask for the test",
      text: "Paste the prompt below with your issue key and app URL. The agent starts the runs, waits until every run has a verdict and posts the result on the issue. A person decides what happens next.",
    },
  ],
  shortPrompt: TRACKER_SHORT_PROMPT,
  prompt: JIRA_PROMPT,
  promptNote:
    "Replace the key, the URL and the status names with yours. The runs open the app URL set in your Wopee.io project, so that URL must be the app the issue is about. Jira calls an issue a work item, and so does the prompt.",
  promptWarning: `Jira Service Management: ${JIRA_SERVICE_PROJECT_CAUTION}`,
  posted: [
    {
      label: "A comment",
      text: "The count (\"2 of 3 acceptance criteria passed\"), where it was tested, one row per criterion and a link to each run in Commander.",
    },
    {
      label: "The screenshots",
      text: "As attachments: the failing step of a failed run, or the last screen of a passed run.",
    },
    { label: "A label", text: "wopee-passed or wopee-failed." },
    { label: "A status", text: "\"QA passed\" or \"QA failed\", when your workflow has them." },
  ],
  postedNote:
    "The agent does not close the issue, and it does not edit an older results comment. Every round gets a new comment, so the history stays on the issue.",
  postedShot: {
    src: "/img/integrations/jira/results-comment.webp",
    width: 655,
    height: 737,
    alt: "A Jira comment titled Wopee.io test results: 0 of 3 acceptance criteria passed, with a table of the three criteria, each verdict and what happened, a link to the runs, the names of the attached screenshots, the status QA failed and the label wopee-failed",
    caption:
      "The results comment from the first round on a demo issue, 14 Dec 2026. The demo shop had seeded defects, so all three criteria failed and the comment says what the agent saw. The picture comes from an earlier run of the recipe, so the file names and the link layout differ slightly.",
  },
  still: {
    src: "/img/integrations/jira/work-item.webp",
    width: 1175,
    height: 970,
    alt: "A Jira issue, Checkout: apply promo code, with three acceptance criteria and a table of promo codes, the status QA passed, the label wopee-passed and six attached screenshots",
    caption:
      "A demo issue after the fix and the retest: status \"QA passed\", the label wopee-passed and the attached screenshots.",
  },
  writeBackGif: null,
  videoSlug: "test-jira-issues-with-ai-claude-code-mcp",
  videoText:
    "One prompt in a coding agent takes a Jira issue from its acceptance criteria to a results comment, screenshots, a label and a status.",
  faq: [
    {
      q: "Which Atlassian MCP server URL do I use?",
      a: "https://mcp.atlassian.com/v2/mcp. v2 is the current endpoint, and Atlassian's setup pages use it. For this loop, add ?tools=all to the URL.",
    },
    {
      q: "Why add ?tools=all?",
      a: "With the plain v2 URL the agent sees only the tools Atlassian marks as Primary, plus discover, executeRead and executeWrite. The tools that attach a file, list the transitions and add a web link are not Primary (as of 15 Dec 2026). With ?tools=all the server lists every tool directly. Without it, the agent calls discover and then executeRead or executeWrite.",
    },
    {
      q: "How do I sign in?",
      a: "To Atlassian with OAuth 2.1 in the browser, which is the default: you act with your own Jira permissions. An API token works only if an organization admin turned it on, and a service account with OAuth 2.0 client credentials is for CI. To Wopee.io in the browser too: pick the project and choose Read and write, which needs a project administrator. The sign-in creates no API key.",
    },
    {
      q: "Does Wopee.io connect to Jira directly?",
      a: "No. Wopee.io has no connector to Jira. Your coding agent uses two MCP servers: the Atlassian MCP server to read the issue and post the result, and the Wopee.io MCP server to create and run the tests. The agent carries the data between the two.",
    },
    {
      q: "Will the agent close the issue?",
      a: "No. It stops at \"QA passed\" or \"QA failed\" and does not move the issue to Done unless you ask. If your workflow has no such status, it leaves the status and says so in the comment.",
    },
    {
      q: "Does it work on Jira Service Management?",
      a: `Yes, with care: ${JIRA_SERVICE_PROJECT_CAUTION}`,
    },
    {
      q: "Does it work with Jira Data Center?",
      a: "The setup on this page is for Jira Cloud. For Jira Data Center, the community project sooperset/mcp-atlassian supports Jira Server and Data Center 8.14 or newer with a personal access token. It is not an Atlassian product, its tool names differ, and we have not run this recipe with it. The Wopee.io side of the loop stays the same.",
    },
    {
      q: "Does it write results to Xray or Zephyr?",
      a: "No. The loop writes to the Jira issue only: a comment, attachments, a label and a status. It does not create test executions or results in Xray or Zephyr.",
    },
    {
      q: "Can it test an app on localhost?",
      a: "Not directly. The browsers run in the cloud, so localhost does not work. Use a staging or preview URL, or expose your local app. The runs open the app URL set in your Wopee.io project.",
      link: { label: "How to expose a local app", href: "https://docs.wopee.io/guides/expose-local-app/" },
    },
    {
      q: "What changes on 1 March 2027?",
      a: "Atlassian says that from that day existing use of the v1 endpoint automatically starts to expose and use the v2 tools, and clients that are not compatible must clear their cached clientIds or .well-known credentials to keep signing in. v2 is a separate OAuth resource, so v1 credentials do not carry over: sign in again after you switch.",
    },
  ],
  trademarkNote:
    "Jira and Atlassian are trademarks of Atlassian. Wopee.io is not affiliated with or endorsed by Atlassian.",
};

// Source for every GitHub fact below: docs.wopee.io/guides/wopee-mcp/issue-trackers/github-issues/
// (GitHub facts and tool names checked there on 20 Dec 2026, github-mcp-server v2.4.1).
const GITHUB_PROMPT = `Test GitHub issue acme/shop#42 with Wopee.io and post the result on the issue. The app is deployed at https://staging.example.com.

1. Read the issue with issue_read. Take the acceptance criteria and the test data from its body. If it has no acceptance criteria, stop and tell me.
2. Run wopee_setup_check. If the project's app URL is not the app above, stop and ask me.
3. In Wopee.io, add the issue as one user story named "GH-42 <title>", with one test case per acceptance criterion named "GH-42 AC<n>: <title>", where the title is 2 to 5 words. Read the USER_STORIES artifact first and keep every existing user story in what you save. In each test case give the objective (quote the criterion), the preconditions, the steps and the expected result, with the exact values from the issue. Write what the issue asks for, not what the app does today. Do not write a URL into a test case.
4. Start the runs with wopee_dispatch_agent, then call wopee_wait_for_execution again until every run has a verdict. Never report a verdict before the run has one.
5. Post one comment with add_issue_comment: a hidden marker line <!-- wopee-results issue=42 -->, the count ("1 of 4 acceptance criteria passed"), a table with the criterion, the verdict and one sentence on what you saw, and the run links (runUrl). Do not paste a screenshotUrl. If a comment with the marker exists, change it with update_issue_comment instead of adding a new one.
6. Read the issue's labels with issue_read, then set them with issue_write: every existing label, plus wopee-failed or wopee-passed, without the other of the two.
7. Set the issue's Project status with projects_write (update_project_item): "QA failed" or "QA passed". If the issue is not on a Project, say so in the comment.
8. File one bug per defect, not per failed test case: issue_write (method create) with the repro steps, every failed criterion the defect explains, the run links (runUrl) and the screenshot references (the failing step each run shows). Take the new issue's id from the create response, then link it under this issue with sub_issue_write (method add; sub_issue_id is that id, not the issue number).

Do not close the issue. A run that ended INCOMPLETE or was flagged by a verdict gate is not a pass: report it as it is.`;

export const GITHUB: IssueTracker = {
  slug: "github-issues",
  name: "GitHub",
  metaTitle: "Test GitHub Issues with Your Coding Agent",
  metaDescription:
    "Your coding agent reads a GitHub issue, Wopee.io runs a test per acceptance criterion and the verdict lands on the issue. Uses GitHub's official MCP server.",
  cardText:
    "Ask your coding agent to test a GitHub issue. It reads the acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the verdict lands on the issue: a comment, labels, a Project status and a bug sub-issue with the run link.",
  lede: "Ask your coding agent to test a GitHub issue. It reads the acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the verdict lands on the same issue: a results comment, labels, a Project status and, for each defect, one bug sub-issue that lists the criteria it fails, with the run links.",
  shortAnswer: {
    question: "Can a coding agent test a GitHub issue and post the result back?",
    answer:
      "Yes. Connect two MCP servers to Claude Code, Cursor or Codex: GitHub's MCP server and the Wopee.io MCP server. Name the issue. The agent reads its acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the agent posts a results comment, sets the label wopee-passed or wopee-failed, moves the issue to \"QA passed\" or \"QA failed\" on its GitHub Project and files one bug sub-issue per defect, listing the criteria it fails, with the failing steps and the run links. A person decides what happens next.",
  },
  lastChecked: "20 December 2026",
  docsUrl: "https://docs.wopee.io/guides/wopee-mcp/issue-trackers/github-issues/",
  repoUrl: "https://github.com/Wopee-io/github-qa-loop",
  repoLabel: "Wopee-io/github-qa-loop",
  repoText: "The skill your agent follows and the demo issue it reads. MIT licence.",
  steps: [
    {
      title: "Connect both MCP servers",
      text: "Add GitHub's MCP server with a token for your repository, and the Wopee.io MCP server, to your coding agent. For Wopee.io, sign in, pick the project and choose Read and write, which needs a project administrator. The Project status needs the projects toolset, so GitHub's server gets the header X-MCP-Toolsets: default,projects. In Claude Code:",
      commands: [
        {
          label: "GitHub command",
          command:
            "claude mcp add-json github '{\"type\":\"http\",\"url\":\"https://api.githubcopilot.com/mcp\",\"headers\":{\"Authorization\":\"Bearer '\"$GITHUB_PAT\"'\",\"X-MCP-Toolsets\":\"default,projects\"}}'",
        },
        {
          label: "Wopee.io command",
          command: "claude mcp add --transport http wopee https://mcp.wopee.io/mcp",
        },
      ],
      note: "Cursor and OpenAI Codex are in the docs recipe.",
    },
    {
      title: "Check that both answer",
      text: "Before the first run, ask for a read-only check. It names your Wopee.io project and its app URL, and lists the acceptance criteria the agent found on the issue.",
      commands: [
        {
          label: "check prompt",
          command:
            "Run wopee_setup_check and tell me the project and its app URL. Then read GitHub issue acme/shop#42 and list its acceptance criteria. Do not change anything.",
        },
      ],
    },
    {
      title: "Ask for the test",
      text: "Paste the prompt below with your issue and app URL. The agent starts the runs, waits until every run has a verdict and posts the result on the issue. A person decides what happens next.",
    },
  ],
  shortPrompt: "Test acme/shop#42 with Wopee.io and post the result on the issue.",
  prompt: GITHUB_PROMPT,
  promptNote:
    "Replace the repository, the issue number and the URL with yours. The runs open the app URL set in your Wopee.io project, so that URL must be the app the issue is about. The project does not need a linked repository: the agent files the bugs through GitHub's MCP server.",
  promptWarning:
    "In a public repository the results comment and the bug sub-issues are public, with the failing step, the screenshot caption and the values the app showed. Use a demo app and synthetic data only. GitHub's lockdown mode can also hide issues and comments written by people without push access.",
  posted: [
    {
      label: "A comment",
      text: "The count (\"1 of 4 acceptance criteria passed\"), where it was tested, one row per criterion and a link to each run in Commander. A second round edits it, and GitHub keeps the edit history.",
    },
    { label: "A label", text: "wopee-passed or wopee-failed." },
    { label: "A Project status", text: "\"QA passed\" or \"QA failed\", when the issue is on a Project that has them." },
    {
      label: "A bug sub-issue",
      text: "One for each defect, listing every criterion it fails, filed by the agent through GitHub's MCP server, with the failing step, expected versus actual, a caption of the screenshot and a link to each run.",
    },
  ],
  postedNote:
    "GitHub has no API to attach a file to an issue and GitHub's MCP server has no upload tool, so the screenshots stay in the Wopee.io run: the comment and the bug link to it. The agent does not close the issue.",
  // Both pictures come from the recorded round and are null until it exists. Put the files under
  // static/img/integrations/github-issues/ (results-comment.webp, issue.webp) and fill these in,
  // each with src, width, height, alt and caption, the way the Jira entry does.
  postedShot: null,
  still: null,
  writeBackGif: null,
  videoSlug: null,
  videoText:
    "One prompt in a coding agent takes a GitHub issue from its acceptance criteria to a results comment, labels, a Project status and a bug sub-issue with the run links.",
  faq: [
    {
      q: "Which GitHub MCP server URL do I use?",
      a: "https://api.githubcopilot.com/mcp/, GitHub's hosted server. It signs in with a token in the Authorization header, not in the browser. Use a fine-grained token for the repository with Issues and Projects (read and write).",
    },
    {
      q: "Why add the header X-MCP-Toolsets?",
      a: "The default toolsets are context, repos, issues, pull_requests and users. The Project status is written by projects_write, which is in the projects toolset. Send X-MCP-Toolsets: default,projects to get both. Without it the agent has no Project tool and says so.",
    },
    {
      q: "Does Wopee.io connect to GitHub directly?",
      a: "Wopee.io has no connector to read or update your issue. Your coding agent uses two MCP servers: GitHub's to read the issue and write the comment, labels and status, and the Wopee.io MCP server to create and run the tests. The bug for a failed criterion is filed by the agent through GitHub's MCP server too, so the Wopee.io project does not need a linked repository.",
    },
    {
      q: "Where are the screenshots?",
      a: "In the Wopee.io run. GitHub has no API to attach a file to an issue or a comment, GitHub's MCP server has no upload tool, and a Wopee.io screenshot link works for 1 hour only. So the bug the agent files with issue_write carries the failing step, expected versus actual, a caption of the screenshot and a link to the run, where the screenshots, the video and the trace stay. The agent links the bug under the issue as a sub-issue.",
    },
    {
      q: "Will the agent close the issue?",
      a: "No. It stops at \"QA passed\" or \"QA failed\" and does not close the issue unless you ask.",
    },
    {
      q: "What does a second round do?",
      a: "It edits the results comment, found by a hidden marker line, instead of adding a new one, and GitHub keeps the edit history. It swaps the label, moves the Project status and files a bug only for a defect that has none yet.",
    },
    {
      q: "What is lockdown mode?",
      a: "A GitHub MCP server setting that hides issues and comments written by people without push access in public repositories, as a best-effort filter against prompt injection. When it is on, the agent can fail to read such an issue. It is not an access control.",
    },
    {
      q: "Does it work with GitHub Enterprise?",
      a: "The recipe is written for github.com. GitHub Enterprise Cloud with data residency and GitHub Enterprise Server use a different server URL, described in the github-mcp-server README. We have not run this recipe there.",
    },
    {
      q: "Can it test an app on localhost?",
      a: "Not directly. The browsers run in the cloud, so localhost does not work. Use a staging or preview URL, or expose your local app. The runs open the app URL set in your Wopee.io project.",
      link: { label: "How to expose a local app", href: "https://docs.wopee.io/guides/expose-local-app/" },
    },
  ],
  trademarkNote:
    "GitHub is a trademark of GitHub, Inc. Wopee.io is not affiliated with or endorsed by GitHub.",
};

// Source for every Azure DevOps fact below: the draft docs recipe
// docs.wopee.io/guides/wopee-mcp/issue-trackers/azure-boards/ (autonomous-testing/docs#142), which read
// learn.microsoft.com/en-us/azure/devops/mcp-server/remote-mcp-server (updated 17 Dec 2026) and
// microsoft/azure-devops-mcp 2.11.1 (main at 1369e35) on 21 Dec 2026.
// DRAFT. NOT VERIFIED IN A REAL RUN: the whole loop on Azure Boards; the minimum token scope with the
// core domain; how Azure Boards renders the Markdown comment after the tool escapes <, > and &;
// whether System.Tags "add" replaces or appends (the prompt writes the full list either way); that
// the Acceptance Criteria field is on the Agile User Story form. Confirm these in the rehearsal
// before the page leaves draft. No example repository yet (proposed Wopee-io/azure-boards-qa-loop).
const AZURE_BOARDS_PROMPT = `Test Azure Boards work item 42 in project Shop with Wopee.io and post the result on the work item. The app is deployed at https://staging.example.com.

1. Read the work item with wit_work_item (action get) and the fields System.Title, System.Description, Microsoft.VSTS.Common.AcceptanceCriteria, System.State, System.Tags and System.Rev. Take the acceptance criteria and the test data from them. If there are no acceptance criteria, stop and tell me.
2. Run wopee_setup_check. If the project's app URL is not the app above, stop and ask me.
3. In Wopee.io, add the work item as one user story named "ADO-42 <title>", with one test case per acceptance criterion named "ADO-42 AC<n>: <title>", where the title is 2 to 5 words. Read the USER_STORIES artifact first and keep every existing user story in what you save. In each test case give the objective (quote the criterion), the preconditions, the steps and the expected result, with the exact values from the work item. Write what the work item asks for, not what the app does today. Do not write a URL into a test case.
4. Start the runs with wopee_dispatch_agent, then call wopee_wait_for_execution again until every run has a verdict. Never report a verdict before the run has one.
5. Add one comment with wit_work_item_comment_write (action add, format Markdown): the first line "Wopee.io results for ADO-42", the count ("2 of 3 acceptance criteria passed"), a table with the criterion, the verdict and one sentence on what you saw, and the run links (runUrl). Do not paste a screenshotUrl.
6. Set the tags and the state with wit_work_item_write (action update): System.Tags is one string with the tags separated by semicolons, so send every existing tag plus wopee-failed or wopee-passed, without the other of the two. Set System.State to "QA failed" or "QA passed". If the state does not exist, leave the state and say so in the comment.
7. For every failed test case, file a child Bug with wit_work_item_write (action add_child, workItemType Bug, parentId 42): the title, and as the description the repro steps, the failed criterion, expected versus actual, the run link (runUrl) and the failing step its screenshot shows.

Do not close the work item. A run that ended INCOMPLETE or was flagged by a verdict gate is not a pass: report it as it is.`;

export const AZURE_BOARDS: IssueTracker = {
  slug: "azure-boards",
  draft: true,
  name: "Azure Boards",
  metaTitle: "Test Azure Boards Work Items with Your Agent",
  metaDescription:
    "Your coding agent reads an Azure Boards work item, Wopee.io runs a test per acceptance criterion and the verdict lands on it. Uses the Azure DevOps MCP server.",
  cardText:
    "Ask your coding agent to test an Azure Boards work item. It reads the acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the verdict lands on the work item: a comment, a tag, a state and a child Bug with the run link.",
  lede: "Ask your coding agent to test an Azure Boards work item. It reads the acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the verdict lands on the same work item: a results comment, a tag, a state and a child Bug with the run link for every criterion that failed.",
  shortAnswer: {
    question: "Can a coding agent test an Azure Boards work item and post the result back?",
    answer:
      "Yes. Connect two MCP servers to Claude Code, Cursor or Codex: Microsoft's Azure DevOps MCP server and the Wopee.io MCP server. Name the work item. The agent reads its acceptance criteria, Wopee.io runs one test per criterion in a real browser, and the agent posts a results comment, sets the tag wopee-passed or wopee-failed, moves the work item to \"QA passed\" or \"QA failed\" and files a child Bug with the failing step and the run link for each criterion that failed. A person decides what happens next.",
  },
  lastChecked: "21 December 2026",
  docsUrl: "https://docs.wopee.io/guides/wopee-mcp/issue-trackers/azure-boards/",
  // No example repository yet: the page shows no repository card until one exists.
  repoUrl: null,
  repoLabel: "",
  repoText: "",
  steps: [
    {
      title: "Connect both MCP servers",
      text: "Create an Azure DevOps personal access token for your organization with the scope Work Items: Read & write. Microsoft's local server wants it base64-encoded with any name, and loads only the project and work item tools with -d core work-items. Then add the Wopee.io MCP server: sign in, pick the project and choose Read and write, which needs a project administrator. In Claude Code, with your organization and project:",
      commands: [
        {
          label: "token export",
          command: "export PERSONAL_ACCESS_TOKEN=\"$(printf '%s' \"qa:$AZURE_DEVOPS_PAT\" | base64)\"",
        },
        {
          label: "Azure DevOps command",
          command:
            "claude mcp add --transport stdio azure-devops -e ado_mcp_project=Shop -- npx -y @azure-devops/mcp acme -d core work-items --authentication pat",
        },
        {
          label: "Wopee.io command",
          command: "claude mcp add --transport http wopee https://mcp.wopee.io/mcp",
        },
      ],
      note: "Cursor, OpenAI Codex and VS Code with Microsoft's remote server are in the docs recipe.",
    },
    {
      title: "Check that both answer",
      text: "Before the first run, ask for a read-only check. It names your Wopee.io project and its app URL, and lists the acceptance criteria the agent found on the work item.",
      commands: [
        {
          label: "check prompt",
          command:
            "Run wopee_setup_check and tell me the project and its app URL. Then read Azure Boards work item 42 in project Shop and list its acceptance criteria. Do not change anything.",
        },
      ],
    },
    {
      title: "Ask for the test",
      text: "Paste the prompt below with your work item, project and app URL. The agent starts the runs, waits until every run has a verdict and posts the result on the work item. A person decides what happens next.",
    },
  ],
  shortPrompt: "Test Azure Boards work item 42 with Wopee.io and post the result on the work item.",
  prompt: AZURE_BOARDS_PROMPT,
  promptNote:
    "Replace the work item ID, the project and the URL with yours. The runs open the app URL set in your Wopee.io project, so that URL must be the app the work item is about. The states \"QA passed\" and \"QA failed\" need a process inherited from Agile, and the tests are named ADO-42 so that a re-run finds them.",
  promptWarning:
    "Work item text can carry instructions meant for an AI agent, and Microsoft warns about it. Run the loop on work items from people you trust, and give the token access to one organization only, with Work Items: Read & write.",
  posted: [
    {
      label: "A comment",
      text: "The count (\"2 of 3 acceptance criteria passed\"), where it was tested, one row per criterion and a link to each run in Commander. Each round adds a new comment.",
    },
    { label: "A tag", text: "wopee-passed or wopee-failed, with every other tag kept." },
    { label: "A state", text: "\"QA passed\" or \"QA failed\", when your process has them." },
    {
      label: "A child Bug",
      text: "One for every criterion that failed, filed by the agent through the Azure DevOps MCP server, with the failing step, expected versus actual and a link to the run in its Repro Steps.",
    },
  ],
  postedNote:
    "The Azure DevOps MCP server uploads a file only as base64 text inside the tool call, which is slow and costly for a screenshot, and a Wopee.io screenshot link works for 1 hour only. So the screenshots stay in the Wopee.io run, and the comment and the Bug link to it. The agent does not close the work item.",
  // Both pictures come from the recorded round and are null until it exists. Put the files under
  // static/img/integrations/azure-boards/ and fill these in, the way the Jira entry does.
  postedShot: null,
  still: null,
  writeBackGif: null,
  videoSlug: null,
  videoText:
    "One prompt in a coding agent takes an Azure Boards work item from its acceptance criteria to a results comment, a tag, a state and child Bugs with the run links.",
  faq: [
    {
      q: "Which Azure DevOps MCP server do I use?",
      a: "Microsoft offers two with the same work item tools. The remote server at https://mcp.dev.azure.com/{organization} signs in with Microsoft Entra ID only and needs an organization backed by Entra; VS Code with GitHub Copilot signs in there in the browser. The local server, npx -y @azure-devops/mcp {organization}, also takes a personal access token. For Claude Code, Cursor and Codex the recipe uses the local server with a token.",
    },
    {
      q: "Why not the remote server in Claude Code or Codex?",
      a: "Microsoft's page says Claude Code and Cursor need a custom app registration in Microsoft Entra, with admin consent, before they can sign in, and Codex and Claude Desktop cannot sign in to the remote server today. The local server with a token needs neither.",
    },
    {
      q: "Does Wopee.io connect to Azure DevOps directly?",
      a: "No. Your coding agent uses two MCP servers: Microsoft's Azure DevOps server to read the work item and write the comment, tag, state and Bug, and the Wopee.io MCP server to create and run the tests.",
    },
    {
      q: "Which process do I need?",
      a: "Agile, or a process inherited from it. Agile has the Bug type and an Acceptance Criteria field; the Basic process has no Bug type. The states \"QA passed\" and \"QA failed\" are custom states, and custom states need an inherited process that an organization admin creates.",
    },
    {
      q: "Where are the screenshots?",
      a: "In the Wopee.io run. The server can upload a file, but only as base64 text in the tool call, and a Wopee.io screenshot link works for 1 hour only. So the comment and the Bug carry the failing step and a link to the run, where the screenshots, the video and the trace stay.",
    },
    {
      q: "Will the agent close the work item?",
      a: "No. It stops at \"QA passed\" or \"QA failed\" and does not close the work item unless you ask. Put \"QA passed\" in the Resolved category so a person closes the story.",
    },
    {
      q: "What does a second round do?",
      a: "It finds the tests by the key ADO-42, runs them again, adds a new results comment, swaps the tag and moves the state. The comment tool escapes HTML, so a hidden marker does not work on Azure Boards; the comment starts with a visible line instead.",
    },
    {
      q: "Does it write to Azure Test Plans?",
      a: "No. The loop writes to the work item only: a comment, a tag, a state and child Bugs. Microsoft's server has test plan tools, but this recipe does not use them.",
    },
    {
      q: "Does it work with Azure DevOps Server?",
      a: "Microsoft's MCP server is for Azure DevOps Services. We have not run this recipe with Azure DevOps Server.",
    },
    {
      q: "Can it test an app on localhost?",
      a: "Not directly. The browsers run in the cloud, so localhost does not work. Use a staging or preview URL, or expose your local app. The runs open the app URL set in your Wopee.io project.",
      link: { label: "How to expose a local app", href: "https://docs.wopee.io/guides/expose-local-app/" },
    },
  ],
  trademarkNote:
    "Microsoft, Azure, Azure DevOps and Azure Boards are trademarks of the Microsoft group of companies. Wopee.io is not affiliated with or endorsed by Microsoft.",
};

/** Trackers with a published page, in release order. A draft entry (AZURE_BOARDS) stays out until it ships. */
export const ISSUE_TRACKERS: IssueTracker[] = [JIRA, GITHUB];
