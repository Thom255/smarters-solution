import type { ProjectPreviewVariant } from "@/config/company";
import { cn } from "@/lib/utils";
import { dashboardImage } from "@/components/ui/project-images/dashboard";
import { mobileImage } from "@/components/ui/project-images/mobile";
import { portalImage } from "@/components/ui/project-images/portal";

const backgrounds: Record<ProjectPreviewVariant, string> = {
  dashboard: "bg-linear-to-br from-brand-50 via-white to-accent-200/50",
  portal: "bg-linear-to-br from-ink-100 via-white to-brand-100/70",
  mobile: "bg-linear-to-br from-accent-200/50 via-white to-brand-100",
};

function ImagePreview({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt="project preview visual"
      className="h-full w-full object-contain drop-shadow-card"
      loading="lazy"
    />
  );
}

export function ProjectPreview({ variant }: { variant: ProjectPreviewVariant }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 flex items-center justify-center p-6",
        backgrounds[variant],
      )}
    >
      {variant === "dashboard" ? (
        <ImagePreview src={dashboardImage} />
      ) : null}
      {variant === "portal" ? <ImagePreview src={portalImage} /> : null}
      {variant === "mobile" ? <ImagePreview src={mobileImage} /> : null}
    </div>
  );
}
