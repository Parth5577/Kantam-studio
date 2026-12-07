import Link from "next/link";
import { whatsappLink } from "@/config/site";
import { ArrowUpRight, WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./CtaBand.module.css";

type Props = { title?: string; text?: string };

/** Lime call-to-action band. Reusable across pages. */
export function CtaBand({
  title = "Have an idea? Let's make it matter.",
  text = "Tell us about your brand, your goals and your timeline — we'll get back to you with how we can help.",
}: Props) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <div className={styles.band} data-reveal>
          <div>
            <h2 id="cta-title" className={styles.title}>
              {title}
            </h2>
            <p className={styles.text}>{text}</p>
          </div>
          <div className={styles.actions}>
            <Link href="/contact" className="btn btn--dark">
              Contact Us <ArrowUpRight />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--outline">
              <WhatsAppIcon /> WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
