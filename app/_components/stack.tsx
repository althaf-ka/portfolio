"use client";

import { STACK } from "@/config/stack";
import { Section } from "@/components/common/section";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import { useStackSound } from "../_hooks/use-stack-sound";

export function Stack() {
  const playStackSound = useStackSound();

  return (
    <Section id="stack" title="Tech Stack">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(2.25rem,1fr))] items-center gap-1.5 sm:flex sm:flex-wrap sm:gap-2">
        {STACK.map((item, index) => {
          const Icon = item.icon;
          return (
            <Tooltip key={item.name}>
              <TooltipTrigger
                aria-label={item.name}
                data-feedback="selection"
                data-feedback-sound="off"
                className="inline-flex h-9 w-full sm:size-10 items-center justify-center rounded-lg bg-transparent transition-transform duration-200 ease-out hover:scale-115 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-foreground"
                onPointerEnter={(event) => {
                  if (event.pointerType !== "mouse") {
                    return;
                  }

                  playStackSound(
                    item.name,
                    index,
                    event.currentTarget,
                    "hover",
                  );
                }}
                onClick={(event) => {
                  playStackSound(
                    item.name,
                    index,
                    event.currentTarget,
                    "press",
                  );
                }}
              >
                <Icon className="size-7 sm:size-8" />
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.name}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </Section>
  );
}
