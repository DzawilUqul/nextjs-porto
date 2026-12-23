import { WorkCategory } from "@/types";

// ============================================================
// Knit motifs. Each category has its own chart, so a project's
// cover tells you what kind of work it is before you read it.
// "X" = main yarn, "o" = second yarn, "." = background.
// ============================================================

export const TILE = 12; // stitches per repeat
export const STITCH = { w: 10, h: 6, dip: 4 };

export type MotifName =
  | "window"
  | "chevron"
  | "cylinder"
  | "lattice"
  | "frame"
  | "bubble"
  | "bars"
  | "star"
  | "zigzag"
  | "diamond";

const generate = (cell: (row: number, col: number) => string): string[] =>
  Array.from({ length: 11 }, (_, r) =>
    Array.from({ length: TILE }, (_, c) => cell(r, c)).join("")
  );

const mod = (n: number, m: number) => ((n % m) + m) % m;

export const MOTIFS: Record<MotifName, string[]> = {
  window: [
    "XXXXXXXXXXX.",
    "XoXoXXXXXXX.",
    "XXXXXXXXXXX.",
    "X....X....X.",
    "X.oo.X.oo.X.",
    "X.oo.X....X.",
    "X.oo.X.oo.X.",
    "X.oo.X....X.",
    "X....X.oo.X.",
    "X....X....X.",
    "XXXXXXXXXXX.",
  ],
  cylinder: [
    "..XXXXXXX...",
    "XX.......XX.",
    "X.........X.",
    "XXX.....XXX.",
    "X..XXXXX..X.",
    "X.........X.",
    "XXXoooooXXX.",
    "X..XXXXX..X.",
    "X.........X.",
    "XX.......XX.",
    "..XXXXXXX...",
  ],
  frame: [
    "XXX.....XXX.",
    "X.........X.",
    "X...ooo...X.",
    "...ooooo....",
    "...ooooo....",
    "...ooooo....",
    "....ooo.....",
    "..ooooooo...",
    "X.ooooooo.X.",
    "X.........X.",
    "XXX.....XXX.",
  ],
  bubble: [
    "..XXXXXXX...",
    ".X.......X..",
    "X..o.oo.o.X.",
    "X.........X.",
    "X.ooo.oo..X.",
    "X.........X.",
    "X.oo.ooo..X.",
    ".X.......X..",
    "..XX.XXXX...",
    "..X.X.......",
    "..XX........",
  ],
  bars: [
    "..........X.",
    "......o...X.",
    ".....ooo..X.",
    "......X...X.",
    "......X...X.",
    "..o...X...X.",
    ".ooo..X...X.",
    "..X...X...X.",
    "..X...X...X.",
    "..X...X...X.",
    "XXXXXXXXXXX.",
  ],
  star: [
    ".....X......",
    ".....X......",
    "..X..X..X...",
    "...X.o.X....",
    "....ooo.....",
    "XXXoooooXXX.",
    "....ooo.....",
    "...X.o.X....",
    "..X..X..X...",
    ".....X......",
    ".....X......",
  ],
  chevron: generate((r, c) => {
    const k = mod(c + Math.abs(r - 5), 6);
    return k === 0 || k === 1 ? "X" : k === 3 ? "o" : ".";
  }),
  lattice: generate((r, c) => {
    if (mod(c + r - 5, 6) === 0 || mod(c - r + 5, 6) === 0) return "X";
    return mod(c, 6) === 3 && mod(r - 5, 6) === 0 ? "o" : ".";
  }),
  zigzag: generate((r, c) => {
    const k = mod(r + Math.abs(mod(c, 6) - 3), 5);
    return k === 0 ? "X" : k === 2 ? "o" : ".";
  }),
  diamond: generate((r, c) => {
    const d = Math.abs(r - 5) + Math.abs(mod(c, 12) - 5);
    return d <= 1 ? "o" : d === 3 || d === 5 ? "X" : ".";
  }),
};

/** Narrow three-row borders knitted above and below the main motif. */
export const BORDERS: string[][] = [
  ["X.X.X.X.X.X.", ".X.X.X.X.X.X", "X.X.X.X.X.X."],
  ["XX..XX..XX..", "..oo..oo..oo", "XX..XX..XX.."],
  ["XXXXXXXXXXXX", "o.o.o.o.o.o.", "XXXXXXXXXXXX"],
  ["..X.....X...", ".XXX...XXX..", "XXXXX.XXXXX."],
];

const CATEGORY_MOTIF: Record<string, MotifName> = {
  [WorkCategory.FullStack]: "window",
  [WorkCategory.WorkflowAutomation]: "chevron",
  [WorkCategory.DataEngineering]: "cylinder",
  [WorkCategory.Scraping]: "lattice",
  [WorkCategory.ComputerVision]: "frame",
  [WorkCategory.NLP]: "bubble",
  [WorkCategory.DataScience]: "bars",
  [WorkCategory.AIDev]: "star",
};

export const motifFor = (category?: string): MotifName =>
  (category && CATEGORY_MOTIF[category]) || "diamond";

/** SVG path covering every cell of `yarn` in a chart, one "V" per stitch. */
export function chartPath(rows: string[], yarn: "X" | "o"): string {
  const { w, h, dip } = STITCH;
  let d = "";
  rows.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      if (row[c] !== yarn) continue;
      d += `M${c * w} ${r * h}l${w / 2} ${dip} ${w / 2}-${dip}v${h}l-${w / 2} ${dip}-${w / 2}-${dip}z`;
    }
  });
  return d;
}

/** Yarn combinations, all taken from the site's violet and sky. */
export const COLORWAYS = [
  { base: "#7c3aed", main: "#ede9fe", second: "#7dd3fc" },
  { base: "#2e1065", main: "#a78bfa", second: "#38bdf8" },
  { base: "#ddd6fe", main: "#6d28d9", second: "#0284c7" },
  { base: "#5b21b6", main: "#bae6fd", second: "#c4b5fd" },
  { base: "#e0f2fe", main: "#7c3aed", second: "#0ea5e9" },
] as const;

/** Stable hash, so a project always gets the same yarns and border. */
export function seedOf(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
