import styles from "./TechMarquee.module.css";

/** Endless strip of the tools we ship with. Pauses on hover; static when motion is reduced. */
export default function TechMarquee({ title, items }) {
  const row = (hidden) => (
    <ul role="list" className={styles.row} aria-hidden={hidden || undefined}>
      {items.map((name) => (
        <li key={name}>{name}</li>
      ))}
    </ul>
  );

  return (
    <section className={styles.band} aria-label={title}>
      <div className={`container ${styles.head}`}>
        <h2 className={styles.title}>{title}</h2>
      </div>
      <div className={styles.viewport}>
        <div className={styles.track}>
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
