import translations from "../../translations";
import { pageMetadata } from "../../data/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.services;
  return pageMetadata({ lang, title: m.title, description: m.desc, path: "/services" });
}

export default function ServicesLayout({ children }) {
  return children;
}
