import type { CueName } from "@foleyjs/core";
import type { HapticInput } from "web-haptics";

interface FeedbackPreset {
  sound: CueName;
  haptic: HapticInput;
  volume: number;
}

// The library's "selection" and "light" presets become 2ms and 6ms pulses on
// Android, too short for a phone motor. These stay on for about 23ms and 32ms.
// Intensity 0.9 also keeps the iOS fallback to a single tick.
const TICK: HapticInput = [{ duration: 25, intensity: 0.9 }];
const TAP: HapticInput = [{ duration: 35, intensity: 0.9 }];

export const feedbackPresets = {
  press: { sound: "tap", haptic: TAP, volume: 0.4 },
  navigation: { sound: "tick", haptic: TICK, volume: 0.28 },
  toggle: { sound: "switch", haptic: TICK, volume: 0.35 },
  selection: { sound: "tick", haptic: TICK, volume: 0.25 },
  success: { sound: "success", haptic: "success", volume: 0.4 },
  error: { sound: "error", haptic: "error", volume: 0.3 },
} as const satisfies Record<string, FeedbackPreset>;

export type FeedbackKind = keyof typeof feedbackPresets;
