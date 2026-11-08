import { ProjectPreview } from "@/components/ui/project-preview";
import type { SampleProject } from "@/config/company";

type ProjectCardProps = {
  project: SampleProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-100 bg-white transition-all duration-300 ease-out-soft hover:-translate-y-1 hover:border-brand-200 hover:shadow-card">
      <div className="relative aspect-[16/11] overflow-hidden border-b border-ink-100">
        <ProjectPreview variant={project.preview} />
        <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink-600 backdrop-blur">
          Demo concept
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-600">
          {project.category}
        </p>

        <h3 className="mt-2 text-lg tracking-[-0.01em]">{project.title}</h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-ink-100 bg-ink-50 px-2.5 py-1 text-xs font-medium text-ink-600"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
