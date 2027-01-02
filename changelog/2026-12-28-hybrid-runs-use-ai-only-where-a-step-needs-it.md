---
slug: hybrid-runs-use-ai-only-where-a-step-needs-it
title: "Hybrid runs use AI only where a step needs it"
og_punchline: "AI only where needed"
description: "Hybrid joins Adaptive and Strict: saved steps run as written and AI fills in only what is not saved. Pick the mode for each run or for a test plan."
---

Hybrid joins Adaptive and Strict as a run mode. A Hybrid run performs the saved steps as written and asks AI only for what a step does not have saved, such as the answer to a visual check or an element with no saved locator. A saved locator that no longer matches still fails the test, AI never replaces a saved value, and the report marks every step AI had a part in.

The project's run mode is now the default, and you can pick another one in the Run dialogs and for each test plan. A Strict run no longer hands a test whose saved steps need AI to the AI agent: starting one by hand asks whether to run it in Hybrid instead, or in Adaptive when Hybrid cannot run it either, and a scheduled run leaves it out as Not run, with the reason. A test with no saved steps yet still gets its first scheduled run from the AI agent, which saves the steps when the test passes. Runs show their mode and how long they took, and a saved step that needs AI carries an icon that says why.
