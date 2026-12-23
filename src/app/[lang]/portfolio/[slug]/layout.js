import { getProjectBySlug, PROJECT_SLUGS } from "../../../data/projects";
import { SITE_URL, SITE_NAME, pageMetadata } from "../../../data/site";
import { localizePath } from "../../../data/i18n";
import translations from "../../../translations";

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const t = translations[lang];
  const project = getProjectBySlug(slug, lang);

  if (!project) {
    return { title: { absolute: t.meta.notFound }, robots: { index: false } };
  }

  const name = project.title.split(" — ")[0];
  return pageMetadata({
    lang,
    title: t.meta.caseStudy(name),
    description: project.desc,
    path: `/portfolio/${project.slug}`,
    type: "article",
    images: [{ url: project.screenshots[0].src, alt: t.ui.screenshotOf(name) }],
  });
}

export default async function ProjectDetailLayout({ children, params }) {
  const { lang, slug } = await params;
  const project = getProjectBySlug(slug, lang);
  if (!project) return children;

  const t = translations[lang];
  const abs = (path) => `${SITE_URL}${localizePath(lang, path)}`.replace(/\/$/, "");
  const url = abs(`/portfolio/${project.slug}`);
  const name = project.title.split(" — ")[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        description: project.desc,
        url,
        image: [project.coverImage, ...project.screenshots.map((s) => s.src)].map((src) => `${SITE_URL}${src}`),
        keywords: project.techs.join(", "),
        creator: { "@id": `${SITE_URL}/#organization` },
        inLanguage: lang,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: abs("/") },
          { "@type": "ListItem", position: 2, name: t.nav.portfolio, item: abs("/portfolio") },
          { "@type": "ListItem", position: 3, name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {children}
    </>
  );
}
