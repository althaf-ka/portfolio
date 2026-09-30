"use client";

import type { CueName } from "@foleyjs/core";
import { useCallback } from "react";
import { useWebHaptics } from "web-haptics/react";
import { sound } from "@/lib/feedback/sound";
import { feedbackPresets, type FeedbackKind } from "@/lib/feedback/presets";
import type { defaultPatterns } from "web-haptics";

interface FeedbackOptions {
  preset?: FeedbackKind;
  sound?: CueName | false;
  haptic?: keyof typeof defaultPatterns | false;
}

/** Call from a user gesture. Use data-feedback="off" to avoid automatic feedback. */
export function useFeedback() {
  const { trigger } = useWebHaptics({ debug: false });

  return useCallback(
    (options: FeedbackOptions = {}) => {
      const preset = feedbackPresets[options.preset ?? "press"];
      const cue = options.sound ?? preset.sound;
      const haptic = options.haptic ?? preset.haptic;
      if (cue) sound.play(cue, preset.volume);
      if (!haptic) return;

      void trigger(haptic)?.catch(() => {
        // Unsupported devices should still complete the interaction.
      });
    },
    [trigger],
  );
}
