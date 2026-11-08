import {
  Boxes,
  Code2,
  Globe2,
  GraduationCap,
  LayoutDashboard,
  LifeBuoy,
  Plug,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  capabilities: string[];
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    shortTitle: "Websites",
    summary:
      "Fast, responsive and search-optimised websites that present your brand with confidence and turn visitors into customers.",
    capabilities: [
      "Corporate and marketing sites",
      "Landing pages built to convert",
      "Performance and SEO tuning",
    ],
    icon: Globe2,
  },
  {
    slug: "mobile-application-development",
    title: "Mobile App Development",
    shortTitle: "Mobile apps",
    summary:
      "Native-quality iOS and Android applications designed around real users, real devices and measurable business goals.",
    capabilities: [
      "Cross-platform development",
      "Offline-first data sync",
      "Store launch and release support",
    ],
    icon: Smartphone,
  },
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom software",
    summary:
      "Purpose-built software for the workflows that off-the-shelf tools do not fit, engineered to grow with your organisation.",
    capabilities: [
      "Discovery and solution design",
      "Scalable cloud architecture",
      "Long-term maintenance",
    ],
    icon: Code2,
  },
  {
    slug: "business-management-systems",
    title: "Business Management Systems",
    shortTitle: "Business systems",
    summary:
      "One connected platform for sales, staff, finance and reporting so every team works from the same source of truth.",
    capabilities: [
      "Sales and invoicing",
      "HR and payroll workflows",
      "Live reporting dashboards",
    ],
    icon: LayoutDashboard,
  },
  {
    slug: "inventory-management-systems",
    title: "Inventory Management Systems",
    shortTitle: "Inventory",
    summary:
      "Track stock across shops and warehouses with confidence, from purchase order to final sale, without spreadsheets.",
    capabilities: [
      "Multi-location stock control",
      "Barcode and QR scanning",
      "Low-stock alerts and reordering",
    ],
    icon: Boxes,
  },
  {
    slug: "school-management-systems",
    title: "School Management Systems",
    shortTitle: "School systems",
    summary:
      "Admissions, attendance, results and fees handled in one secure system for administrators, teachers, students and parents.",
    capabilities: [
      "Admissions and student records",
      "Attendance and results",
      "Fees and parent portal",
    ],
    icon: GraduationCap,
  },
  {
    slug: "hospital-management-systems",
    title: "Hospital Management Systems",
    shortTitle: "Hospital systems",
    summary:
      "Patient records, appointments, pharmacy and billing organised end to end for faster, safer and better coordinated care.",
    capabilities: [
      "Patient records and history",
      "Appointments and scheduling",
      "Pharmacy and billing",
    ],
    icon: Stethoscope,
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Solutions",
    shortTitle: "E-commerce",
    summary:
      "Online stores engineered to load fast, sell smoothly and scale with demand, with the payment and delivery flows your customers expect.",
    capabilities: [
      "Storefront and checkout",
      "Payments and delivery integration",
      "Analytics and growth support",
    ],
    icon: ShoppingBag,
  },
  {
    slug: "api-development-and-integration",
    title: "API Development & Integration",
    shortTitle: "APIs",
    summary:
      "Connect your systems, partners and service providers through secure, reliable and well-documented APIs.",
    capabilities: [
      "REST and GraphQL APIs",
      "Payment and messaging gateways",
      "Third-party integrations",
    ],
    icon: Plug,
  },
  {
    slug: "it-consultancy-and-support",
    title: "IT Consultancy and Technical Support",
    shortTitle: "Consultancy",
    summary:
      "Practical technology guidance and dependable support so your team can focus on the business instead of the systems.",
    capabilities: [
      "Technology audits and roadmaps",
      "Cloud and infrastructure advice",
      "Maintenance and support plans",
    ],
    icon: LifeBuoy,
  },
];

/** Services highlighted on the homepage, in display order. */
const homepageServiceSlugs = [
  "website-development",
  "mobile-application-development",
  "custom-software-development",
  "business-management-systems",
  "ecommerce-development",
  "api-development-and-integration",
  "school-management-systems",
  "inventory-management-systems",
] as const;

export const homepageServices: Service[] = homepageServiceSlugs.flatMap(
  (slug) => {
    const service = services.find((item) => item.slug === slug);
    return service ? [service] : [];
  },
);
