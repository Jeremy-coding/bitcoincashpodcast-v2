import React from "react";
import Link from "@docusaurus/Link";
import CustomReactPlayer from "../CustomReactPlayer";
import styles from "./home.module.css";

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className="container">
        <p className={styles.eyebrow}>Crypto is confusing. This is the clear version.</p>
        <h1 className={styles.heroTitle}>The Bitcoin Cash Podcast</h1>
        <p className={styles.heroSubtitle}>
          Bitcoin Cash (BCH) is Bitcoin as it was originally designed:
          peer-to-peer electronic cash for the whole world, not a speculative
          chip for Wall Street. The BCH Podcast follows Bitcoin Cash on its
          rise to global reserve currency, navigating the chaos &amp; confusion
          of the cryptocurrency industry along the way.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/start">
            Start Here
          </Link>
          <Link
            className="button button--outline button--secondary button--lg"
            to="/episodes/welcome"
          >
            Browse Episodes
          </Link>
        </div>
        <div className={styles.video}>
          <CustomReactPlayer url="https://www.youtube.com/watch?v=1sFp_RblEvY" />
        </div>
      </div>
    </header>
  );
}
