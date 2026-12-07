import type { Metadata } from "next";
import Link from "next/link";
import { about, services } from "@/content/studio";
import { siteConfig } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatsGrid } from "@/components/sections/StatsGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { Logo } from "@/components/ui/Logo";
import { ArrowUpRight } from "@/components/ui/Icons";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Kantam Studio is a creative team in Ahmedabad turning ideas into meaningful designs — branding, logo design, websites, digital marketing and creative advertising design.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About Us"
        eyebrow={about.eyebrow}
        title={
          <>
            Good Ideas Deserve <span className="highlight">Great Design.</span>
          </>
        }
        intro={siteConfig.tagline}
      >
        <Link href="/contact" className="btn btn--dark">
          Work With Us <ArrowUpRight />
        </Link>
        <a href="#services" className="btn btn--outline">
          Our Services
        </a>
      </PageHero>

      {/* Story */}
      <section className="section" aria-labelledby="story-title">
        <div className={`container ${styles.story}`}>
          <div className={styles.storyText} data-reveal>
            <span className="eyebrow">Our Story</span>
            <h2 id="story-title" className={styles.storyTitle}>
              A creative team passionate about turning ideas into meaningful designs.
            </h2>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className={styles.para}>
                {p}
              </p>
            ))}
            <p className={styles.closing}>{about.closing}</p>
          </div>

          <aside className={styles.brandCard} data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <Logo className={styles.cardLogo} markColor="#0d140d" studioColor="#0d140d" />
            <ul className={styles.cardList}>
              {services.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>
                    <span>{s.number}</span> {s.title}
                  </a>
                </li>
              ))}
            </ul>
            <p className={styles.cardMotto}>{siteConfig.motto}</p>
          </aside>
        </div>
      </section>

      {/* Approach */}
      <section className="section section--tint" aria-labelledby="approach-title">
        <div className="container">
          <div data-reveal>
            <span className="eyebrow">Our Approach</span>
            <h2 id="approach-title" className={styles.approachTitle}>
              How we bring brands to life.
            </h2>
          </div>
          <ol className={styles.steps}>
            {about.approach.map((step, i) => (
              <li key={step.word} className={styles.step} data-reveal style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}>
                <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
                <h3 className={styles.stepWord}>{step.word}</h3>
                <p className={styles.stepText}>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ServicesGrid />
      <StatsGrid />
      <CtaBand />
    </>
  );
}
