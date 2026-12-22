---
slug: github-issue-verified-mcp
title: 'The agent files the bug: testing GitHub issues with two MCP servers'
og_punchline: 'The issue gets the evidence.'
title_meta: 'Test GitHub Issues with AI: GitHub MCP + Wopee.io MCP'
description: "A coding agent reads a GitHub issue through GitHub's MCP server, Wopee.io tests each acceptance criterion in a real browser, and the result goes back on the issue: a comment, labels, a Project status and a bug filed as a sub-issue."
tags: [ai-testing, ai-testing-agents, mcp, github, test-automation, getting-started]
image: ./hero.webp
authors: marcel
---

import VideoBlock from "@site/src/components/learn/VideoBlock";

An issue is closed on a green check or a "looks fine". If its acceptance criteria are a numbered checklist, they can be tested instead. A coding agent reads the GitHub issue through GitHub's MCP server, Wopee.io tests each acceptance criterion in a real browser, and the result goes back on the same issue: a results comment, labels, a Project status and, for a failure, a bug filed as a sub-issue with the evidence. A person still closes the issue.

This post shows the loop on one issue, the two MCP servers behind it, the six GitHub tools that do the work, and the limits.

<!--truncate-->

## What "verified by an agent" means here

The agent does not decide that an issue is done. It does the part that gets skipped under time pressure: it checks every acceptance criterion against the running app and leaves the evidence on the issue, where the team already looks.

- **In:** a GitHub issue with numbered acceptance criteria, and an app the test browsers can reach.
- **Out:** a results comment with one row per criterion, the label `wopee-passed` or `wopee-failed`, the Project status "QA passed" or "QA failed", and one bug as a sub-issue for the defect, listing every criterion it fails.
- **Still yours:** the decision to close the issue.

## Two MCP servers, one coding agent

| Server              | What the agent uses it for                                                                                              |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| GitHub MCP server   | Read the issue. Post and edit the comment, set the labels, move the Project status, file and link the bug               |
| Wopee.io MCP server | Write one test case per acceptance criterion, start the runs in a real browser, wait for the verdicts and the run links |

Wopee.io has no connector to GitHub. It works with GitHub's official MCP server: the coding agent (Codex, Claude Code or Cursor) carries the data between the two. The agent writes the tests in Wopee.io, Wopee.io runs them, and GitHub's MCP server posts the result.

The setup for each agent is in the [GitHub Issues recipe in the docs](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/github-issues/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=github-blog).

## The issue

The demo issue is "Checkout: expired promo code is still accepted", for FoodDash, our demo food delivery shop. It is a bug report with steps to reproduce, four acceptance criteria and a table of test data:

1. Entering SUMMER15 shows "This code has expired".
2. The order total stays $17.44 after SUMMER15 is entered.
3. FREESHIP still applies: a "Promo FREESHIP -$2.99" line appears, the service fee stays $1.50 and the total becomes $14.45.
4. No promo line appears in the order summary for SUMMER15.

The issue says that SUMMER15 expired on 30 Nov, and the test data says what each code should do. SUMMER15 is expired and must be refused with "This code has expired". FREESHIP is valid: the summary shows "Promo FREESHIP -$2.99" and the $17.44 total becomes $14.45.

![GitHub issue #11 "Checkout: expired promo code is still accepted" with steps to reproduce, four acceptance criteria and a test data table](./issue.webp)

## The prompt

With the skill from the [example repository](https://github.com/Wopee-io/github-qa-loop) saved in your project, the prompt is one sentence:

```text
Test Wopee-io/github-qa-loop#11 with Wopee.io and post the result on the issue.
```

For the run in this post I pasted the full prompt instead, so you can see what the agent is told.

Without a skill, you paste the procedure as eight steps. The full text is in the [docs](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/github-issues/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=github-blog#the-prompt). Three of its lines do most of the work:

- **"If it has no acceptance criteria, stop and tell me."** The agent tests what the issue states. It does not invent criteria.
- **"Write what the issue asks for, not what the app does today."** A test copied from the app's current behaviour passes on a bug.
- **"Do not close the issue."** The agent stops at a QA status.

## What happens, tool by tool

GitHub tool names are the ones in the server's README as of 21 Dec 2026. GitHub changes them, so check the docs page when something does not match.

| Step | Server   | Tool                                                                           | What happens                                                                                                |
| ---- | -------- | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| 1    | GitHub   | `issue_read`                                                                   | Reads the issue with its acceptance criteria and test data                                                  |
| 2    | Wopee.io | `wopee_setup_check`                                                            | Names the project and the app it tests. The agent stops if that is another app                              |
| 3    | Wopee.io | `wopee_fetch_analysis_suites`, `wopee_fetch_artifact`, `wopee_update_artifact` | Adds the issue as one user story with one test case per criterion, named "GH-11 AC1", "GH-11 AC2" and so on |
| 4    | Wopee.io | `wopee_dispatch_agent`, then `wopee_wait_for_execution`                        | Starts one run per test case and waits until every run has a verdict                                        |
| 5    | GitHub   | `add_issue_comment`                                                            | Posts the results comment, with a hidden marker line                                                        |
| 6    | GitHub   | `update_issue_comment`                                                         | On a re-test, edits that comment instead of adding a second one                                             |
| 7    | GitHub   | `issue_read`, then `issue_write`                                               | Reads the labels, then sets the full list                                                                   |
| 8    | GitHub   | `projects_write`                                                               | Finds the Project with `projects_list`, then sets the issue's status to "QA passed" or "QA failed"          |
| 9    | GitHub   | `issue_write` (method create), then `sub_issue_write`                          | Files one bug per defect, listing the criteria it fails, and links it under the issue                       |

Three details are easy to miss:

- **Labels are one list.** `issue_write` replaces the whole label list. The agent reads the current labels and sends the full list back, or the issue loses its other labels.
- **Projects is an opt-in.** The `projects` toolset is not in the server's default set (as of 21 Dec 2026), so the connection needs the `X-MCP-Toolsets` header with `projects` in it. Without it the agent cannot move the status on the board.
- **`sub_issue_id` is the bug's id, not its number.** The agent takes the id from the `issue_write` response for the bug it just filed.

## What lands on the issue

The demo app runs with one seeded defect switched on: the expired code is accepted. The first round ends like this on the issue:

```markdown
**1 of 4 acceptance criteria passed** · Wopee.io
```

![Results comment on the issue: 1 of 4 acceptance criteria passed, with one row per criterion and a run link in each row](./results-comment.webp)

- **AC1 failed.** SUMMER15 should be refused with "This code has expired". Checkout accepted it without the message.
- **AC2 failed.** The total should stay $17.44. It went to $15.50 (a $1.94 discount).
- **AC3 passed.** FREESHIP still takes the $2.99 delivery fee off, the service fee stays $1.50: the total is $14.45.
- **AC4 failed.** A "Promo SUMMER15" line appears in the order summary.

Around the comment, the issue gets three more things:

- the label `wopee-failed`, next to the label it already had;
- the Project status "QA failed";
- one bug for the defect, filed as a sub-issue: "Checkout accepts expired SUMMER15 and reduces the total from $17.44 to $15.50". It lists the three failed criteria with the repro steps, the run links and the screenshot references.

![The issue sidebar with the labels demo and wopee-failed and the Project status QA failed](./labels-and-status.webp)

![The bug "Checkout accepts expired SUMMER15 and reduces the total from $17.44 to $15.50" listed as a sub-issue](./bug-sub-issue.webp)

Every row in the comment links its run in Commander. The three failed rows open the same run view, so each link carries the test ID.

A check that asks "does the page load?" passes on this bug, and so does a check that asks "is the code accepted?". A test written from the acceptance criterion reads the message and the total, and fails.

## A re-test edits the comment

After the fix is deployed, you ask for a re-test. In the demo, the "fix" was a switch to the build without the seeded defect. With the skill, the prompt is one sentence again:

```text
Re-test GitHub issue Wopee-io/github-qa-loop#11 with Wopee.io and post the result on the issue.
```

The agent finds the tests by the key in their names and runs them again. It looks for the comment that carries its hidden marker line and edits it with `update_issue_comment`, so the issue keeps one results comment that always shows the latest round. In the demo the re-test ends with 4 of 4, the label `wopee-passed` and the status "QA passed". There it stops: the issue and the bug sub-issue stay open until a person closes them.

![The same comment after the re-test: 4 of 4 acceptance criteria passed](./retest-comment.webp)

The marker is a convention in the comment text, not a feature of GitHub. Anyone who can edit the comment can remove it, and then the next round adds a new comment. That is a limit to know, not a security boundary.

## A pass has to be confirmed

Wopee.io checks its own agent's result against what the run recorded. A run that this check flags is reported on the issue as "not confirmed", and it does not count as passed: the issue gets `wopee-failed` and "QA failed" until a person has looked at the run. The same goes for a run that could not prove a result.

That makes the loop stricter than a green tick, and it means a re-test does not always end with every criterion passed. When a row says "not confirmed", open the run link, read the screenshot and decide.

## Setup in four lines

1. Create a fine-grained token for the repository with Issues and Projects read and write. Keep it in an environment variable. It never goes into a config file that is shown on screen or committed.
2. Connect GitHub's server to your coding agent with the token from that variable and the `X-MCP-Toolsets` header that includes `projects`. For Codex, the command is in the docs; Claude Code and Cursor have their own lines there.
3. Connect the Wopee.io MCP server with write access, so the agent can create tests and run them.
4. Check with `/mcp` (or your agent's equivalent) that both servers are connected.

GitHub's server can also run read-only, which offers no write tools. Its lockdown mode limits content from public repositories to authors with push access; GitHub calls it a best-effort content filter, not an authorization boundary. This recipe needs write access, because posting the result is the point.

## What the agent does not do

- **It does not close the issue.** The prompt says so, and the loop ends at a QA status.
- **It does not count a run it cannot confirm.** Such a run is "not confirmed", and the issue says so.
- **It does not invent criteria.** An issue without acceptance criteria makes the agent stop and say so.

## Limits

- **One environment per project.** Runs open the app URL of your Wopee.io project. The prompt cannot point a run somewhere else.
- **The app has to be reachable from the internet.** The browsers run in Wopee.io's cloud, so `localhost` does not work without a tunnel.
- **Acceptance criteria are required.** An issue without them gives the agent nothing to verify against.
- **Screenshots stay in the run.** GitHub's server has no tool for uploading a file to an issue, and a Wopee.io screenshot link stops working after an hour. The bug names the failing step and the screenshot number (for example "Step 4, screenshot #10") and links the run, where the screenshot is.
- **GitHub.com.** The recipe was run on github.com only.
- **Runs use steps from your Wopee.io plan.**

## Try it on your own issue

1. Connect both MCP servers to your coding agent: [the GitHub Issues recipe](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/github-issues/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=github-blog).
2. Pick an issue with clear acceptance criteria and an app on a staging URL.
3. Paste the prompt, or add the skill from [Wopee-io/github-qa-loop](https://github.com/Wopee-io/github-qa-loop).

Wopee.io has a free plan with no credit card: [see the plans](/pricing/). The same recipe for other trackers is on the [Issue trackers](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=github-blog) page, and the Jira version of this post is [Definition of Done, enforced by an agent](/blog/definition-of-done-jira-mcp/).

<VideoBlock videoId="nykdMsb3xos" title="Test GitHub issues with AI: Codex + Wopee.io MCP" poster="https://i.ytimg.com/vi/nykdMsb3xos/maxresdefault.jpg" className="my-6 rounded-xl border-0 shadow-none" />

More on the GitHub integration: [Wopee.io for GitHub Issues](/integrations/github-issues/).
