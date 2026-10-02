import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/common/section";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Button } from "@/components/ui/button";
import { FEATURED_PROJECTS } from "@/config/projects";

export function Projects() {
  return (
    <Section id="projects" title="Selected work">
      <ProjectGrid projects={FEATURED_PROJECTS} />
      <div className="mt-8 flex justify-center">
        <Button
          nativeButton={false}
          variant="outline"
          size="lg"
          className="px-4 has-data-[icon=inline-end]:pr-3.5"
          render={<Link href="/projects" />}
        >
          View all projects
          <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
        </Button>
      </div>
    </Section>
  );
}
