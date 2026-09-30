import { play, set, type CueName } from "@foleyjs/core";

type Listener = () => void;

class SoundFeedback {
  private isEnabled = true;
  private initialized = false;
  private listeners = new Set<Listener>();

  public initialize = () => {
    if (this.initialized || typeof window === "undefined") return;
    this.initialized = true;

    try {
      this.isEnabled = localStorage.getItem("sound-enabled") !== "false";
    } catch {
      // Keep the in-memory preference when storage is unavailable.
    }

    set({
      volume: 0.36,
      space: 0.07,
      theme: "soft",
      localize: 0.12,
      muted: !this.isEnabled,
    });
    this.listeners.forEach((listener) => listener());
  };

  public subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    this.initialize();
    return () => {
      this.listeners.delete(listener);
    };
  };

  public getSnapshot = () => this.isEnabled;
  public getServerSnapshot = () => true;

  public toggle = () => {
    this.initialize();
    this.isEnabled = !this.isEnabled;
    set({ muted: !this.isEnabled });

    try {
      localStorage.setItem("sound-enabled", String(this.isEnabled));
    } catch {
      // Toggling still works when storage is unavailable.
    }

    this.listeners.forEach((listener) => listener());
    return this.isEnabled;
  };

  public play = (cue: CueName = "tap", volume = 0.4) => {
    this.initialize();
    if (!this.isEnabled || typeof window === "undefined") return;

    try {
      play(cue, { volume });
    } catch {
      // Audio support must not prevent the underlying action.
    }
  };
}

export const sound = new SoundFeedback();
