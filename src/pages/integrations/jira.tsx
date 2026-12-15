import React from "react";

import IssueTrackerPage from "@site/src/components/integrations/IssueTrackerPage";
import { JIRA } from "@site/src/data/issue-trackers";

// A new tracker page: add its entry to src/data/issue-trackers.ts, copy this
// file as src/pages/integrations/<slug>.tsx and add a card to scripts/og-cards/pages.json.
const JiraPage = () => <IssueTrackerPage tracker={JIRA} />;

export default JiraPage;
