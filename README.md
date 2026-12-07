# Kantam Studio — Website

Next.js (App Router) + TypeScript + CSS Modules. No UI framework, fonts self-hosted.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Pages

| Route      | What it shows                                                                 |
|------------|--------------------------------------------------------------------------------|
| `/`        | Header + Footer only (sections plug in later — see below)                      |
| `/about`   | Story, approach, 5 services, stats (100+ / 200+ / 40+ / 100%), CTA             |
| `/contact` | Contact channels, studio visual + WhatsApp chat, validated form, map           |

## Where things live

```
src/
  config/site.ts          ← phone, email, address, WhatsApp, socials, nav (edit here)
  content/studio.ts       ← services, stats, about copy (from Kantam Studio.docx)
  app/
    layout.tsx            ← global Header + Footer + floating WhatsApp button
    page.tsx              ← Home (renders the homeSections registry)
    about/ contact/       ← pages
    api/contact/route.ts  ← form endpoint (validation + forwarding)
    globals.css           ← brand tokens: colours, type, buttons
  components/
    layout/               ← Header, Footer, WhatsAppFloat
    sections/             ← PageHero, ServicesGrid, StatsGrid, CtaBand (reusable)
    home/sections.tsx     ← Home section registry
    contact/              ← ContactForm, ContactVisual
    ui/                   ← Logo (inline SVG), Icons, CountUp, RevealObserver
```

## Adding Home sections

Open `src/components/home/sections.tsx` and add components to `homeSections`.
`ServicesGrid` and `StatsGrid` are already built and can be dropped in as-is.

## Brand

- Lime `#CEDC28` and ink `#0D140D` — taken from the logo vector.
- Display: **Unbounded** (wide, geometric — matches the KANTAM wordmark).
- Body: **Manrope**.

## Contact form

The form validates on the client and again on the server, then POSTs the enquiry as JSON to
`CONTACT_FORM_ENDPOINT` (copy `.env.example` to `.env.local`). This works with Formspree,
Web3Forms (also set `CONTACT_FORM_ACCESS_KEY`), Getform, or a Zapier/Make webhook.

- In development without an endpoint, enquiries are logged to the terminal.
- In production without an endpoint, the form shows an error and points visitors to WhatsApp.

## To-do / placeholders

- **Contact photo:** drop a photo in `public/images/` and use
  `<ContactVisual imageSrc="/images/your-photo.jpg" />` in `src/app/contact/page.tsx`.
  Until then a brand illustration is shown.
- **Social links:** the live site's Facebook/Instagram/LinkedIn links point to `#`, so they are hidden.
  Add URLs in `siteConfig.social` and the icons appear in the footer automatically.
- **Business hours:** not published on the live site; set `siteConfig.contact.hours` to show them.
