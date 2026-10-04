"use client";

import { useSyncExternalStore } from "react";
import {
  SpeakerHighIcon,
  SpeakerSlashIcon,
} from "@phosphor-icons/react/dist/ssr";
import { sound } from "@/lib/feedback/sound";
import { useFeedback } from "@/hooks/use-feedback";
import { Button } from "@/components/ui/button";

export function SoundToggle({ className = "" }: { className?: string }) {
  const feedback = useFeedback();
  const isEnabled = useSyncExternalStore(
    sound.subscribe,
    sound.getSnapshot,
    sound.getServerSnapshot
  );
  const label = isEnabled ? "Mute sound" : "Unmute sound";

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={() => {
        sound.toggle();
        feedback({ preset: "toggle" });
      }}
      data-feedback="off"
      aria-pressed={isEnabled}
      aria-label={label}
      title={label}
      className={className}
    >
      {isEnabled ? (
        <SpeakerHighIcon weight="regular" />
      ) : (
        <SpeakerSlashIcon weight="regular" />
      )}
    </Button>
  );
}
