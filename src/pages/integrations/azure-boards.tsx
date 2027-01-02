import React from "react";

import IssueTrackerPage from "@site/src/components/integrations/IssueTrackerPage";
import { AZURE_BOARDS } from "@site/src/data/issue-trackers";

// Draft: AZURE_BOARDS.draft makes the page noindex, nofollow, and it is not in ISSUE_TRACKERS.
const AzureBoardsPage = () => <IssueTrackerPage tracker={AZURE_BOARDS} />;

export default AzureBoardsPage;
