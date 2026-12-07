import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./PageHero.module.css";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumb: string;
  children?: ReactNode;
};

/** Inner-page hero: breadcrumb, eyebrow, oversized headline, optional intro + actions. */
export function PageHero({ eyebrow, title, intro, breadcrumb, children }: PageHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <nav aria-label="Breadcrumb" className={styles.crumbs}>
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{breadcrumb}</li>
          </ol>
        </nav>
        <span className="eyebrow">{eyebrow}</span>
        <h1 className={styles.title}>{title}</h1>
        {intro && <p className={styles.intro}>{intro}</p>}
        {children && <div className={styles.actions}>{children}</div>}
      </div>
      <div className={styles.shapes} aria-hidden>
        <span className={styles.ring} />
        <span className={styles.dot} />
      </div>
    </section>
  );
}
