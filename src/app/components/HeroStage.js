"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations";
import styles from "./HeroStage.module.css";

const SHOTS = {
  left: {
    src: "/screenshots/posAgilix-saas-pos-platform-dashboard.png",
    url: "invoice-manajemen.agilix.id",
  },
  center: {
    src: "/screenshots/agilix-pos-laporan-penjualan.jpg",
    url: "pos.agilix.id/reports/sales",
  },
  right: {
    src: "/screenshots/agilix-pos-buka-shift.jpg",
    url: "pos.agilix.id/shift",
  },
};

/**
 * Three real product screens. The stage tilts toward the pointer and the
 * side screens fan out as the page scrolls. Both effects write CSS custom
 * properties only, so React never re-renders during motion.
 */
export default function HeroStage({ label }) {
  const ref = useRef(null);
  const { lang } = useLanguage();
  const alts = translations[lang].ui.heroShots;

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const progress = Math.min(Math.max(1 - rect.top / window.innerHeight, 0), 1.4);
        el.style.setProperty("--scroll", progress.toFixed(3));
      });
    };

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--tilt-x", (y * -5).toFixed(2));
      el.style.setProperty("--tilt-y", (x * 7).toFixed(2));
    };
    const onLeave = () => {
      el.style.setProperty("--tilt-x", "0");
      el.style.setProperty("--tilt-y", "0");
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) {
      el.addEventListener("pointermove", onMove);
      el.addEventListener("pointerleave", onLeave);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <figure className={styles.stage} ref={ref} aria-label={label}>
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.rig}>
        {["left", "right", "center"].map((pos) => (
          <div key={pos} className={`frame ${styles.shot} ${styles[pos]}`}>
            <div className="frame__bar">{SHOTS[pos].url}</div>
            <Image
              src={SHOTS[pos].src}
              alt={alts[pos]}
              width={1919}
              height={909}
              {...(pos === "center" ? { loading: "eager", fetchPriority: "high" } : {})}
              sizes={pos === "center" ? "(max-width: 900px) 92vw, 880px" : "(max-width: 900px) 60vw, 560px"}
            />
          </div>
        ))}
      </div>
    </figure>
  );
}
