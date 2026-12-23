"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations";
import { LOCALES, localizePath, stripLocale } from "../data/i18n";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const { lang, href } = useLanguage();
  const all = translations[lang];
  const t = all.nav;
  const ui = all.ui;
  // Path without the language prefix, so active states and the switch work in both languages
  const here = stripLocale(pathname || "/");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    { href: "/services", label: t.services },
    { href: "/portfolio", label: t.portfolio },
    { href: "/about", label: t.about },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (path) => here.startsWith(path);

  // Same page in each language; the current one is marked, not linked away from
  const languageSwitch = (className) => (
    <nav className={className} aria-label={ui.language}>
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={localizePath(l, here)}
          hrefLang={l}
          lang={l}
          className={styles.langLink}
          aria-current={l === lang ? "true" : undefined}
          title={ui.languageNames[l]}
          onClick={close}
        >
          <span aria-hidden="true">{l.toUpperCase()}</span>
          <span className="sr-only">{ui.languageNames[l]}</span>
        </Link>
      ))}
    </nav>
  );
  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${scrolled || open ? styles.scrolled : ""}`}>
      <div className={`container ${styles.inner}`}>
        <Link href={href("/")} className={styles.brand} onClick={close} aria-label={ui.homeLink}>
          <Image src="/agilix-logo.png" alt="" width={34} height={34} loading="eager" className={styles.logo} />
          <span>Agilix</span>
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {links.map((l) => (
            <Link
              key={l.href}
              href={href(l.href)}
              className={`${styles.link} ${isActive(l.href) ? styles.active : ""}`}
              aria-current={isActive(l.href) ? "page" : undefined}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {languageSwitch(styles.lang)}

        <Link href={href("/contact")} className={`btn btn--primary ${styles.cta}`}>
          {t.contact}
        </Link>

        <button
          type="button"
          className={`${styles.toggle} ${open ? styles.toggleOpen : ""}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={t.toggleMenu}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`} hidden={!open}>
        <nav aria-label="Mobile">
          <ul role="list" className={styles.sheetList}>
            {[{ href: "/", label: t.home }, ...links, { href: "/contact", label: t.contact }].map((l, i) => (
              <li key={l.href} style={{ "--i": i }}>
                <Link
                  href={href(l.href)}
                  onClick={close}
                  className={styles.sheetLink}
                  aria-current={here === l.href ? "page" : undefined}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {languageSwitch(styles.sheetLang)}
      </div>
    </header>
  );
}
