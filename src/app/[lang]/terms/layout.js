import translations from "../../translations";
import { pageMetadata } from "../../data/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.terms;
  return pageMetadata({ lang, title: m.title, description: m.desc, path: "/terms" });
}

export default function TermsLayout({ children }) {
  return children;
}
