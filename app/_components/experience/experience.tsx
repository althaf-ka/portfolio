import {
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

const experienceIcons = [BriefcaseIcon, GithubLogoIcon];

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Accordion>
        {EXPERIENCES.map((experience, index) => {
          const Icon = experienceIcons[index] ?? BriefcaseIcon;

          return (
            <AccordionItem key={experience.id} value={experience.id}>
              <AccordionTrigger
                className="cursor-pointer items-center gap-3 py-3.5 hover:no-underline"
                data-feedback="toggle"
              >
                <span className="flex size-9 shrink-0 items-center justify-center border bg-muted/40">
                  <Icon
                    className={cn(
                      "size-5",
                      experience.id === "open-source"
                        ? "text-merged"
                        : "text-primary-foreground",
                    )}
                    weight="duotone"
                    aria-hidden="true"
                  />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <span className="flex min-w-0 flex-col gap-1">
                    <span className="text-sm leading-5 font-medium">
                      {experience.title}
                    </span>
                    <span className="text-xs font-normal text-muted-foreground">
                      {experience.organization}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col gap-1 text-xs font-normal text-muted-foreground sm:items-end">
                    <span>
                      <time dateTime={experience.startDate}>
                        {experience.startLabel}
                      </time>
                      {experience.endLabel && ` – ${experience.endLabel}`}
                    </span>
                    <span>{experience.location}</span>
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
                {experience.technologies.length > 0 && (
                  <ExperienceTechnologies
                    title={experience.title}
                    technologies={experience.technologies}
                  />
                )}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </Section>
  );
}
