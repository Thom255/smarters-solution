import type { ProjectPreviewVariant } from "@/config/company";
import { cn } from "@/lib/utils";

const previewImages: Record<ProjectPreviewVariant, { src: string; alt: string }> = {
  portal: {
    src: "/images/preview/portal.jpg",
    alt: "Legacy Academy School Records & Management Portal UI",
  },
  dashboard: {
    src: "/images/preview/dashboard.jpg",
    alt: "PiMaster Math Learning & Analytics Dashboard Interface",
  },
  mobile: {
    src: "/images/preview/mobile.jpg",
    alt: "Smarters Freight Logistics & Cargo Mobile Application UI",
  },
  freight: {
    src: "/images/preview/mobile.jpg",
    alt: "Smarters Freight Logistics & Cargo Mobile Application UI",
  },
};

export function ProjectPreview({ variant }: { variant: ProjectPreviewVariant }) {
  const current = previewImages[variant] ?? previewImages.dashboard;

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-navy-950"
    >
      <img
        src={current.src}
        alt={current.alt}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}
