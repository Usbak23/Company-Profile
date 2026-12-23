import translations from "../../translations";
import { pageMetadata } from "../../data/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.contact;
  return pageMetadata({ lang, title: m.title, description: m.desc, path: "/contact" });
}

export default function ContactLayout({ children }) {
  return children;
}
