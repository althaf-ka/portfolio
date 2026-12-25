"use client";

import { CodeIcon } from "@phosphor-icons/react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { STACK } from "@/config/stack";

const technologyIcons = new Map<string, (typeof STACK)[number]["icon"]>(
  STACK.map(({ name, icon }) => [name, icon]),
);

export function ExperienceTechnologies({
  title,
  technologies,
}: {
  title: string;
  technologies: string[];
}) {
  return (
    <ul
      aria-label={`${title} technologies`}
      className="flex flex-wrap items-center sm:gap-1"
    >
      {technologies.map((technology) => {
        const Icon = technologyIcons.get(technology) ?? CodeIcon;

        return (
          <li key={technology}>
            <Tooltip>
              <TooltipTrigger
                aria-label={technology}
                className="flex size-8 sm:size-9 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Icon className="size-5" aria-hidden="true" />
              </TooltipTrigger>
              <TooltipContent>{technology}</TooltipContent>
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
