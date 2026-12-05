import React from "react";
import Link from "@docusaurus/Link";
import styles from "./home.module.css";

const points = [
  {
    icon: "📜",
    title: "The original Bitcoin",
    text: "Satoshi's whitepaper describes \"peer-to-peer electronic cash\". Bitcoin Cash kept that design intact while BTC abandoned it for high fees and \"digital gold\".",
  },
  {
    icon: "⚡",
    title: "Fast, cheap, for everyone",
    text: "Send any amount, anywhere in the world, in seconds, for a fraction of a cent. It works for a street vendor in Caracas just as well as a shop in Berlin.",
  },
  {
    icon: "🧭",
    title: "Signal in the noise",
    text: "Thousands of coins, endless scams and constant drama. BCH has no CEO, no pre-mine, no foundation calling the shots: just open rules and a fixed 21 million supply.",
  },
];

export default function WhatIsBch() {
  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.sectionTitle}>What is Bitcoin Cash?</h2>
        <p className={styles.sectionLead}>
          In 2017 Bitcoin split in two. One side (BTC) changed the plan and
          became slow and expensive to use. The other side, Bitcoin Cash, is
          the original incarnation of Bitcoin: digital cash that everyday
          people can actually spend, on a path to becoming the global reserve
          currency.
        </p>
        <div className={styles.grid}>
          {points.map((p) => (
            <div key={p.title} className={styles.card}>
              <div className={styles.icon}>{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.center}>
          <Link className="button button--primary button--lg" to="/faqs">
            Read the FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
