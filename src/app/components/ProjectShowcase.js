import Link from "next/link";
import translations from "../translations";
import { localizePath } from "../data/i18n";
import Image from "next/image";
import styles from "./ProjectShowcase.module.css";

/** Alternating screenshot + story rows, one per project. */
export default function ProjectShowcase({ lang, projects, linkLabel, priorityFirst = false }) {
  const href = (path) => localizePath(lang, path);
  const ui = translations[lang].ui;
  return (
    <ol role="list" className={styles.list}>
      {projects.map((p, i) => {
        const [name, ...rest] = p.title.split(" — ");
        const shot = p.screenshots?.[0] || { src: p.coverImage, caption: p.title };
        return (
          <li key={p.slug} className={styles.row} data-reveal>
            <Link href={href(`/portfolio/${p.slug}`)} className={`frame ${styles.media}`} tabIndex={-1} aria-hidden="true">
              <div className="frame__bar">{p.host}</div>
              <Image
                src={shot.src}
                alt=""
                width={1919}
                height={909}
                {...(priorityFirst && i === 0 ? { loading: "eager", fetchPriority: "high" } : {})}
                sizes="(max-width: 960px) 92vw, 680px"
              />
            </Link>

            <div className={styles.text}>
              <div className={styles.meta}>
                <span className={`chip ${p.status === "completed" ? "chip--live" : ""}`}>
                  {ui.inProduction}
                </span>
                <span className={styles.date}>{p.date}</span>
              </div>
              <h3 className={styles.title}>
                <Link href={href(`/portfolio/${p.slug}`)}>{name}</Link>
              </h3>
              {rest.length ? <p className={styles.kicker}>{rest.join(" — ")}</p> : null}
              <p className={styles.desc}>{p.desc}</p>
              {p.highlights ? (
                <ul role="list" className={styles.highlights}>
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              ) : null}
              <Link href={href(`/portfolio/${p.slug}`)} className="text-link">
                {linkLabel}
                <span className="sr-only">: {name}</span>
              </Link>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
