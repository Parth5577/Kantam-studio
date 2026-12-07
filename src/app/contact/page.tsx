import type { Metadata } from "next";
import { siteConfig, whatsappLink } from "@/config/site";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactVisual } from "@/components/contact/ContactVisual";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Kantam Studio, Ahmedabad — call +91 87338 68761, email us, chat on WhatsApp or send a message about your branding, logo, website or marketing project.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const { contact } = siteConfig;

  const channels = [
    { icon: PhoneIcon, label: "Call us", value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: MailIcon, label: "Email us", value: contact.email, href: `mailto:${contact.email}` },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat instantly", href: whatsappLink(), external: true },
    {
      icon: MapPinIcon,
      label: "Visit us",
      value: contact.address,
      href: `https://www.google.com/maps/search/?api=1&query=${contact.mapQuery}`,
      external: true,
    },
    ...(contact.hours ? [{ icon: ClockIcon, label: "Studio hours", value: contact.hours }] : []),
  ];

  return (
    <>
      <PageHero
        breadcrumb="Contact Us"
        eyebrow="Contact Kantam Studio"
        title={
          <>
            Let&apos;s build a brand <span className="highlight">people remember.</span>
          </>
        }
        intro="Have a project in mind — a new identity, a logo refresh, a website or a campaign? Tell us about it and we'll get back to you."
      />

      {/* Quick contact channels */}
      <section className={styles.channelsWrap} aria-label="Contact details">
        <div className="container">
          <ul className={styles.channels}>
            {channels.map(({ icon: Icon, label, value, href, ...rest }) => {
              const external = "external" in rest && rest.external;
              const inner = (
                <>
                  <span className={styles.channelIcon}>
                    <Icon />
                  </span>
                  <span className={styles.channelLabel}>{label}</span>
                  <span className={styles.channelValue}>{value}</span>
                </>
              );
              return (
                <li key={label} data-reveal>
                  {href ? (
                    <a
                      href={href}
                      className={styles.channel}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className={styles.channel}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Visual + form */}
      <section className="section" aria-labelledby="form-title">
        <div className={`container ${styles.grid}`}>
          {/* To use a real photo: <ContactVisual imageSrc="/images/contact-studio.jpg" /> */}
          <div data-reveal>
            <ContactVisual />
          </div>

          <div className={styles.formCard} data-reveal style={{ ["--reveal-delay" as string]: "120ms" }}>
            <span className="eyebrow">Send a message</span>
            <h2 id="form-title" className={styles.formTitle}>
              Tell us about your project.
            </h2>
            <p className={styles.formIntro}>Share a few details and our team will reach out with next steps.</p>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className={styles.mapSection} aria-label="Studio location map">
        <div className="container">
          <div className={styles.map}>
            <iframe
              title="Kantam Studio location — Ahmedabad, Gujarat"
              src={`https://maps.google.com/maps?q=${contact.mapQuery}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
