"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav, siteConfig, whatsappLink } from "@/config/site";
import { Logo } from "@/components/ui/Logo";
import { scrollToTopIfCurrent } from "@/components/ui/ScrollToTop";
import { ArrowUpRight, CloseIcon, MailIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/Icons";
import styles from "./Header.module.css";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  // Lock page scroll + close on Escape while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={`container ${styles.bar}`}>
        <Link
          href="/"
          className={styles.brand}
          aria-label={`${siteConfig.name} — Home`}
          onClick={() => scrollToTopIfCurrent("/", pathname)}
        >
          <Logo className={styles.logo} studioColor="#f2f4ea" />
        </Link>

        <nav className={styles.nav} aria-label="Main">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`${styles.link} ${isActive(item.href) ? styles.active : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => scrollToTopIfCurrent(item.href, pathname)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <Link href="/contact" className={`btn btn--lime ${styles.cta}`}>
            Let&apos;s Talk <ArrowUpRight />
          </Link>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`${styles.panel} ${open ? styles.panelOpen : ""}`} aria-hidden={!open} inert={!open}>
        <nav aria-label="Mobile">
          <ul className={styles.panelNav}>
            {mainNav.map((item, i) => (
              <li key={item.href} style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}>
                <Link
                  href={item.href}
                  className={`${styles.panelLink} ${isActive(item.href) ? styles.panelActive : ""}`}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => {
                    setOpen(false);
                    scrollToTopIfCurrent(item.href, pathname);
                  }}
                >
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.panelFooter}>
          <a href={siteConfig.contact.phoneHref}>
            <PhoneIcon /> {siteConfig.contact.phoneDisplay}
          </a>
          <a href={`mailto:${siteConfig.contact.email}`}>
            <MailIcon /> {siteConfig.contact.email}
          </a>
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn--whatsapp btn--block">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}
