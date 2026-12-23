"use client";

import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations";

export default function NotFound() {
  const { lang, href } = useLanguage();
  const ui = translations[lang].ui;

  return (
    <>
      <Header />
      <main className="fill-viewport">
        <PageHero
          title={ui.notFoundTitle}
          subtitle={ui.notFoundDesc}
        >
          <Link href={href("/")} className="btn btn--primary">
            {ui.notFoundHome}
          </Link>
          <Link href={href("/portfolio")} className="btn btn--ghost">
            {ui.notFoundWork}
          </Link>
        </PageHero>
      </main>
      <Footer lang={lang} />
    </>
  );
}
