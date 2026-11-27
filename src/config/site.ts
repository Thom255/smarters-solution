export type NavItem = {
  label: string;
  href: string;
};

/** Default canonical URL. Override per environment with NEXT_PUBLIC_SITE_URL. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://smartersolution.com";

export const siteConfig = {
  name: "Smarters Solution",
  legalName: "Smarters Company Limited",
  tagline: "Innovative Solutions, Smarter Future.",
  message:
    "We are a leading technology company in Tanzania, delivering cutting-edge software, reliable IT services and innovative digital solutions to help businesses grow and succeed.",
  heroHeadlinePrefix: "Innovative Solutions,",
  heroHeadlineHighlight: "Smarter Future.",
  heroMessage:
    "We are a leading technology company in Tanzania, delivering cutting-edge software, reliable IT services and innovative digital solutions to help businesses grow and succeed.",
  description:
    "Smarters Solution is a leading technology company in Tanzania, delivering cutting-edge software, reliable IT services and innovative digital solutions to help businesses grow and succeed.",
  url: siteUrl,
  locale: "en_US",
  contact: {
    email: "info@smartersolution.com",
    secondaryEmail: "info.smartersolution@gmail.com",
    location: "Dar es Salaam, Tanzania",
    availability: "Available for new projects",
    phone: "0616421613",
    whatsapp: "255710491613",
    hours: "Mon – Fri: 8:00 AM – 5:00 PM",
  },
  contactPage: {
    title: "Get In Touch",
    description:
      "We'd love to hear from you. Reach out to us for any inquiries, partnership or support.",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/#about" },
    { label: "Our Services", href: "/#services" },
    { label: "Our Work", href: "/#work" },
    { label: "Careers", href: "/#careers" },
    { label: "Contact Us", href: "/#contact" },
  ] satisfies NavItem[],
  cta: {
    label: "Get in Touch",
    href: "/#contact",
  },
  footer: {
    company: [
      { label: "Home", href: "/" },
      { label: "About Us", href: "/#about" },
      { label: "Our Services", href: "/#services" },
      { label: "Our Work", href: "/#work" },
      { label: "Careers", href: "/#careers" },
      { label: "Contact Us", href: "/#contact" },
    ] satisfies NavItem[],
    services: [
      { label: "Software Development", href: "/#services" },
      { label: "IT Consulting", href: "/#services" },
      { label: "Cybersecurity", href: "/#services" },
      { label: "Cloud Solutions", href: "/#services" },
      { label: "IT Support & Maintenance", href: "/#services" },
      { label: "Digital Transformation", href: "/#services" },
    ] satisfies NavItem[],
  },
  capabilities: [
    "Software Development",
    "IT Consulting",
    "Cybersecurity",
    "Cloud Solutions",
  ],
} as const;

export type ContactSettings = typeof siteConfig.contact;
export type ContactPageSettings = typeof siteConfig.contactPage;
