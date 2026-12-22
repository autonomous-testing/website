import React from "react";
import Head from "@docusaurus/Head";

import Layout from "@theme/Layout";
import HubSpotForm from "@site/src/components/hub-spot/HubSpotForm";

const UserTestingProgram = () => {
  return (
    <Layout
      title="User Testing Program"
      description="Join the Wopee.io user testing program. Help shape the future of AI-powered test automation and get early access to new features."
      wrapperClassName="dark:bg-gray-100"
    >
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="container">
        <HubSpotForm formId="0cacd814-5ded-4429-b153-bb69ae79c4bf" />
      </div>
    </Layout>
  );
};
export default UserTestingProgram;
