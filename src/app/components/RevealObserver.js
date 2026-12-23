"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Reveals any element marked `data-reveal` once it scrolls into view.
 * Siblings can be staggered with `style={{ "--reveal-i": n }}`.
 * Elements already on screen are shown before the `.js` class turns
 * hiding on, so the first paint never flashes empty.
 */
export default function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]:not(.is-visible)"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const viewport = window.innerHeight;
    nodes.forEach((n) => {
      if (n.getBoundingClientRect().top < viewport * 0.92) n.classList.add("is-visible");
    });
    document.documentElement.classList.add("js");

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    nodes.forEach((n) => {
      if (!n.classList.contains("is-visible")) io.observe(n);
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}
