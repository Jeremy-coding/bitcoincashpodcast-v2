import React from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import CustomReactPlayer from "../CustomReactPlayer";
import styles from "./home.module.css";

const platforms = [
  { name: "YouTube", img: "img/socialMedia/youtube.png", href: "https://www.youtube.com/channel/UCsrDsJnHFnkMnJhEslofyPQ" },
  { name: "Spotify", img: "img/socialMedia/spotify.png", href: "https://open.spotify.com/show/01N17Oi7sRZM4vYGiTO6uk" },
  { name: "Apple Podcasts", img: "img/socialMedia/applePodcasts.png", href: "https://podcasts.apple.com/gb/podcast/the-bitcoin-cash-podcast/id1555355070" },
  { name: "RSS", img: "img/socialMedia/rss.png", href: "https://media.rss.com/bitcoincashpodcast/feed.xml" },
  { name: "Telegram", img: "img/socialMedia/telegram.png", href: "https://t.me/thebitcoincashpodcast" },
  { name: "Discord", img: "img/socialMedia/discord.svg", href: "https://discord.gg/9wPcWkhawg" },
  { name: "Reddit", img: "img/socialMedia/reddit.png", href: "https://www.reddit.com/r/BitcoinCashPodcast/" },
];

function Platform({ name, img, href }) {
  return (
    <a className={styles.platform} href={href} target="_blank" rel="noopener noreferrer">
      <img src={useBaseUrl(img)} alt="" />
      {name}
    </a>
  );
}

export default function Listen() {
  return (
    <>
      <section className={styles.section}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Listen wherever you are</h2>
          <p className={styles.sectionLead}>
            New episodes on all major podcast platforms, plus a community to
            ask questions in.
          </p>
          <div className={styles.platforms}>
            {platforms.map((p) => (
              <Platform key={p.name} {...p} />
            ))}
          </div>
          <div className={styles.center}>
            <Link to="/more">See every platform →</Link>
          </div>
        </div>
      </section>
      <section className={`${styles.section} ${styles.sectionAlt}`}>
        <div className="container text--center">
          <h2 className={styles.sectionTitle}>Money has changed</h2>
          <p className={styles.sectionLead}>
            The podcast also makes music. A peaceful, voluntary revolution in
            finance deserves a soundtrack.
          </p>
          <div className={styles.video}>
            <CustomReactPlayer url="https://www.youtube.com/watch?v=qxsRnsDzz4A" />
          </div>
          <div className={styles.center}>
            <Link className="button button--primary button--lg" to="/music">
              More Music
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
