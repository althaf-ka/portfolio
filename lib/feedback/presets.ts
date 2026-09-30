import type { CueName } from "@foleyjs/core";
import type { defaultPatterns } from "web-haptics";

interface FeedbackPreset {
  sound: CueName;
  haptic: keyof typeof defaultPatterns;
  volume: number;
}

export const feedbackPresets = {
  press: { sound: "tap", haptic: "light", volume: 0.4 },
  navigation: { sound: "tick", haptic: "selection", volume: 0.28 },
  toggle: { sound: "switch", haptic: "selection", volume: 0.35 },
  selection: { sound: "tick", haptic: "selection", volume: 0.25 },
  success: { sound: "success", haptic: "success", volume: 0.4 },
  error: { sound: "error", haptic: "error", volume: 0.3 },
} as const satisfies Record<string, FeedbackPreset>;

export type FeedbackKind = keyof typeof feedbackPresets;
