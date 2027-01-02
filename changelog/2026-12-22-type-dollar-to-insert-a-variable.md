---
slug: type-dollar-to-insert-a-variable
title: "Type $ to insert a variable"
og_punchline: "Type $, pick a variable"
description: "Typing $ in a test lists your project and analysis variables to insert, and a step that types a variable's name as plain text is flagged before it runs."
---

Type `$` or `${` in a test's description or in a step field, and Commander lists your project and analysis variables. Keep typing to filter, then press Enter or Tab, or click, to insert the whole placeholder. Only names are listed, never values.

A step saved with `ADMIN_PASSWORD` instead of `${ADMIN_PASSWORD}` types those letters into the page, and the run fails later at a refused login. The step editor, the steps view and the Run dialogs now point this out before the run. The Variables section of an analysis also gets the Copy and Paste buttons you know from Project Settings.
