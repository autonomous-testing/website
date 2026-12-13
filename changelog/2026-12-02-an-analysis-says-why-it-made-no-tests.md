---
slug: an-analysis-says-why-it-made-no-tests
title: "An analysis tells you why it made no tests"
og_punchline: "No tests? Here's why"
description: "When an analysis generates nothing, the Overview says why, and the Crawl tab shows the agent's report even when the exploration ran without a live view."
---

When an analysis ends without user stories or test cases, the Overview now says why under its Generation list: the agent could not get into the app, or the documents already existed. The reason stays there after the run, so you read it instead of guessing.

Explorations that run without a live browser view now show their verdict on the crawl chip and open the Crawl tab with the agent's report. And an exploration that found a real defect in your app still goes on to write the app description, user stories and test cases from what it saw. Only a crawl that could not get in, or captured no screen, skips them.
