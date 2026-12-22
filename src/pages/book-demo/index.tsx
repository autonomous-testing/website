import React from "react";
import Head from "@docusaurus/Head";

import Layout from "@theme/Layout";
import MeetingsEmbed from "@site/src/components/hub-spot/MeetingsEmbed";
import GoBack from "@site/src/components/demo/GoBack";
import PartnersCarousel from "@site/src/components/demo/PartnersCarousel";

export default function Home(): JSX.Element {
  return (
    <Layout
      title="Book a Demo"
      description="Book a live demo of Wopee.io AI testing agents. See how autonomous test generation and self-healing tests can cut your QA effort by 70%."
    >
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <div className="container">
        <GoBack />
        <MeetingsEmbed url="https://meetings-eu1.hubspot.com/marcel-veselka" />
        <PartnersCarousel />
      </div>
    </Layout>
  );
}
