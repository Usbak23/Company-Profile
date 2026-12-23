"use client";

import { use, useEffect, useState } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import CtaBand from "../../../components/CtaBand";
import { useLanguage } from "../../../context/LanguageContext";
import translations from "../../../translations";
import { getProjectBySlug } from "../../../data/projects";
import styles from "./detail.module.css";

export default function ProjectDetailPage({ params }) {
  const { slug } = use(params);
  const { lang, href } = useLanguage();
  const all = translations[lang];
  const ui = all.ui;
  const project = getProjectBySlug(slug, lang);

  // Index into `media` of the screenshot open in the lightbox, or null
  const [open, setOpen] = useState(null);

  const media = project
    ? [
        ...(project.coverImage ? [{ src: project.coverImage, caption: `${project.title.split(" — ")[0]} — ${ui.signIn}` }] : []),
        ...(project.screenshots || []),
      ]
    : [];

  const count = media.length;
  const step = (dir) => setOpen((i) => (i === null ? i : (i + dir + count) % count));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i + 1) % count);
      if (e.key === "ArrowLeft") setOpen((i) => (i - 1 + count) % count);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, count]);

  if (!project) notFound();

  const [name, ...rest] = project.title.split(" — ");
  const current = open === null ? null : media[open];

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className="container">
            <Link href={href("/portfolio")} className={styles.back}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M19 12H5M11 18l-6-6 6-6" />
              </svg>
              {ui.allWork}
            </Link>

            <h1 className={styles.title}>{name}</h1>
            {rest.length ? <p className={styles.kicker}>{rest.join(" — ")}</p> : null}

            <dl className={styles.meta}>
              <div>
                <dt>{ui.status}</dt>
                <dd>
                  <span className={`chip ${project.status === "completed" ? "chip--live" : ""}`}>
                    {ui.inProduction}
                  </span>
                </dd>
              </div>
              <div>
                <dt>{ui.timeline}</dt>
                <dd>{project.date}</dd>
              </div>
              <div>
                <dt>{ui.type}</dt>
                <dd>{project.tag}</dd>
              </div>
            </dl>

            <button type="button" className={`frame ${styles.cover}`} onClick={() => setOpen(0)} aria-label={ui.openScreens}>
              <div className="frame__bar">{project.host}</div>
              <Image
                src={media[0].src}
                alt={ui.screenshotOf(name)}
                width={1919}
                height={909}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 1240px) 94vw, 1200px"
              />
            </button>
          </div>
        </section>

        <section className="section section--flush-top">
          <div className={`container ${styles.body}`}>
            <div className={styles.story}>
              <h2>{ui.overview}</h2>
              <p className={styles.overview}>{project.overview}</p>

              {project.features?.length ? (
                <>
                  <h2>{ui.whatItDoes}</h2>
                  <ul role="list" className={styles.features}>
                    {project.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </>
              ) : null}

              <h2>{ui.builtWith}</h2>
              <ul role="list" className={styles.stack}>
                {project.techs.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <aside className={styles.gallery} aria-label={ui.screens}>
              <h2>{ui.screens}</h2>
              <ul role="list">
                {media.slice(1).map((shot, i) => (
                  <li key={shot.src}>
                    <button type="button" className={styles.thumb} onClick={() => setOpen(i + 1)}>
                      <Image src={shot.src} alt="" width={640} height={303} sizes="(max-width: 960px) 94vw, 420px" />
                      <span>{shot.caption}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <CtaBand lang={lang} title={all.portfolio.ctaTitle} desc={all.portfolio.ctaDesc} primary={all.portfolio.ctaBtn} secondary={all.home.ctaAlt} />

        {current ? (
          <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={current.caption} onClick={() => setOpen(null)}>
            <figure className={styles.lightboxFigure} onClick={(e) => e.stopPropagation()}>
              <Image src={current.src} alt={current.caption} width={1919} height={909} sizes="94vw" />
              <figcaption>
                <span>
                  {open + 1} / {media.length}
                </span>
                {current.caption}
              </figcaption>
            </figure>
            <button type="button" className={`${styles.lbBtn} ${styles.lbClose}`} onClick={() => setOpen(null)} aria-label={ui.close}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            {media.length > 1 ? (
              <>
                <button
                  type="button"
                  className={`${styles.lbBtn} ${styles.lbPrev}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label={ui.prev}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M15 18l-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={`${styles.lbBtn} ${styles.lbNext}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label={ui.next}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </button>
              </>
            ) : null}
          </div>
        ) : null}
      </main>
      <Footer lang={lang} />
    </>
  );
}
