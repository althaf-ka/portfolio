"use client";

import { ArrowUpRightIcon, CodeIcon, GithubLogoIcon } from "@phosphor-icons/react";
import { NeonIcon, Stripe } from "@dev.icons/react";
import type { Project } from "@/config/projects";
import { STACK } from "@/config/stack";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProjectPreview } from "./project-preview";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const technologyIcons = new Map<string, (typeof STACK)[number]["icon"]>(
  STACK.map(({ name, icon }) => [name, icon]),
);
technologyIcons.set("React Native", technologyIcons.get("React")!);
technologyIcons.set("Stripe", Stripe);
technologyIcons.set("Neon", NeonIcon);
technologyIcons.set("Cloudflare D1", technologyIcons.get("Cloudflare")!);

export function ProjectCard({ project }: { project: Project }) {
  const { live, github, screenshots } = project.links;
  const previewLink = live ?? screenshots;

  return (
    <article aria-labelledby={`${project.slug}-title`}>
      <Card className="group/project h-full gap-4 border border-border pt-0 ring-0">
        <ProjectPreview variant={project.preview} title={project.title} screenshot={project.screenshot} />
        <CardHeader className="gap-2 px-4">
          <CardTitle className="text-base leading-6 font-medium tracking-tight">
            <h3 id={`${project.slug}-title`}>{project.title}</h3>
          </CardTitle>
          <CardDescription className="text-xs leading-5">{project.description}</CardDescription>
        </CardHeader>
        <CardFooter className="mt-auto justify-between gap-3 border-t border-border/70 px-4 py-2">
          <ul aria-label="Technologies" className="flex min-w-0 flex-wrap items-center gap-2 text-muted-foreground">
            {project.technologies.map((technology) => {
              const Icon = technologyIcons.get(technology) ?? CodeIcon;
              return (
                <li key={technology} title={technology} className="flex size-4.5 shrink-0 items-center justify-center opacity-65 grayscale transition-opacity duration-150 hover:opacity-100 motion-reduce:transition-none">
                  <Icon aria-hidden="true" className="size-4.5" />
                  <span className="sr-only">{technology}</span>
                </li>
              );
            })}
          </ul>
          <div className="flex shrink-0 items-center gap-1">
            {previewLink && (
              <a
                className="group/project-link inline-flex min-h-9 items-center gap-0.5 text-xs font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                href={previewLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${project.title}${live ? "" : " screenshots"} (opens in a new tab)`}
              >
                {live ? "View project" : "View screenshots"}
                <ArrowUpRightIcon aria-hidden="true" className="size-3.5 transition-transform duration-150 ease-out motion-reduce:transition-none [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover/project-link:translate-x-0.5 [@media(hover:hover)_and_(pointer:fine)]:motion-safe:group-hover/project-link:-translate-y-0.5" />
              </a>
            )}
            {github && (
              <Tooltip>
                <TooltipTrigger
                  render={<a href={github} target="_blank" rel="noopener noreferrer" />}
                  aria-label={`${project.title} source on GitHub (opens in a new tab)`}
                  className="inline-flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <GithubLogoIcon aria-hidden="true" className="size-4" />
                </TooltipTrigger>
                <TooltipContent>View source on GitHub</TooltipContent>
              </Tooltip>
            )}
          </div>
        </CardFooter>
      </Card>
    </article>
  );
}
