import { stats } from "@/content/studio";
import { CountUp } from "@/components/ui/CountUp";
import styles from "./StatsGrid.module.css";

/** "Our Work. Our Numbers." — key studio metrics. Reusable on Home later. */
export function StatsGrid() {
  return (
    <section className="section section--dark" aria-labelledby="stats-title">
      <div className="container">
        <div className={styles.head} data-reveal>
          <span className="eyebrow">Our Work. Our Numbers.</span>
          <h2 id="stats-title" className={styles.title}>
            Creativity Backed by <span className="text-lime">Experience.</span>
          </h2>
        </div>

        <dl className={styles.grid}>
          {stats.map((s, i) => (
            <div key={s.label} className={styles.item} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <dt className={styles.label}>{s.label}</dt>
              <dd className={styles.value}>
                <CountUp to={s.value} />
                <span className={styles.suffix}>{s.suffix}</span>
              </dd>
              <dd className={styles.desc}>{s.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
