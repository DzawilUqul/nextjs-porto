import { BORDERS, MOTIFS, STITCH, chartPath, type MotifName } from "@/lib/motifs";

/**
 * Shared SVG definitions, rendered once in the root layout. Covers point at
 * these with <use>, so a page full of covers costs a few nodes each instead of thousands.
 */
export default function KnitDefs() {
  const { w, h, dip } = STITCH;
  return (
    <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
      <defs>
        {(Object.keys(MOTIFS) as MotifName[]).map((name) => (
          <g id={`motif-${name}`} key={name}>
            <path d={chartPath(MOTIFS[name], "X")} fill="var(--yarn-main)" />
            <path d={chartPath(MOTIFS[name], "o")} fill="var(--yarn-second)" />
          </g>
        ))}
        {BORDERS.map((rows, i) => (
          <g id={`border-${i}`} key={i}>
            <path d={chartPath(rows, "X")} fill="var(--yarn-main)" />
            <path d={chartPath(rows, "o")} fill="var(--yarn-second)" />
          </g>
        ))}
        {/* The gaps between stitches, laid over the colors. */}
        <pattern id="stitches" width={w} height={h} patternUnits="userSpaceOnUse">
          <path d={`M${w / 2} 0h${w / 2}v${h}h-${w / 2}z`} fill="#000" fillOpacity=".07" />
          <path
            d={`M0 0l${w / 2} ${dip} ${w / 2}-${dip}M0 0v${h}M${w} 0v${h}`}
            fill="none"
            stroke="#000"
            strokeOpacity=".2"
            strokeWidth=".9"
          />
          <path d={`M${w / 2} 0v${h}`} stroke="#000" strokeOpacity=".14" strokeWidth=".6" />
        </pattern>
      </defs>
    </svg>
  );
}
