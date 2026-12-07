/**
 * Studio content from "Kantam Studio.docx".
 * Shared by About now, and by the Home page sections later.
 */

export type Service = {
  id: string;
  number: string;
  title: string;
  headline: string;
  summary: string;
};

export const services: Service[] = [
  {
    id: "brand-strategy",
    number: "01",
    title: "Brand Strategy & Identity",
    headline: "Build a Brand That People Remember.",
    summary:
      "A strong brand is more than a logo — it's the story you tell, the values you represent and the impression you leave behind. We build meaningful identities that stand out and connect with the right audience.",
  },
  {
    id: "logo-design",
    number: "02",
    title: "Logo Design",
    headline: "Make Your First Impression Unforgettable.",
    summary:
      "Your logo is often the first thing people notice. We create distinctive logos and visual identities that capture your brand's personality — whether you're launching something new or refreshing what you have.",
  },
  {
    id: "web-design",
    number: "03",
    title: "Website Design & Development",
    headline: "Your Business Deserves a Powerful Online Presence.",
    summary:
      "Modern, responsive and user-friendly websites that pair attractive visuals with smooth functionality — digital experiences that engage visitors and help turn them into customers.",
  },
  {
    id: "digital-marketing",
    number: "04",
    title: "Digital Marketing & Social Media",
    headline: "Turn Your Online Presence Into Real Opportunities.",
    summary:
      "Engaging social content, creative campaigns and strategic digital marketing that grow awareness and make every digital interaction count.",
  },
  {
    id: "advertising-design",
    number: "05",
    title: "Creative & Advertising Design",
    headline: "Big Ideas. Bold Designs. Lasting Impressions.",
    summary:
      "From eye-catching advertising materials to impactful exhibition spaces, we create visuals that communicate your message, capture attention and strengthen your brand presence.",
  },
];

export type Stat = { value: number; suffix: string; label: string; description: string };

export const stats: Stat[] = [
  {
    value: 100,
    suffix: "+",
    label: "Creative Advertising Designs",
    description: "Exhibition spaces designed and delivered with creativity and purpose.",
  },
  {
    value: 200,
    suffix: "+",
    label: "Design Projects Completed",
    description: "Branding, catalogues, corporate brochures and creative design projects.",
  },
  {
    value: 40,
    suffix: "+",
    label: "Active Clients",
    description: "Businesses currently working with us to bring their ideas to life.",
  },
  {
    value: 100,
    suffix: "%",
    label: "Creative Commitment",
    description: "Dedicated to bringing every creative vision to life.",
  },
];

export const about = {
  eyebrow: "About Kantam Studio",
  headline: "Good Ideas Deserve Great Design.",
  paragraphs: [
    "We are Kantam Studio, a creative team passionate about turning ideas into meaningful designs. We help businesses bring their vision to life through branding, logo design, websites, digital marketing, and creative solutions.",
    "We love exploring new ideas, thinking creatively, and finding the right way to make every brand stand out. From small businesses to growing companies, we work closely with our clients to understand their needs and create designs that connect with people.",
  ],
  closing: "For us, every project is an opportunity to create something different, purposeful, and memorable.",
  approach: [
    { word: "We Think.", text: "We start by understanding your vision, your audience and what makes you different." },
    { word: "We Create.", text: "We explore ideas freely, then shape them into a consistent, purposeful visual identity." },
    { word: "We Make Brands Matter.", text: "We deliver designs that connect with people and keep working for your business." },
  ],
};
