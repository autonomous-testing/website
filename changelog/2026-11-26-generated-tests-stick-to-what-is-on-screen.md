---
slug: generated-tests-stick-to-what-is-on-screen
title: "Generated tests stick to what is on screen"
og_punchline: "Only what it saw"
description: "The app description, user stories and test cases quote the text your app really shows, so a friendly sentence no longer turns into a button a test expects."
---

When Wopee.io explores your app and writes its description, user flows, user stories and test cases, every step now follows one rule: write only from what was on screen in this session, and quote on-screen text word for word. A sentence is not a control, earlier documents are not evidence, and anything inferred is marked as such or left out.

Before, a paraphrase could grow at each step. An empty basket that said "Let's find something good." could end up as a "continue browsing" button that a test then expected and never found. Projects with their own edited prompts follow the same rule.
