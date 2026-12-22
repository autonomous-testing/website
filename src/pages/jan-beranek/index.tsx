import React from "react";
import Layout from "@theme/Layout";
import MeetingsEmbed from "@site/src/components/hub-spot/MeetingsEmbed";
import Head from "@docusaurus/Head";

export default function Home(): JSX.Element {
  return (
    <Layout
      title="Book a Meeting with Jan"
      description="Schedule a meeting with Jan Beránek from Wopee.io. Discuss AI test automation, onboarding, or product questions."
    >
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <MeetingsEmbed url="https://meetings-eu1.hubspot.com/jan-beranek" />
    </Layout>
  );
}
