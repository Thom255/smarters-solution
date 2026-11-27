import {
  Cpu,
  Gauge,
  Headset,
  PenTool,
  Puzzle,
  Rocket,
  Search,
  TrendingUp,
  Users,
  Code,
  type LucideIcon,
} from "lucide-react";

export type Advantage = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const advantages: Advantage[] = [
  {
    title: "Innovative Technology",
    description:
      "We work with modern, proven tools so your solution stays fast, secure and ready for what comes next.",
    icon: Cpu,
  },
  {
    title: "Custom-Built Solutions",
    description:
      "Every system is shaped around your real workflow instead of being squeezed into a generic template.",
    icon: Puzzle,
  },
  {
    title: "User-Centered Design",
    description:
      "Interfaces are designed around the people who use them, so adoption is quick and training is minimal.",
    icon: Users,
  },
  {
    title: "Reliable Support",
    description:
      "Clear communication during the project and dependable help afterwards, with documented handover.",
    icon: Headset,
  },
  {
    title: "Scalable Systems",
    description:
      "Architecture that handles growth in users, branches and data without needing a rebuild later.",
    icon: TrendingUp,
  },
  {
    title: "Quality and Performance",
    description:
      "Tested, optimised builds that load quickly, run reliably and hold up under daily use.",
    icon: Gauge,
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  icon: LucideIcon;
};

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We listen first, mapping your goals, users, workflows and constraints into a clear technical brief.",
    icon: Search,
  },
  {
    step: "02",
    title: "Design",
    description:
      "We plan the architecture and design the experience, agreeing scope and milestones before building.",
    icon: PenTool,
  },
  {
    step: "03",
    title: "Develop",
    description:
      "We build in reviewable increments and test as we go, so you see progress and can steer early.",
    icon: Code,
  },
  {
    step: "04",
    title: "Deliver",
    description:
      "We launch, hand over documentation and stay available for support, training and improvements.",
    icon: Rocket,
  },
];

export type ProjectPreviewVariant = "dashboard" | "portal" | "mobile" | "freight";

export type SampleProject = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  preview: ProjectPreviewVariant;
  href?: string;
};

export const sampleProjects: SampleProject[] = [
  {
    title: "Legacy Academy",
    category: "Education Management System",
    description:
      "A modern academy management system handling admissions, student records, academic grading, and fee payment portals.",
    tags: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    preview: "portal",
    href: "#contact",
  },
  {
    title: "PiMaster",
    category: "Math Past Papers Platform",
    description:
      "Interactive digital education platform offering comprehensive past examination papers, step-by-step guidance, and real-time student performance tracking.",
    tags: ["Next.js", "Node.js", "MySQL"],
    preview: "dashboard",
    href: "#contact",
  },
  {
    title: "Smarters Freight",
    category: "Cargo & Logistics App",
    description:
      "A high-performance logistics and cargo management solution featuring real-time package tracking, route dispatch, and digital delivery confirmations.",
    tags: ["React Native", "Cloud APIs", "PostgreSQL"],
    preview: "mobile",
    href: "#contact",
  },
];

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  location: string;
  quote: string;
  rating: number;
  avatar: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Mary Johnson",
    role: "Chief Executive Officer",
    company: "Bright School",
    location: "Dar es Salaam",
    quote:
      "Smarters Solution delivered our school management system on time and well beyond our expectations. Their technical team is extremely professional and reliable.",
    rating: 5,
    avatar: "/images/testimonials/mary-johnson.jpg",
  },
  {
    name: "Daniel Mrema",
    role: "Managing Director",
    company: "Apex Commercial Services",
    location: "Arusha / Dar es Salaam",
    quote:
      "Excellent service and truly innovative solutions. They took the time to understand our complex daily inventory workflow before engineering a system that transformed our speed.",
    rating: 5,
    avatar: "/images/testimonials/daniel-mrema.jpg",
  },
  {
    name: "Amina Hassan",
    role: "Operations Director",
    company: "Horizon Logistics",
    location: "Dar es Salaam",
    quote:
      "Their support is outstanding. Our operations and delivery tracking have grown remarkably thanks to the custom software platform developed by Smarters Solution.",
    rating: 5,
    avatar: "/images/testimonials/amina-hassan.jpg",
  },
];

export type JobOpening = {
  title: string;
  department: string;
  location: string;
  type: string;
};

export const jobOpenings: JobOpening[] = [
  {
    title: "Full-Stack Software Developer",
    department: "Engineering",
    location: "Dar es Salaam, Tanzania",
    type: "Full-time",
  },
  {
    title: "IT Support & Systems Specialist",
    department: "Technical Services",
    location: "Dar es Salaam, Tanzania",
    type: "Full-time",
  },
  {
    title: "Network & Cloud Engineer",
    department: "Infrastructure",
    location: "Dar es Salaam, Tanzania",
    type: "Full-time",
  },
];
