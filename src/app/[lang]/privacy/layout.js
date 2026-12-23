import translations from "../../translations";
import { pageMetadata } from "../../data/site";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const m = translations[lang].meta.privacy;
  return pageMetadata({ lang, title: m.title, description: m.desc, path: "/privacy" });
}

export default function PrivacyLayout({ children }) {
  return children;
}
