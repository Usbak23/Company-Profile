import Header from "./Header";
import Footer from "./Footer";
import PageHero from "./PageHero";
import legal from "../data/legal";

/** Privacy policy / terms page body, rendered from data/legal.js. */
export default function LegalDoc({ lang, doc }) {
  const l = legal[lang];
  const d = l[doc];

  return (
    <>
      <Header />
      <main>
        <PageHero title={d.title} subtitle={d.subtitle} />
        <section className="section section--flush-top">
          <div className="container">
            <article className="prose">
              <p className="updated">
                {l.updatedLabel}: <time>{l.updated}</time>
              </p>
              {d.sections.map((s, i) => (
                <section key={s.h}>
                  <h2>
                    <span className="num" aria-hidden="true">
                      {i + 1}.
                    </span>
                    {s.h}
                  </h2>
                  {s.p.map((para, j) =>
                    Array.isArray(para) ? (
                      <ul key={j}>
                        {para.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j}>
                        {para}
                        {s.mail && j === s.p.length - 1 ? (
                          <>
                            {" "}
                            <a href={`mailto:${l.email}`}>{l.email}</a>.
                          </>
                        ) : null}
                      </p>
                    )
                  )}
                </section>
              ))}
            </article>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
