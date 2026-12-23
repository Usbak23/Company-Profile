import Link from "next/link";
import { localizePath } from "../data/i18n";
import styles from "./CtaBand.module.css";

const WA_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "0895324435347").replace(/\D/g, "").replace(/^0/, "62");

export default function CtaBand({ lang, title, desc, primary, secondary }) {
  const href = (path) => localizePath(lang, path);
  return (
    <section className="section">
      <div className="container">
        <div className={styles.band} data-reveal>
          <div>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.desc}>{desc}</p>
          </div>
          <div className={styles.actions}>
            <Link href={href("/contact")} className="btn btn--primary">
              {primary}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </Link>
            {secondary ? (
              <a className="btn btn--ghost" href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer">
                {secondary}
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
