import React from "react";
import Layout from "@theme/Layout";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Hero from "../components/home/Hero";
import WhatIsBch from "../components/home/WhatIsBch";
import Pathways from "../components/home/Pathways";
import Listen from "../components/home/Listen";

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Following Bitcoin Cash (BCH) on its rise to global reserve currency."
    >
      <Hero />
      <main>
        <WhatIsBch />
        <Pathways />
        <Listen />
      </main>
    </Layout>
  );
}
