import translations from "../../translations";
import { pageMetadata } from "../../data/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.portfolio;
  return pageMetadata({ lang, title: m.title, description: m.desc, path: "/portfolio" });
}

export default function PortfolioLayout({ children }) {
  return children;
}
