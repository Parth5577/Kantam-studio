import { services } from "@/content/studio";
import styles from "./ServicesGrid.module.css";

type Props = {
  eyebrow?: string;
  title?: string;
  intro?: string;
};

/** Five core services from the brief. Reusable on Home later. */
export function ServicesGrid({
  eyebrow = "Our Services",
  title = "Everything your brand needs to stand out.",
  intro = "From the first idea to the final campaign, we bring strategy, design and digital together under one roof.",
}: Props) {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 id="services-title" className={styles.title}>
              {title}
            </h2>
          </div>
          <p className={styles.intro}>{intro}</p>
        </div>

        <ul className={styles.grid}>
          {services.map((s, i) => (
            <li
              key={s.id}
              id={s.id}
              className={styles.card}
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}
            >
              <span className={styles.num}>{s.number}</span>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.headline}>{s.headline}</p>
              <p className={styles.summary}>{s.summary}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
