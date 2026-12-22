import React from "react";
import Head from "@docusaurus/Head";

import Layout from "@theme/Layout";
import HubSpotForm from "@site/src/components/hub-spot/HubSpotForm";

const TestWarez = () => {
  return (
    <Layout
      title="Get Started with Wopee.io | Onboarding"
      description="Set up your Wopee.io account and start testing your web app in minutes. AI-powered test generation, no coding required."
      wrapperClassName="dark:bg-gray-100"
    >
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="container">
        <HubSpotForm formId="e8c608c5-bc65-40ce-9e25-19ebe266b82c" />
      </div>
    </Layout>
  );
};
export default TestWarez;
