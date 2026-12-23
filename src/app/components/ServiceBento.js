"use client";

import styles from "./ServiceBento.module.css";

const ICONS = {
  web: (
    <path d="M3 5.5A1.5 1.5 0 0 1 4.5 4h15A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5zM3 9h18M7 6.5h.01M9.5 6.5h.01" />
  ),
  pos: <path d="M5 3h14v10H5zM8 17h8M12 13v4M4 21h16M8 7h4M8 10h8" />,
  design: <path d="M4 20l4.5-1L19 8.5a2.1 2.1 0 0 0-3-3L5.5 16zM14.5 7l3 3M4 4h6M4 4v6" />,
  cloud: <path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5zM12 12v6M9.5 14.5 12 12l2.5 2.5" />,
  care: <path d="M12 3l7.5 3v5.5c0 4.5-3.2 8.2-7.5 9.5-4.3-1.3-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5" />,
};

/** Bento grid of services. A soft light follows the pointer across each tile. */
export default function ServiceBento({ services }) {
  const onMove = (e) => {
    const tile = e.currentTarget;
    const rect = tile.getBoundingClientRect();
    tile.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    tile.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <ul role="list" className={styles.grid}>
      {services.map((s, i) => (
        <li
          key={s.key}
          className={`${styles.tile} ${styles[s.key]}`}
          onPointerMove={onMove}
          data-reveal
          style={{ "--reveal-i": i }}
        >
          <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
            {ICONS[s.key]}
          </svg>
          <h3 className={styles.title}>{s.title}</h3>
          <p className={styles.desc}>{s.desc}</p>
          <ul role="list" className={styles.items}>
            {s.items.map((item) => (
              <li key={item} className="chip">
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
