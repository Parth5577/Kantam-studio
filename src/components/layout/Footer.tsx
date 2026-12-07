import Link from "next/link";
import { mainNav, siteConfig, whatsappLink } from "@/config/site";
import { services } from "@/content/studio";
import { Logo } from "@/components/ui/Logo";
import { NavLink } from "@/components/ui/NavLink";
import {
  ArrowUpRight,
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/Icons";
import styles from "./Footer.module.css";

const socialIcons = { instagram: InstagramIcon, facebook: FacebookIcon, linkedin: LinkedInIcon } as const;

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;
  const socials = (Object.entries(siteConfig.social) as [keyof typeof socialIcons, string][]).filter(([, url]) => url);

  return (
    <footer className={styles.footer}>
      <div className="container">
        {/* Statement + CTA */}
        <div className={styles.top}>
          <p className={styles.statement}>
            We Think. We Create.
            <br />
            We Make <span className="text-lime">Brands Matter.</span>
          </p>
          <div className={styles.topActions}>
            <Link href="/contact" className="btn btn--lime">
              Start a Project <ArrowUpRight />
            </Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">
              <WhatsAppIcon /> WhatsApp Us
            </a>
          </div>
        </div>

        {/* Columns */}
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <NavLink href="/" aria-label={`${siteConfig.name} — Home`} className={styles.brand}>
              <Logo className={styles.logo} studioColor="#f2f4ea" />
            </NavLink>
            <p className={styles.tagline}>{siteConfig.tagline}</p>
            <p className={styles.about}>
              A creative studio in Ahmedabad helping businesses grow through branding, logo design, websites, digital
              marketing and creative advertising design.
            </p>
            <div className={styles.socials}>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Kantam Studio on WhatsApp"
              >
                <WhatsAppIcon />
              </a>
              {socials.map(([key, url]) => {
                const Icon = socialIcons[key];
                return (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Kantam Studio on ${key}`}>
                    <Icon />
                  </a>
                );
              })}
              <a href={`mailto:${contact.email}`} aria-label="Email Kantam Studio">
                <MailIcon />
              </a>
            </div>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className={styles.heading}>Quick Links</h2>
            <ul className={styles.list}>
              {mainNav.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services">
            <h2 className={styles.heading}>Services</h2>
            <ul className={styles.list}>
              {services.map((s) => (
                <li key={s.id}>
                  <Link href={`/about#${s.id}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className={styles.heading}>Get in Touch</h2>
            <ul className={`${styles.list} ${styles.contactList}`}>
              <li>
                <MapPinIcon />
                <address>{contact.address}</address>
              </li>
              <li>
                <PhoneIcon />
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </li>
              <li>
                <MailIcon />
                <a href={`mailto:${contact.email}`} className={styles.email}>
                  {contact.email}
                </a>
              </li>
              {contact.hours && (
                <li>
                  <ClockIcon />
                  <span>{contact.hours}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={styles.bottom}>
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>
            Designed By :{" "}
            <a href={siteConfig.credit.href} target="_blank" rel="noopener noreferrer">
              {siteConfig.credit.label}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
