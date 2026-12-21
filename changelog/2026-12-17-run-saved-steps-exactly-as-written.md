---
slug: run-saved-steps-exactly-as-written
title: "Run saved steps exactly as written"
og_punchline: "Strict runs, no model"
description: "Strict run mode performs a test's saved steps exactly as written with no AI model, so headless runs are much faster and a pass means the steps held as saved."
---

On hybrid and self-hosted installations, Project Settings has a Run Mode: Adaptive, where the AI agent performs the steps and adapts when the application changes, or Strict, where a headless run performs the saved steps exactly as written, with no AI model. Strict runs are much faster, and a pass means the steps passed as saved. Clicks, typing, checks, scrolls, waits, key presses, drags, file uploads, cookies and HTTP request steps all run this way.

Before you run, a test says whether it runs in Strict and names the step in the way when it cannot, and the Run dialog counts how many of the selected tests run in Strict and how many with the AI agent. A test that cannot run in Strict yet runs with the AI agent, and its run says why. When a Strict run fails, it stops at the first step that did not hold, and the report says in plain words which step, why, and what to do. Interactive runs always use the AI agent.
