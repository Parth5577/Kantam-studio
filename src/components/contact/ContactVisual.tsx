import Image from "next/image";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./ContactVisual.module.css";

type Props = {
  /**
   * Optional studio photo (e.g. "/images/contact-studio.jpg" placed in /public/images).
   * When omitted, a brand illustration of a designer's workspace is shown instead.
   */
  imageSrc?: string;
  imageAlt?: string;
};

export function ContactVisual({ imageSrc, imageAlt = "Inside the Kantam Studio workspace" }: Props) {
  return (
    <figure className={styles.visual}>
      {imageSrc ? (
        <Image src={imageSrc} alt={imageAlt} fill sizes="(max-width: 900px) 100vw, 50vw" className={styles.photo} priority />
      ) : (
        <StudioIllustration />
      )}

      <figcaption className={styles.overlay}>
        <p className={styles.kicker}>Quickest way to reach us</p>
        <p className={styles.big}>Chat with the studio on WhatsApp.</p>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp">
          <WhatsAppIcon /> Start WhatsApp Chat
        </a>
      </figcaption>
    </figure>
  );
}

/** Original vector illustration: a designer's canvas — pen-tool curve, swatches, type specimen, cursor. */
function StudioIllustration() {
  return (
    <svg className={styles.art} viewBox="0 0 600 640" role="img" aria-label="Illustration of a design canvas with a pen-tool curve, colour swatches and type specimen">
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="rgba(242,244,234,0.12)" />
        </pattern>
      </defs>
      <rect width="600" height="640" fill="#0d140d" />
      <rect width="600" height="640" fill="url(#grid)" />

      {/* Big lime ring */}
      <circle cx="470" cy="120" r="120" fill="none" stroke="#cedc28" strokeWidth="44" />

      {/* Artboard */}
      <g transform="translate(70 70) rotate(-4)">
        <rect width="300" height="220" rx="16" fill="#f5f6ef" />
        <text x="24" y="60" fontFamily="Unbounded Variable, Unbounded, sans-serif" fontWeight="800" fontSize="46" fill="#0d140d">
          Aa
        </text>
        <text x="24" y="92" fontFamily="Manrope Variable, Manrope, sans-serif" fontWeight="700" fontSize="13" fill="#4b544b">
          Brand typeface · Display
        </text>
        <rect x="24" y="118" width="250" height="8" rx="4" fill="#ebede2" />
        <rect x="24" y="136" width="190" height="8" rx="4" fill="#ebede2" />
        {/* swatches */}
        <circle cx="44" cy="186" r="18" fill="#cedc28" />
        <circle cx="88" cy="186" r="18" fill="#0d140d" />
        <circle cx="132" cy="186" r="18" fill="#ebede2" stroke="#0d140d" strokeOpacity=".15" />
        <text x="166" y="191" fontFamily="Manrope Variable, Manrope, sans-serif" fontWeight="700" fontSize="12" fill="#0d140d">
          #CEDC28
        </text>
      </g>

      {/* Pen tool bezier */}
      <path d="M90 470 C 190 330, 330 600, 470 400" fill="none" stroke="#cedc28" strokeWidth="5" strokeLinecap="round" />
      <g stroke="rgba(242,244,234,0.55)" strokeWidth="1.5">
        <line x1="90" y1="470" x2="190" y2="330" />
        <line x1="470" y1="400" x2="330" y2="600" />
      </g>
      <g fill="#0d140d" stroke="#f2f4ea" strokeWidth="2.5">
        <rect x="80" y="460" width="20" height="20" />
        <rect x="460" y="390" width="20" height="20" />
      </g>
      <g fill="#f2f4ea">
        <circle cx="190" cy="330" r="7" />
        <circle cx="330" cy="600" r="7" />
      </g>

      {/* Sticky note */}
      <g transform="translate(372 230) rotate(6)">
        <rect width="170" height="140" rx="10" fill="#cedc28" />
        <text x="20" y="54" fontFamily="Unbounded Variable, Unbounded, sans-serif" fontWeight="800" fontSize="30" fill="#0d140d">
          Hello!
        </text>
        <text x="20" y="86" fontFamily="Manrope Variable, Manrope, sans-serif" fontWeight="700" fontSize="13" fill="#0d140d">
          Let&apos;s make your
        </text>
        <text x="20" y="106" fontFamily="Manrope Variable, Manrope, sans-serif" fontWeight="700" fontSize="13" fill="#0d140d">
          brand matter.
        </text>
      </g>

      {/* Cursor */}
      <g transform="translate(300 420) rotate(-10)">
        <path d="M0 0 L0 46 L12 35 L21 56 L30 52 L21 31 L37 31 Z" fill="#f2f4ea" stroke="#0d140d" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
