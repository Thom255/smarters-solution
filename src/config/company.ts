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

export type ProjectPreviewVariant = "dashboard" | "portal" | "mobile";

export type SampleProject = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  preview: ProjectPreviewVariant;
};

/**
 * Demonstration concepts only. These are not client engagements and must be
 * replaced with approved case studies before the site goes live.
 */
export const sampleProjects: SampleProject[] = [
  {
    title: "Inventory & Sales Dashboard",
    category: "Business Systems",
    description:
      "A concept for multi-branch stock visibility, low-stock alerts and daily sales reporting in one workspace.",
    tags: ["Next.js", "PostgreSQL", "Tailwind CSS"],
    preview: "dashboard",
  },
  {
    title: "School Records & Fees Portal",
    category: "Education",
    description:
      "A concept for admissions, attendance, results and fee tracking shared between staff, students and parents.",
    tags: ["Next.js", "Node.js", "MySQL"],
    preview: "portal",
  },
  {
    title: "Mobile Ordering App",
    category: "Mobile Applications",
    description:
      "A concept for menu browsing, order tracking and notifications, designed for small food businesses.",
    tags: ["React Native", "Firebase"],
    preview: "mobile",
  },
];
