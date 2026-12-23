import Link from "next/link";
import Image from "next/image";
import { localizePath } from "../data/i18n";
import translations from "../translations";
import { SOCIAL } from "../data/site";
import styles from "./Footer.module.css";

/** Site footer. Takes `lang` as a prop so it can render on the server. */
export default function Footer({ lang }) {
  const href = (path) => localizePath(lang, path);
  const t = translations[lang];
  const f = t.footer;
  const c = t.contact;

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.about}>
          <Link href={href("/")} className={styles.brand}>
            <Image src="/agilix-logo.png" alt="" width={40} height={40} className={styles.logo} />
            <span>Agilix Tech</span>
          </Link>
          <p>{f.desc}</p>
        </div>

        <nav className={styles.col} aria-label={f.company}>
          <h2 className={styles.colTitle}>{f.company}</h2>
          <Link href={href("/services")}>{t.nav.services}</Link>
          <Link href={href("/portfolio")}>{t.nav.portfolio}</Link>
          <Link href={href("/about")}>{t.nav.about}</Link>
          <Link href={href("/contact") + "#milestones"}>{f.process}</Link>
        </nav>

        <div className={styles.col}>
          <h2 className={styles.colTitle}>{f.connect}</h2>
          <a href={`mailto:${c.emailValue}`}>{c.emailValue}</a>
          <a href={`tel:+62${c.phoneValue.replace(/^0/, "")}`}>{c.phoneValue}</a>
          {SOCIAL.map((s) => (
            <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer me">
              {s.name}
            </a>
          ))}
          <address>{c.locationValue.split("\n").join(", ")}</address>
        </div>

        <nav className={styles.col} aria-label={f.legal}>
          <h2 className={styles.colTitle}>{f.legal}</h2>
          <Link href={href("/privacy")}>{f.privacy}</Link>
          <Link href={href("/terms")}>{f.terms}</Link>
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>{f.copyright}</p>
      </div>
    </footer>
  );
}
