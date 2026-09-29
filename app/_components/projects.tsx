import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/common/section";
import { ProjectGrid } from "@/components/projects/project-grid";
import { buttonVariants } from "@/components/ui/button";
import { FEATURED_PROJECTS } from "@/config/projects";

export function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <ProjectGrid projects={FEATURED_PROJECTS} />
      <div className="mt-8 flex justify-center">
        <Link
          href="/projects"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          View all projects
          <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
        </Link>
      </div>
    </Section>
  );
}
