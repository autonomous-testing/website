---
slug: definition-of-done-jira-mcp
title: "Definition of Done, enforced by an agent: testing Jira tickets with two MCP servers"
og_punchline: "Done means tested."
title_meta: "Test Jira Tickets with AI via Atlassian MCP"
description: "A coding agent reads a Jira ticket through Atlassian MCP, Wopee.io tests each acceptance criterion in a real browser, and the result lands on the ticket."
tags:
  [ai-testing, ai-testing-agents, mcp, jira, test-automation, getting-started]
image: ./hero.webp
authors: marcel
---

A Definition of Done that says "acceptance criteria are tested" is as strong as the person who ticks the box. A coding agent can do the checking for you: it reads the Jira ticket through the Atlassian MCP server, Wopee.io tests each acceptance criterion in a real browser, and the result goes back on the same ticket as a comment, screenshots, a label and a status. A person still moves the ticket to Done.

This post shows the loop on one ticket, the two MCP servers behind it, the six Atlassian tools the agent uses, and the limits.

<!--truncate-->

## What "enforced by an agent" means here

The agent does not decide that a ticket is done. It does the part of the Definition of Done that people skip under time pressure: it checks every acceptance criterion against the running app and leaves the evidence where the team already looks.

- **In:** a Jira ticket with acceptance criteria, and an app the test browsers can reach.
- **Out:** a results comment with one row per criterion, the screenshots as attachments, the label `wopee-passed` or `wopee-failed`, and the status "QA passed" or "QA failed".
- **Still yours:** the decision to close the ticket.

## Two MCP servers, one coding agent

| Server                                                        | What the agent uses it for                                                                            |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Atlassian MCP server (v2, `https://mcp.atlassian.com/v2/mcp`) | Read the ticket. Post the comment, the attachments, the label and the status                          |
| Wopee.io MCP server                                           | Write one test case per acceptance criterion, start the runs in a real browser, wait for the verdicts |

Wopee.io has no connector to Jira. It works with Atlassian's official MCP server: the coding agent (Claude Code, Cursor or Codex) carries the data between the two. Your tracker's MCP posts the result. The agent writes the tests in Wopee.io, and Wopee.io runs them.

The setup for each agent is in the [Jira recipe in the docs](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/jira/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=jira-blog).

## The ticket

The demo ticket is DEMO-4, "Checkout: apply promo code", for FoodDash, our demo food delivery shop. It has three acceptance criteria and a table of test data:

1. A valid promo code lowers the order total, and the discount also applies to the delivery fee when the code covers delivery.
2. An expired promo code is refused with a clear message, and the order total does not change.
3. Promo codes are not case-sensitive.

The test data says what each code should do. FREESHIP takes the delivery fee off the total: $2.99 off $17.44 gives $14.45. SUMMER15 is expired and must be refused with "This code has expired".

![Jira ticket DEMO-4 "Checkout: apply promo code" with three acceptance criteria and a test data table for TESENA10, FREESHIP and SUMMER15](./ac-ticket.webp)

## The prompt

With the skill from the [example repository](https://github.com/Wopee-io/jira-qa-loop) saved in your project, the prompt is one sentence:

```text
Test DEMO-4 with Wopee.io and post the result on the ticket.
```

Without a skill, you paste the procedure as seven steps. The full text is in the [docs](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/jira/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=jira-blog#the-prompt). Three of its lines do most of the work:

- **"If it has no acceptance criteria, stop and tell me."** The agent tests what the ticket states. It does not invent criteria.
- **"Write what the work item asks for, not what the app does today."** A test copied from the app's current behaviour passes on a bug.
- **"Do not close the work item or move it to Done."** The agent stops at a QA status.

## What happens, tool by tool

Atlassian tool names are the v2 names as of 16 Dec 2026. Atlassian changes them, so check the docs page when something does not match.

| Step | Server    | Tool                                                                           | What happens                                                                                                       |
| ---- | --------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------ |
| 1    | Atlassian | `getJiraIssue`                                                                 | Reads the ticket with its acceptance criteria and test data                                                        |
| 2    | Wopee.io  | `wopee_setup_check`                                                            | Names the project and the app it tests. The agent stops if that is another app                                     |
| 3    | Wopee.io  | `wopee_fetch_analysis_suites`, `wopee_fetch_artifact`, `wopee_update_artifact` | Adds the ticket as one user story with one test case per criterion, named "DEMO-4 AC1", "DEMO-4 AC2", "DEMO-4 AC3" |
| 4    | Wopee.io  | `wopee_dispatch_agent`, then `wopee_wait_for_execution`                        | Starts one run per test case and waits until every run has a verdict                                               |
| 5    | Atlassian | `uploadAttachmentToJiraIssue`                                                  | Attaches each run's screenshot as a file, in two calls                                                             |
| 6    | Atlassian | `addOrEditJiraIssueComment`                                                    | Adds the results comment                                                                                           |
| 7    | Atlassian | `editJiraIssue`                                                                | Sets the label                                                                                                     |
| 8    | Atlassian | `listJiraIssueTransitions`, then `transitionJiraIssue`                         | Finds the transition to "QA passed" or "QA failed" and moves the ticket                                            |

Two details are easy to miss:

- **Connect with `?tools=all`.** With the plain v2 URL the agent sees the tools Atlassian marks as Primary. `uploadAttachmentToJiraIssue` and `listJiraIssueTransitions` are not among them (as of 16 Dec 2026), so the agent would have to find them with `discover`.
- **`editJiraIssue` replaces the whole label list.** The agent reads the current labels and sends the full list back, or the ticket loses its other labels.

## Round 1: a real failure

For the demo, FoodDash runs with one seeded defect switched on. The round ends like this on the ticket:

```markdown
**Wopee.io QA result: 1 of 3 acceptance criteria passed**
```

- **AC1 failed.** FREESHIP was accepted and shown as a promo line, but the discount was $0.00 and the total stayed $17.44. The ticket expects $14.45.
- **AC2 passed.** SUMMER15 was refused with "This code has expired".
- **AC3 failed.** "freeship" and "FREESHIP" behaved alike, but both took $0.00 off.

The ticket gets the label `wopee-failed` and the status "QA failed". Each row of the comment links to its run in Commander, and the screenshots are attached as files, because a Wopee.io screenshot link works for one hour.

A check that asks "is the code accepted?" passes on this bug. A test written from the acceptance criterion reads the total, and fails.

![The FoodDash order summary with "Promo FREESHIP -$0.00" and a total of $17.44, next to the Jira comment "Wopee.io QA result: 1 of 3 acceptance criteria passed" with AC1 failed](./freeship-comment.webp)

## Round 2: the re-test

After the fix is deployed, the prompt is one sentence again:

```text
Re-test DEMO-4 with Wopee.io and post the result on the ticket.
```

The agent finds the tests by the ticket key in their names and runs them again. It adds a new comment and leaves the old one, so the history stays on the ticket. In the demo the re-test ends with 3 of 3. The one-sentence prompt only asks for the result, so the agent asks before it changes the status; one reply, and it sets the label `wopee-passed` and the status "QA passed". There it stops: shipping is a person's call.

## A pass has to be confirmed

Wopee.io checks its own agent's result against what the run recorded. A run that this check flags is reported on the ticket as "not confirmed", and it does not count as passed: the ticket gets `wopee-failed` and "QA failed" until a person has looked at the run. The same goes for a run that could not prove a result.

That makes the loop stricter than a green tick, and it means a re-test does not always end with "3 of 3". When a row says "not confirmed", open the run link, read the screenshot and decide.

## Limits

- **One environment per project.** Runs open the app URL of your Wopee.io project. The prompt cannot point a run somewhere else.
- **The app has to be reachable from the internet.** The browsers run in Wopee.io's cloud, so `localhost` does not work without a tunnel.
- **Acceptance criteria are required.** A ticket without them gives the agent nothing to verify against.
- **Jira Cloud.** The recipe was not run on Jira Data Center.
- **Jira Service Management:** a comment posted through the MCP server is visible to the customer unless the agent posts it as an internal note.
- **Xray and Zephyr:** the loop writes to the Jira ticket and creates no test executions there.
- **Runs use steps from your Wopee.io plan.**

## If you already use Atlassian's MCP server

Atlassian's server has a v2 endpoint, and this recipe uses it. Atlassian says that on March 1, 2027 existing use of v1 starts to expose and use the v2 tools, and that clients which are not compatible need to clear cached `clientIds` or `.well-known` credentials to keep signing in ([Atlassian, getting started](https://support.atlassian.com/atlassian-rovo-mcp-server/docs/getting-started-with-the-atlassian-remote-mcp-server/), read on 15 Dec 2026). v2 is a separate OAuth resource, so you sign in again after the switch ([upgrade guide](https://support.atlassian.com/atlassian-ai-gateway/docs/how-to-upgrade-from-atlassian-rovo-mcp-v1-to-atlassian-rovo-mcp-v2/)).

## Try it on your own ticket

1. Connect both MCP servers to your coding agent: [the Jira recipe](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/jira/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=jira-blog).
2. Pick a ticket with clear acceptance criteria and an app on a staging URL.
3. Paste the prompt, or add the skill from [Wopee-io/jira-qa-loop](https://github.com/Wopee-io/jira-qa-loop).

Wopee.io has a free plan with no credit card: [see the plans](/pricing/). The same recipe for other trackers is on the [Issue trackers](https://docs.wopee.io/guides/wopee-mcp/issue-trackers/?utm_source=blog&utm_medium=referral&utm_campaign=integrations-ticketing&utm_content=jira-blog) page.

Watch the full walkthrough, from the ticket to the result on the ticket, in 9 minutes: [Test Jira issues with AI: Claude Code + Wopee.io MCP](/videos/test-jira-issues-with-ai-claude-code-mcp/).

<div style={{ width: '100%', aspectRatio: '16 / 9', margin: '1.5rem 0', borderRadius: '12px', overflow: 'hidden', background: '#000' }}>
<iframe style={{ width: '100%', height: '100%', border: 0, display: 'block' }} src="https://www.youtube.com/embed/L0QHaeMGdz8" title="Test Jira issues with AI: Claude Code + Wopee.io MCP" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>
</div>

More on the Jira integration: [Wopee.io for Jira](/integrations/jira/).
