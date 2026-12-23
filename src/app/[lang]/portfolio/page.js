import Header from "../../components/Header";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import ProjectShowcase from "../../components/ProjectShowcase";
import CtaBand from "../../components/CtaBand";
import translations from "../../translations";
import { getProjects } from "../../data/projects";

export default async function PortfolioPage({ params }) {
  const { lang } = await params;
  const all = translations[lang];
  const t = all.portfolio;

  return (
    <>
      <Header />
      <main>
        <PageHero title={t.title} subtitle={t.subtitle} />

        <section className="section section--flush-top">
          <div className="container">
            <ProjectShowcase lang={lang} projects={getProjects(lang)} linkLabel={t.viewDetails} priorityFirst />
          </div>
        </section>

        <CtaBand lang={lang} title={t.ctaTitle} desc={t.ctaDesc} primary={t.ctaBtn} secondary={all.home.ctaAlt} />
      </main>
      <Footer lang={lang} />
    </>
  );
}
