import type { ComponentType } from "react";
import type { IconProps } from "@phosphor-icons/react";
import {
  ArrowUpRightIcon,
  BriefcaseIcon,
  GithubLogoIcon,
} from "@phosphor-icons/react/dist/ssr";

import { Section } from "@/components/common/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { EXPERIENCES } from "@/config/experience";
import { cn } from "@/lib/utils";
import { ExperienceTechnologies } from "./experience-technologies";
import { SkevalIcon } from "./skeval-icon";

const experienceIcons: Record<string, ComponentType<IconProps>> = {
  skeval: SkevalIcon,
  "open-source": GithubLogoIcon,
};

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Accordion>
        {EXPERIENCES.map((experience) => {
          const Icon = experienceIcons[experience.id] ?? BriefcaseIcon;

          return (
            <AccordionItem key={experience.id} value={experience.id}>
              <AccordionTrigger
                className="cursor-pointer items-center gap-2.5 py-2.5 hover:no-underline sm:gap-3 sm:py-3.5"
                data-feedback="toggle"
              >
                <span className="flex size-8 shrink-0 items-center justify-center border bg-muted/40 sm:size-9">
                  <Icon
                    className={cn(
                      "size-5",
                      experience.id === "open-source"
                        ? "text-merged"
                        : "text-lime-700 dark:text-primary",
                    )}
                    weight="duotone"
                    aria-hidden="true"
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="flex min-w-0 flex-col gap-0.5 sm:gap-1">
                    <span className="text-sm leading-5 font-medium">
                      {experience.title}
                    </span>
                    <span className="text-xs font-normal text-muted-foreground">
                      {experience.organization}
                    </span>
                  </span>
                  <span className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs font-normal text-muted-foreground sm:shrink-0 sm:flex-col sm:items-end sm:gap-1">
                    <span className="whitespace-nowrap">
                      <time dateTime={experience.startDate}>
                        {experience.startLabel}
                      </time>
                      {experience.endLabel && ` – ${experience.endLabel}`}
                    </span>
                    <span>
                      {experience.location}
                    </span>
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-4 sm:pl-12">
                <ul className="flex list-disc flex-col gap-1 pl-4 text-muted-foreground marker:text-muted-foreground/60">
                  {experience.highlights.map((highlight) => (
                    <li key={highlight} className="pl-1 leading-5">
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex flex-wrap items-center gap-x-2">
                  <ExperienceTechnologies
                    title={experience.title}
                    technologies={experience.technologies}
                  />
                  {experience.url && (
                    <a
                      href={experience.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex min-h-9 items-center gap-0.5 font-medium no-underline! hover:underline! focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {new URL(experience.url).hostname}
                      <span className="sr-only">(opens in a new tab)</span>
                      <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
                    </a>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </Section>
  );
}
