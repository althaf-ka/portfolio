"use client";

import { useSyncExternalStore } from "react";
import {
  SpeakerHighIcon,
  SpeakerSlashIcon,
} from "@phosphor-icons/react/dist/ssr";
import { sound } from "@/lib/feedback/sound";
import { useFeedback } from "@/hooks/use-feedback";

export function SoundToggle({ className = "" }: { className?: string }) {
  const feedback = useFeedback();
  const isEnabled = useSyncExternalStore(
    sound.subscribe,
    sound.getSnapshot,
    sound.getServerSnapshot
  );

  return (
    <button
      type="button"
      onClick={() => {
        sound.toggle();
        feedback({ preset: "toggle" });
      }}
      data-feedback="off"
      aria-pressed={isEnabled}
      aria-label={isEnabled ? "Mute sound" : "Unmute sound"}
      className={`text-muted-foreground hover:text-foreground transition-colors ${className}`}
    >
      {isEnabled ? (
        <SpeakerHighIcon size={18} weight="regular" />
      ) : (
        <SpeakerSlashIcon size={18} weight="regular" />
      )}
    </button>
  );
}
