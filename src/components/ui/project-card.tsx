import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

import { ProjectPreview } from "@/components/ui/project-preview";
import type { SampleProject } from "@/config/company";

type ProjectCardProps = {
  project: SampleProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-card">
      {/* Mockup Preview */}
      <div className="relative aspect-[16/11] overflow-hidden border-b border-slate-100 bg-slate-900">
        <ProjectPreview variant={project.preview} />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-navy-950/80 px-3 py-1 text-[0.6875rem] font-semibold tracking-wide text-gold-300 backdrop-blur-md">
          Featured Work
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-bold uppercase tracking-wider text-brand-600">
          {project.category}
        </p>

        <h3 className="mt-2 text-xl font-bold tracking-tight text-navy-950 transition-colors group-hover:text-brand-600">
          {project.title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Link */}
        <div className="mt-6 border-t border-slate-100 pt-4">
          <Link
            href={project.href ?? "#contact"}
            className="inline-flex items-center gap-2 text-sm font-bold text-navy-900 transition-colors group-hover:text-gold-600"
          >
            <span>View Project</span>
            <ArrowRight className="size-4 text-gold-500 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
