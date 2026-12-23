import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import CtaBand from "../../components/CtaBand";
import translations from "../../translations";
import styles from "./about.module.css";

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const all = translations[lang];
  const t = all.about;

  return (
    <>
      <Header />
      <main>
        <PageHero title={t.title} subtitle={t.subtitle} />

        <section className={styles.statements}>
          <div className={`container ${styles.statementGrid}`}>
            {[
              { title: t.missionTitle, body: t.missionDesc },
              { title: t.visionTitle, body: t.visionDesc },
            ].map((s, i) => (
              <article key={s.title} className={styles.statement} data-reveal style={{ "--reveal-i": i }}>
                <h2 className={styles.statementTitle}>{s.title}</h2>
                <p className={styles.statementBody}>{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className={`container ${styles.values}`}>
            <h2 className={styles.valuesTitle} data-reveal>
              {t.valuesTitle}
            </h2>
            <ul role="list" className={styles.valueList}>
              {t.values.map((v, i) => (
                <li key={v.title} className={styles.value} data-reveal style={{ "--reveal-i": i }}>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CtaBand lang={lang} title={all.home.ctaTitle} desc={all.home.ctaDesc} primary={all.home.ctaBtn} secondary={all.home.ctaAlt} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
