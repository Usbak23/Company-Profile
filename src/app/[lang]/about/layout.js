import translations from "../../translations";
import { pageMetadata } from "../../data/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.about;
  return pageMetadata({ lang, title: m.title, description: m.desc, path: "/about" });
}

export default function AboutLayout({ children }) {
  return children;
}
