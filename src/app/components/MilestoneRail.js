"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import translations from "../translations";
import styles from "./MilestoneRail.module.css";

/** Smoothly counts from the previous value to `value`. */
function useCountTo(value, duration = 700) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);

  useEffect(() => {
    const start = from.current;
    if (start === value) return;
    const span = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : duration;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now) => {
      const k = span ? Math.min((now - t0) / span, 1) : 1;
      const eased = 1 - Math.pow(1 - k, 3);
      const next = Math.round(start + (value - start) * eased);
      from.current = next;
      setShown(next);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return shown;
}

/**
 * The eight delivery checkpoints. As the reader scrolls, the rail fills,
 * the current step lights up and the "paid so far" meter climbs to match
 * the payments attached to the steps already passed.
 */
export default function MilestoneRail({ title, desc, steps, id }) {
  const listRef = useRef(null);
  const { lang } = useLanguage();
  const ui = translations[lang].ui;
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const items = Array.from(list.children);

    let raf = 0;
    const update = () => {
      const line = window.innerHeight * 0.55;
      const rect = list.getBoundingClientRect();
      const fill = Math.min(Math.max((line - rect.top) / rect.height, 0), 1);
      list.style.setProperty("--fill", fill.toFixed(4));

      let current = -1;
      items.forEach((item, i) => {
        if (item.getBoundingClientRect().top < line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const paid = steps.slice(0, active + 1).reduce((sum, s) => sum + (s.payment || 0), 0);
  const paidShown = useCountTo(paid);

  return (
    <div className={styles.layout} id={id}>
      <div className={styles.aside}>
        <div className={styles.sticky}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.desc}>{desc}</p>

          <div className={styles.meter} aria-live="polite">
            <div className={styles.meterHead}>
              <span>{ui.paidSoFar}</span>
              <strong>{paidShown}%</strong>
            </div>
            <div className={styles.meterBar} role="presentation">
              <span style={{ width: `${paidShown}%` }} />
            </div>
            <p className={styles.meterNote}>
              {active < 0 ? ui.scrollSteps : ui.stepOf(active + 1, steps.length, steps[active].title)}
            </p>
          </div>
        </div>
      </div>

      <ol className={styles.list} ref={listRef}>
        {steps.map((step, i) => (
          <li
            key={step.title}
            className={`${styles.step} ${i <= active ? styles.passed : ""} ${i === active ? styles.current : ""}`}
          >
            <span className={styles.node} aria-hidden="true">
              {i + 1}
            </span>
            <div className={styles.body}>
              <h3 className={styles.stepTitle}>
                {step.title}
                {step.payment ? <span className={styles.payment}>{ui.payment(step.payment)}</span> : null}
              </h3>
              <p>{step.desc}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
