import React from "react";

import IssueTrackerPage from "@site/src/components/integrations/IssueTrackerPage";
import { GITHUB } from "@site/src/data/issue-trackers";

const GitHubIssuesPage = () => <IssueTrackerPage tracker={GITHUB} />;

export default GitHubIssuesPage;
