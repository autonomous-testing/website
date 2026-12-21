---
slug: a-stopped-run-stays-stopped
title: "A stopped run stays stopped"
og_punchline: "Stop means stop"
description: "Stopping a run now stops the test on its runner too, and the run keeps the Stopped status everywhere instead of turning into Test failed when it closes."
---

When you stop a run, the test now stops on its runner as well, not only in Commander. The run keeps the Stopped status when it closes, even if the runner left a failed or passed report behind, so a stop no longer shows up as Test failed in the run lists or on the Assistant's run cards.
