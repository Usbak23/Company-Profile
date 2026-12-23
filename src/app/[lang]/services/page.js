import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import ServiceBento from "../../components/ServiceBento";
import TechMarquee from "../../components/TechMarquee";
import CtaBand from "../../components/CtaBand";
import translations from "../../translations";
import styles from "./services.module.css";

export default async function ServicesPage({ params }) {
  const { lang } = await params;
  const all = translations[lang];
  const t = all.services;

  return (
    <>
      <Header />
      <main>
        <PageHero title={t.title} subtitle={t.subtitle} />

        <section className={styles.bentoSection}>
          <div className="container">
            <h2 className="sr-only">{all.home.servicesTitle}</h2>
            <ServiceBento services={all.serviceList} />
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-head" data-reveal>
              <h2>{t.stepsTitle}</h2>
              <p>{t.stepsDesc}</p>
            </div>
            <ol className={styles.steps}>
              {t.steps.map((step, i) => (
                <li key={step.title} className={styles.step} data-reveal style={{ "--reveal-i": i }}>
                  <span className={styles.stepNo} aria-hidden="true">
                    {i + 1}
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <TechMarquee title={all.home.stackTitle} items={all.techStack} />

        <CtaBand lang={lang} title={t.ctaTitle} desc={t.ctaDesc} primary={all.home.ctaBtn} secondary={all.home.ctaAlt} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
