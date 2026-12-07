import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./WhatsAppFloat.module.css";

/** Persistent WhatsApp chat button shown on every page. */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.float}
      aria-label="Chat with Kantam Studio on WhatsApp"
    >
      <WhatsAppIcon />
      <span className={styles.label}>Chat with us</span>
    </a>
  );
}
