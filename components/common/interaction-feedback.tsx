"use client";

import { useEffect } from "react";
import { useFeedback } from "@/hooks/use-feedback";
import { sound } from "@/lib/feedback/sound";
import type { FeedbackKind } from "@/lib/feedback/presets";

const CLICKABLE = [
  "button", "a[href]", "summary",
  'input[type="button"]', 'input[type="submit"]', 'input[type="reset"]',
  'input[type="checkbox"]', 'input[type="radio"]',
  '[role="button"]', '[role="link"]', '[role="switch"]',
  '[role="checkbox"]', '[role="radio"]', '[role="tab"]',
  '[role="menuitem"]', "[data-feedback]",
].join(", ");

function getFeedbackKind(control: Element): FeedbackKind {
  const explicit = control.getAttribute("data-feedback");
  if (explicit === "press" || explicit === "navigation" || explicit === "toggle" || explicit === "selection") {
    return explicit;
  }
  if (control.matches('a[href], [role="link"]')) return "navigation";
  if (control.matches('input[type="checkbox"], [role="switch"], [role="checkbox"], [aria-pressed], summary')) {
    return "toggle";
  }
  if (control.matches('input[type="radio"], [role="radio"], [role="tab"]')) return "selection";
  return "press";
}

/** One listener covers native controls, client navigation, and portalled controls. */
export function InteractionFeedback() {
  const feedback = useFeedback();

  useEffect(() => {
    sound.initialize();

    const handleInteraction = (event: MouseEvent | KeyboardEvent) => {
      // web-haptics dispatches synthetic clicks for its mobile fallback.
      if (!event.isTrusted || !(event.target instanceof Element)) return;
      if (event instanceof KeyboardEvent && (
        event.repeat ||
        (event.key !== "Enter" && event.key !== " ") ||
        !event.target.matches('[data-feedback-keyboard="true"]')
      )) return;
      const control = event.target.closest(CLICKABLE);
      if (
        !control ||
        control.closest('[data-feedback="off"], [inert], [aria-disabled="true"], [data-disabled]') ||
        control.matches(":disabled")
      ) return;

      // Feedback acknowledges activation; outcome feedback belongs in the handler.
      feedback({
        preset: getFeedbackKind(control),
        sound: control.getAttribute("data-feedback-sound") === "off" ? false : undefined,
      });
    };

    // Capture also covers controls whose handlers stop propagation.
    document.addEventListener("click", handleInteraction, true);
    document.addEventListener("keydown", handleInteraction, true);
    return () => {
      document.removeEventListener("click", handleInteraction, true);
      document.removeEventListener("keydown", handleInteraction, true);
    };
  }, [feedback]);

  return null;
}
