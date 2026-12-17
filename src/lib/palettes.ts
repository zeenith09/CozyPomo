import type { Theme } from "./types";

export type ColorSet = {
  page: string;
  dots: string;
  paper: string;
  soft: string;
  bar: string;
  accent: string;
  shadow: string;
  ink: string;
  muted: string;
  line: string;
  edge: string;
};

type TextColors = Pick<ColorSet, "ink" | "muted" | "line" | "edge">;
type BaseColors = Pick<ColorSet, "page" | "dots" | "shadow">;

const LIGHT_TEXT: TextColors = {
  ink: "#46285d",
  muted: "#6c507e",
  line: "#704b89",
  edge: "#c6acd9",
};
const LIGHT_TEXT_GREEN: TextColors = {
  ink: "#254637",
  muted: "#416552",
  line: "#507662",
  edge: "#a7c9b5",
};
const DARK_TEXT: TextColors = {
  ink: "#fff0ff",
  muted: "#e3cdeb",
  line: "#ad91ca",
  edge: "#806591",
};
const DARK_TEXT_GREEN: TextColors = {
  ink: "#effcf3",
  muted: "#c8e8d6",
  line: "#97c6ad",
  edge: "#648a76",
};
const DARK_BASE: BaseColors = { page: "#1b1526", dots: "#3f2d52", shadow: "#100b19" };
const DARK_BASE_GREEN: BaseColors = { page: "#14231d", dots: "#2b4638", shadow: "#0c1812" };

export const PALETTES: Record<Theme, { light: ColorSet; dark: ColorSet }> = {
  pink: {
    light: {
      page: "#f9f2ff",
      dots: "#e8d9fa",
      paper: "#fff9fe",
      soft: "#f5e8fb",
      bar: "#eeddf8",
      accent: "#f5bfe1",
      shadow: "#d292c6",
      ...LIGHT_TEXT,
    },
    dark: {
      ...DARK_BASE,
      paper: "#281e30",
      soft: "#36273c",
      bar: "#48324b",
      accent: "#f5bfe1",
      ...DARK_TEXT,
    },
  },
  blue: {
    light: {
      page: "#eff8ff",
      dots: "#d6e9fb",
      paper: "#f7fcff",
      soft: "#e1effc",
      bar: "#dcecfb",
      accent: "#add9f6",
      shadow: "#7aafd3",
      ...LIGHT_TEXT,
    },
    dark: {
      ...DARK_BASE,
      paper: "#1e2436",
      soft: "#27354b",
      bar: "#31455c",
      accent: "#add9f6",
      ...DARK_TEXT,
    },
  },
  purple: {
    light: {
      page: "#f5f0ff",
      dots: "#e1d6fa",
      paper: "#fcf9ff",
      soft: "#eee5fc",
      bar: "#e8dcfa",
      accent: "#d4b9f6",
      shadow: "#b092d9",
      ...LIGHT_TEXT,
    },
    dark: {
      ...DARK_BASE,
      paper: "#251e37",
      soft: "#322745",
      bar: "#403257",
      accent: "#d4b9f6",
      ...DARK_TEXT,
    },
  },
  green: {
    light: {
      page: "#edf8f1",
      dots: "#cce8d7",
      paper: "#f8fdf8",
      soft: "#e0f2e6",
      bar: "#d2ecdc",
      accent: "#afe1c3",
      shadow: "#83bb9e",
      ...LIGHT_TEXT_GREEN,
    },
    dark: {
      ...DARK_BASE_GREEN,
      paper: "#1d3028",
      soft: "#263e33",
      bar: "#345244",
      accent: "#afe1c3",
      ...DARK_TEXT_GREEN,
    },
  },
};
