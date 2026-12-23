import { PROJECT_SLUGS, getProjects } from "./data/projects";
import { SITE_URL } from "./data/site";
import { LOCALES, localizePath } from "./data/i18n";

const STATIC = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/services", changeFrequency: "monthly", priority: 0.8 },
  { path: "/portfolio", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

const abs = (lang, path) => `${SITE_URL}${localizePath(lang, path)}`.replace(/\/$/, "");

// Every URL is listed once per language, each carrying hreflang links to all versions.
export default function sitemap() {
  const projects = getProjects();
  const entries = [
    ...STATIC,
    ...PROJECT_SLUGS.map((slug) => {
      const p = projects.find((x) => x.slug === slug);
      return {
        path: `/portfolio/${slug}`,
        changeFrequency: "monthly",
        priority: 0.7,
        images: [p.coverImage, ...p.screenshots.map((s) => s.src)].map((src) => `${SITE_URL}${src}`),
      };
    }),
  ];

  return entries.flatMap(({ path, ...rest }) =>
    LOCALES.map((lang) => ({
      url: abs(lang, path),
      lastModified: new Date(),
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, abs(l, path)])) },
      ...rest,
    }))
  );
}
