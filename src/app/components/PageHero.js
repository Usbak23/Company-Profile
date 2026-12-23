import styles from "./PageHero.module.css";

/** Opening block for inner pages: large display title, one supporting paragraph. */
export default function PageHero({ title, subtitle, children }) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <h1 className={styles.title}>{title}</h1>
        {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        {children ? <div className={styles.actions}>{children}</div> : null}
      </div>
    </section>
  );
}
