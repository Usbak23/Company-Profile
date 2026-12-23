import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import HeroStage from "../components/HeroStage";
import TechMarquee from "../components/TechMarquee";
import ProjectShowcase from "../components/ProjectShowcase";
import ServiceBento from "../components/ServiceBento";
import MilestoneRail from "../components/MilestoneRail";
import CtaBand from "../components/CtaBand";
import { localizePath } from "../data/i18n";
import translations from "../translations";
import { getProjects } from "../data/projects";
import { pageMetadata } from "../data/site";
import styles from "./page.module.css";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.home;
  return pageMetadata({ lang, homeTitle: m.title, description: m.desc, path: "/" });
}

export default async function Home({ params }) {
  const { lang } = await params;
  const href = (path) => localizePath(lang, path);
  const all = translations[lang];
  const t = all.home;

  return (
    <>
      <Header />
      <main>
        <section className={styles.hero}>
          <div className={`container ${styles.heroInner}`}>
            <h1 className={styles.heroTitle}>{t.heroTitle}</h1>
            <p className={styles.heroDesc}>{t.heroDesc}</p>
            <div className={styles.heroActions}>
              <Link href={href("/contact")} className="btn btn--primary">
                {t.heroStart}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </Link>
              <Link href={href("/portfolio")} className="btn btn--ghost">
                {t.heroWork}
              </Link>
            </div>
            <HeroStage label={t.heroStageLabel} />
            <div className={styles.sectors}>
              <h2 className={styles.sectorsTitle}>{all.sectors.title}</h2>
              <ul role="list" className={styles.sectorList}>
                {all.sectors.list.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <TechMarquee title={t.stackTitle} items={all.techStack} />

        <section className="section" id="work">
          <div className="container">
            <div className="section-head section-head--split" data-reveal>
              <h2>{t.workTitle}</h2>
              <p>{t.workDesc}</p>
            </div>
            <ProjectShowcase lang={lang} projects={getProjects(lang)} linkLabel={t.workRead} />
          </div>
        </section>

        <section className="section" id="services">
          <div className="container">
            <div className={`section-head ${styles.servicesHead}`} data-reveal>
              <h2>{t.servicesTitle}</h2>
              <p>{t.servicesDesc}</p>
              <Link href={href("/services")} className="text-link">
                {t.servicesMore}
              </Link>
            </div>
            <ServiceBento services={all.serviceList} />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <MilestoneRail title={t.processTitle} desc={t.processDesc} steps={all.milestones} />
          </div>
        </section>

        <CtaBand lang={lang} title={t.ctaTitle} desc={t.ctaDesc} primary={t.ctaBtn} secondary={t.ctaAlt} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
