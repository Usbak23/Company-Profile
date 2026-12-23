import LegalDoc from "../../components/LegalDoc";

export default async function TermsPage({ params }) {
  const { lang } = await params;
  return <LegalDoc lang={lang} doc="terms" />;
}
