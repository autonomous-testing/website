---
slug: repair-a-test-that-no-longer-passes
title: "Repair a test that no longer passes"
og_punchline: "Repair, then rerun"
description: "When a test's latest run fails, Repair lets the AI agent rerun it around what changed in your app, and a passing run replaces the test's saved steps."
---

When the latest run of a test with saved steps fails or ends incomplete, the run now offers Repair. After you confirm, the AI agent reruns the test and works around what changed in the application. If the repair run passes, its steps replace the test's saved steps. If it fails, nothing changes.

A repair run says above its report what it did: which steps changed their saved data, which were added or removed, and how many were only renamed. A change to what the test checks is marked for you to confirm. Repair is offered only on the newest run of a test, because an older one may no longer match the test.
