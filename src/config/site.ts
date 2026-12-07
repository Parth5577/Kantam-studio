/**
 * Global site configuration — the single source of truth for brand,
 * navigation and contact details used by the Header, Footer and pages.
 *
 * Contact + footer details sourced from https://kantamgraphics.com/ (contact page).
 */

export const siteConfig = {
  name: "Kantam Studio",
  shortName: "Kantam",
  url: "https://kantamgraphics.com",
  tagline: "Creative Thinking. Strategic Design. Digital Growth.",
  motto: "We Think. We Create. We Make Brands Matter.",
  description:
    "Kantam Studio is a creative design studio in Ahmedabad offering brand strategy & identity, logo design, website design & development, digital marketing and creative advertising design.",

  contact: {
    phoneDisplay: "+91 87338 68761",
    phoneHref: "tel:+918733868761",
    email: "nikunjpanchal503@gmail.com",
    address: "Ahmedabad, Gujarat, India.",
    // Coordinates of the studio pin used on kantamgraphics.com
    mapQuery: "22.978564779204735,72.60612187531252",
    // Business hours are not published on kantamgraphics.com — set a value to show it.
    hours: null as string | null,
  },

  whatsapp: {
    number: "918733868761",
    defaultMessage: "Hi Kantam Studio! I'd like to discuss a project.",
  },

  /** Leave a URL empty to hide that icon (the live site has no profile links yet). */
  social: {
    instagram: "",
    facebook: "",
    linkedin: "",
  },

  credit: {
    label: "Kantam Graphics",
    href: "https://kantamgraphics.com/",
  },
} as const;

export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
] as const;

export function whatsappLink(message: string = siteConfig.whatsapp.defaultMessage) {
  return `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
