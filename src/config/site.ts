export type NavItem = {
  label: string;
  href: string;
};

/** Default canonical URL. Override per environment with NEXT_PUBLIC_SITE_URL. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://smartersolution.com";

export const siteConfig = {
  name: "Smarter Solution",
  legalName: "Smarters Company Limited",
  tagline: "Technology That Makes Life Smarter.",
  message:
    "We design and develop innovative digital solutions that help businesses grow, work smarter, and achieve more.",
  heroMessage:
    "We build powerful websites, mobile applications, and intelligent business systems that transform ideas into practical digital solutions.",
  description:
    "Smarter Solution is the digital technology brand of Smarters Company Limited. We design and build websites, mobile apps, custom software and management systems that help businesses simplify operations and grow.",
  url: siteUrl,
  locale: "en_US",
  contact: {
    email: "info.smartersolution@gmail.com",
    location: "Dar es Salaam, Tanzania",
    availability: "Available for new projects",
    phone: "0616421613",
    whatsapp: "255710491613",
  },
  contactPage: {
    title: "Contact us",
    description:
      "Tell us about your project and we will come back with a practical next step, whether that is a short scoping call or a quote.",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/#services" },
    { label: "Why us", href: "/#why-us" },
    { label: "Our work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavItem[],
  cta: {
    label: "Start a project",
    href: "/contact",
  },
  footer: {
    company: [
      { label: "About us", href: "/#about" },
      { label: "Our process", href: "/#process" },
      { label: "Our work", href: "/#work" },
      { label: "Contact", href: "/contact" },
    ] satisfies NavItem[],
    services: [
      { label: "Website development", href: "/#services" },
      { label: "Mobile applications", href: "/#services" },
      { label: "Custom software", href: "/#services" },
      { label: "Management systems", href: "/#services" },
    ] satisfies NavItem[],
  },
  capabilities: [
    "Websites",
    "Mobile apps",
    "Custom software",
    "Management systems",
  ],
} as const;

export type ContactSettings = typeof siteConfig.contact;
export type ContactPageSettings = typeof siteConfig.contactPage;
