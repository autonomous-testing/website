---
slug: test-web-app-from-claude-or-chatgpt
title: "How to Test a Web App from Claude or ChatGPT"
og_punchline: "Test from the chat."
title_meta: "How to Test a Web App from Claude or ChatGPT"
description: "Connect Wopee.io to Claude or ChatGPT, sign in once and ask in plain words. Tests run in the cloud on your staging URL and the verdict comes back to the chat."
tags: [ai-testing, ai-testing-agents, mcp, claude, chatgpt, test-automation, getting-started]
authors: marcel
draft: true
---

{/* DRAFT for autonomous-testing/backlog#5205. `draft: true` keeps it out of production builds and the share-card generator.
Before publishing: Marcel's OK; the folder date set to the publish date; a hero image; the claude.ai and ChatGPT checks
(autonomous-testing/backlog#5191, #5192) passed; every "TO VERIFY" comment below resolved. */}

You test web apps, and you already have Claude or ChatGPT open all day. You use it to read a user story, draft test cases or explain an error message. What it can't do on its own is open your app, run the tests your team agreed on, and tell you which ones failed.

With Wopee.io's MCP server connected as a connector, it can. You add one URL, sign in once, and ask in plain words: "Is checkout working on staging?" Wopee.io's testing agent runs the tests in the cloud, and the verdict comes back into the same chat.

This guide shows how to set it up in Claude and in ChatGPT, which prompts to start with, and where the limits are.

<!--truncate-->

## Who this is for

- **Testers** who want to run a regression or check a fix without opening another tool.
- **QA leads** who want a straight answer to "what's broken on staging right now?"
- **Test managers** who need a summary of where testing stands, in words they can forward.

You don't need an IDE, a repository or anything installed. If you already work in a coding agent such as Claude Code or Cursor, the [one-prompt setup](/blog/one-prompt-setup/) fits you better.

## What you need

1. **A Wopee.io account and a project.** The free plan never expires. A project holds your app's tests, test plans and run history.
2. **A URL Wopee.io can reach.** Tests run in Wopee.io's cloud, so use your staging environment or the public site. An app on `localhost` can't be reached.
3. **Claude or ChatGPT** on a plan that allows custom connectors (details below).

The connector URL is the same for both:

```text
https://mcp.wopee.io/mcp
```

## Connect Claude

{/* Source: https://claude.com/docs/connectors/custom/add-unlisted and https://support.claude.com/en/articles/11176164 (checked 30 Nov 2026). TO VERIFY on a real account: the dialog layout and the Desktop and mobile behaviour (autonomous-testing/backlog#5191). */}

1. On claude.ai, open **Customize › Connectors**.
2. Select **Add**, then **Add custom connector**.
3. Give it a name, such as Wopee.io, and paste `https://mcp.wopee.io/mcp`.
4. Select **Connect**. A Wopee.io page opens: sign in, pick your project and choose **Read and write**.

That's it. The connector you added on the web also shows up in the Claude desktop and mobile apps.

**Plans.** Claude's Free plan can add one custom connector; Pro and Max can add more. On Team and Enterprise, an owner adds the connector under **Organization settings › Connectors**, and each member then connects and signs in with their own Wopee.io account.

## Connect ChatGPT

{/* Source: https://developers.openai.com/api/docs/guides/custom-mcp-server and https://help.openai.com/en/articles/12584461 (checked 30 Nov 2026). TO VERIFY on a real account: the menu path, which plans see it, and how the confirmation looks (autonomous-testing/backlog#5192). */}

1. On chatgpt.com, open **Plugins**.
2. Select **+**, then **Add custom MCP server**.
3. Paste `https://mcp.wopee.io/mcp`, choose OAuth, and confirm with **I understand and want to continue**.
4. Select **Create as a plugin**, then install it. Sign in on the Wopee.io page, pick your project and choose **Read and write**.
5. In a chat, type `@` and pick Wopee.io.

Adding a custom MCP server works on the web.

**Plans.** OpenAI's help centre lists full MCP support, including tools that change things, for Business and Enterprise/Edu, and read-only access for Pro. Running tests needs write access. On Business and Enterprise, an admin may need to allow custom MCP plugins in the workspace settings. We'll name the plans we've tested here once we've checked them.

## Prompts to start with

Start with a question you'd ask a colleague. Replace the example URL with yours.

- "Is checkout working on staging? Run the checkout tests and tell me what failed."
- "What failed last night, and why? Show the failing step for each test."
- "Here is a user story. Write test cases for its acceptance criteria and add them to my project: *paste the story*"
- "Which tests are failing right now, and which suite and user story does each one belong to?"
- "Summarise where testing stands for my test manager: how many tests we have, how many pass, what fails and what has never run."

When a prompt starts a run, the chat asks you before it starts. In ChatGPT, every tool that changes something needs your confirmation. In Claude, you choose per tool whether it needs approval.
{/* TO VERIFY: Claude's default for our write tools (Needs approval vs Always allow), autonomous-testing/backlog#5191. */}

The full set of ten prompts is on the [Claude and ChatGPT page](/mcp/claude-chatgpt/).
{/* The landing page is unlisted until launch: publish both together. */}

## What makes a good testing prompt

The chat does better with the same details a colleague would need:

- **Where to test.** Name the environment ("on staging"). The tests run against the app URL set in your Wopee.io project, so point the project at your staging or public URL.
- **What to test.** Name the flow, the suite or the user story: "the checkout tests", "the login suite", "story 12".
- **What you want back.** "Tell me what failed", "a summary I can paste into Slack", "one line per failing test with the step".
- **What to do next.** "If something fails, explain whether it looks like a bug in the app or in the test."

If your project has no tests for a flow yet, say so and paste the user story or acceptance criteria. Wopee.io writes test cases from them, adds them to your project, and the chat can run them right after you've reviewed them. Reviewing them before the run is a good habit: the test cases become part of your project, and the same tests run again tomorrow and in CI.

## Reading the results

A run takes a while: the agent opens a real browser, follows each test case and records what it sees. The chat tells you the run has started; ask "How did the run go?" when you want the verdict.
{/* Update once autonomous-testing/backlog#5194 ships: the verdict should come back without a second prompt. */}

Each result says which tests passed and which failed, and for a failure, the step where it went wrong, what was expected and what happened. The run, its steps and screenshots stay in Commander, so you can share them with the developer who picks up the bug.

## Read only or Read and write

When you sign in, Wopee.io asks which access the chat gets:

- **Read only** reads results, failures, test inventory and run history. Good for a test manager who wants summaries.
- **Read and write** can also create tests and start runs. You need it to run tests from the chat.

You can change your mind: disconnect under **More › Settings › MCP Connections** in Commander, or remove the connector in Claude or ChatGPT, and connect again with the other option. The sign-in creates no API key; the chat client holds a token for the project you picked, and disconnecting it in Commander revokes it.

## Limits worth knowing

- **localhost doesn't work.** Wopee.io runs in the cloud and needs a staging or public URL.
- **Runs take a while.** The agent works through each test in a real browser, so ask for the verdict when it's done.
- **Plans.** Claude Free allows one custom connector. On ChatGPT, write access depends on the plan (see above).
- **One project per connection.** The connection works in the project you picked when you signed in.

## Why not let the chat's own browser agent click through the app?

You can, for a one-off look. Wopee.io gives you repeatable tests, run history, screenshots and verdicts you can share, and the same tests run nightly in CI.

## Next steps

- Set it up with the [Claude guide](https://docs.wopee.io/guides/wopee-mcp/claude/) or the [ChatGPT guide](https://docs.wopee.io/guides/wopee-mcp/chatgpt/).
- No project yet? [Start for free](https://cmd.wopee.io/login): the free plan never expires.
- Working in a coding agent instead? See the [Wopee.io MCP server](/mcp/).
