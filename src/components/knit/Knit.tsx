import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { BORDERS, COLORWAYS, STITCH, TILE, seedOf, type MotifName } from "@/lib/motifs";

const TILE_W = TILE * STITCH.w;
const row = (n: number) => n * STITCH.h;

const yarns = (index: number) => {
  const c = COLORWAYS[index % COLORWAYS.length];
  return {
    base: c.base,
    style: { "--yarn-main": c.main, "--yarn-second": c.second } as CSSProperties,
  };
};

function Band({ id, y, tiles }: { id: string; y: number; tiles: number }) {
  return (
    <>
      {Array.from({ length: tiles }, (_, i) => (
        <use key={i} href={`#${id}`} x={i * TILE_W} y={row(y)} />
      ))}
    </>
  );
}

interface KnitCoverProps {
  motif: MotifName;
  /** Usually the slug. Decides the yarn colors and the border. */
  seed: string;
  /** Horizontal repeats: 2 for a cover, more for a wide banner. */
  tiles?: number;
  className?: string;
}

/** A knitted swatch that stands in for a project without a picture. */
export function KnitCover({ motif, seed, tiles = 2, className }: KnitCoverProps) {
  const hash = seedOf(seed);
  const { base, style } = yarns(hash);
  const border = `border-${(hash >>> 8) % BORDERS.length}`;
  const width = tiles * TILE_W;
  // One spare stitch on the left keeps the motifs centred (they end in a gap).
  return (
    <svg
      aria-hidden="true"
      viewBox={`-10 0 ${width + 10} ${row(25)}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
      style={style}
    >
      <rect x="-10" width={width + 10} height={row(25)} fill={base} />
      <Band id={border} y={1} tiles={tiles} />
      <Band id={`motif-${motif}`} y={7} tiles={tiles} />
      <Band id={border} y={21} tiles={tiles} />
      <rect x="-10" width={width + 10} height={row(25)} fill="url(#stitches)" />
    </svg>
  );
}

/** A single motif, small. Used as the key next to a category name. */
export function KnitChip({ motif, className }: { motif: MotifName; className?: string }) {
  const { base, style } = yarns(0);
  return (
    <svg
      aria-hidden="true"
      viewBox="-14 -6 138 84"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block shrink-0 rounded-swatch", className)}
      style={style}
    >
      <rect x="-14" y="-6" width="138" height="84" fill={base} />
      <use href={`#motif-${motif}`} />
    </svg>
  );
}

const PANEL: { id: string; rows: number }[] = [
  { id: "border-3", rows: 3 },
  { id: "motif-star", rows: 11 },
  { id: "border-1", rows: 3 },
  { id: "motif-frame", rows: 11 },
  { id: "border-0", rows: 3 },
  { id: "motif-window", rows: 11 },
  { id: "border-1", rows: 3 },
  { id: "motif-bars", rows: 11 },
  { id: "border-3", rows: 3 },
  { id: "motif-bubble", rows: 11 },
  { id: "border-0", rows: 3 },
];

/** The large panel behind the portrait: one band per discipline. */
export function KnitPanel({ className, tiles = 6 }: { className?: string; tiles?: number }) {
  const { base, style } = yarns(0);
  let y = 2;
  const bands = PANEL.map((band) => {
    const at = y;
    y += band.rows + 3;
    return { ...band, at };
  });
  const width = tiles * TILE_W;
  return (
    <svg
      aria-hidden="true"
      viewBox={`-10 0 ${width + 10} ${row(y)}`}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
      style={style}
    >
      <rect x="-10" width={width + 10} height={row(y)} fill={base} />
      {bands.map((band, i) => (
        <Band key={i} id={band.id} y={band.at} tiles={tiles} />
      ))}
      <rect x="-10" width={width + 10} height={row(y)} fill="url(#stitches)" />
    </svg>
  );
}
