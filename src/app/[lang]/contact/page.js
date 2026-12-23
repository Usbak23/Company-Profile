import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import MilestoneRail from "../../components/MilestoneRail";
import ContactForm from "../../components/ContactForm";
import translations from "../../translations";
import styles from "./contact.module.css";

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const all = translations[lang];
  const t = all.contact;

  return (
    <>
      <Header />
      <main>
        <PageHero title={t.title} subtitle={t.subtitle} />

        <section className="section section--flush-top">
          <div className={`container ${styles.layout}`}>
            <ContactForm />

            <aside className={styles.info}>
              <h2 className={styles.formTitle}>{t.infoTitle}</h2>
              <dl className={styles.details}>
                <div>
                  <dt>{t.emailLabel}</dt>
                  <dd>
                    <a href={`mailto:${t.emailValue}`}>{t.emailValue}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t.phoneLabel}</dt>
                  <dd>
                    <a href={`tel:+62${t.phoneValue.replace(/^0/, "")}`}>{t.phoneValue}</a>
                  </dd>
                </div>
                <div>
                  <dt>{t.locationLabel}</dt>
                  <dd>
                    <address>
                      {t.locationValue.split("\n").map((line) => (
                        <span key={line}>{line}</span>
                      ))}
                    </address>
                  </dd>
                </div>
              </dl>
              <div className={styles.map}>
                <iframe
                  title={all.ui.mapTitle}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d495.6!2d106.74547!3d-6.45428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjcnMTUuNFMgMTA2wrA0NCc0My43RSI!5e0!3m2!1sen!2sid!4v1700000000000"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <MilestoneRail id="milestones" title={t.milestoneTitle} desc={t.milestoneSubtitle} steps={all.milestones} />
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
