import React from "react";
import Head from "@docusaurus/Head";

import Layout from "@theme/Layout";
import MeetingsEmbed from "@site/src/components/hub-spot/MeetingsEmbed";
import GoBack from "@site/src/components/demo/GoBack";
import SocialCard from "@site/src/components/seo/SocialCard";

export default function Home(): JSX.Element {
  return (
    <Layout
      title="Book a Meeting with Marcel"
      description="Schedule a meeting with Marcel Veselka, co-founder of Wopee.io. Discuss AI test automation, partnerships, or product questions."
    >
      <SocialCard permalink="/marcel/" />
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="container">
        <GoBack />
        <MeetingsEmbed url="https://meetings-eu1.hubspot.com/marcel-veselka" />
      </div>
    </Layout>
  );
}
