export type Phase = "focus" | "short" | "long";
export type Theme = "pink" | "blue" | "purple" | "green";
export type TimingKey = Phase | "rounds";

export type Preferences = Record<TimingKey, number> & {
  theme: Theme;
  dark: boolean;
};

export type Timer = {
  phase: Phase;
  complete: number;
  left: number;
  end: number | null;
};

export type Art = { id: string; url: string; name: string };

/** One animation step: which frame to show and how many milliseconds to hold it. */
export type FrameStep = { frame: number; ms: number };

export type Cam = {
  id: string;
  label: string;
  description: string;
  theme: Theme;
  background: string;
  /** Animation frames; a single frame stays still. */
  frames: string[];
  /** Indices into `frames` with how long each one stays, in play order; the sequence loops. */
  sequence: FrameStep[];
};

/** Saved-art bridge exposed by electron/preload.cjs. */
export type DesktopArtApi = {
  list(): Promise<Art[]>;
  save(name: string, bytes: ArrayBuffer): Promise<Art>;
  remove(id: string): Promise<void>;
  clear(): Promise<void>;
};

export type DesktopApi = {
  resize(delta: number): void;
  close(): void;
  art: DesktopArtApi;
};
