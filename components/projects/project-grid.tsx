import type { Project } from "@/config/projects";
import { ProjectCard } from "./project-card";

export function ProjectGrid({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="grid auto-rows-fr grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  );
}
