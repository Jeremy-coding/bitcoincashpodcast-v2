import React from "react";
import Link from "@docusaurus/Link";
import styles from "./home.module.css";

const paths = [
  {
    icon: "🌱",
    title: "I'm completely new",
    text: "A gentle, jargon-free introduction to money, Bitcoin and why Bitcoin Cash exists.",
    cta: "Start Here",
    to: "/start",
  },
  {
    icon: "🤔",
    title: "I know Bitcoin. Why BCH?",
    text: "Straight answers to the hard questions: fees, Lightning, the block size war, and more.",
    cta: "BCH vs BTC FAQs",
    to: "/faqs",
  },
  {
    icon: "🎧",
    title: "I just want to listen",
    text: "Nearly 200 episodes of news, deep dives and interviews with the people building BCH.",
    cta: "Episodes",
    to: "/episodes/welcome",
  },
  {
    icon: "🛠️",
    title: "I want to build",
    text: "Developer resources, code examples and guides for building on Bitcoin Cash.",
    cta: "Code",
    to: "/code",
  },
];

export default function Pathways() {
  return (
    <section className={`${styles.section} ${styles.sectionAlt}`}>
      <div className="container">
        <h2 className={styles.sectionTitle}>Pick your path</h2>
        <p className={styles.sectionLead}>
          Whether you've never heard of crypto or you've been here since the
          beginning, there's a place to jump in.
        </p>
        <div className={styles.grid}>
          {paths.map((p) => (
            <Link key={p.to} to={p.to} className={styles.card}>
              <div className={styles.icon}>{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <span className={styles.cardCta}>{p.cta} →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
