import LegalDoc from "../../components/LegalDoc";

export default async function PrivacyPage({ params }) {
  const { lang } = await params;
  return <LegalDoc lang={lang} doc="privacy" />;
}
