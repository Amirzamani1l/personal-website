import { BrandContextMenu } from "@/components/brand-context-menu";
import { cn } from "@/lib/utils";

/**
 * Isometric extruded "MARGIN" artwork, drawn as inline SVG so it follows
 * the current text color in both light and dark mode. The word is layered
 * along an up-right extrusion vector: hatched copies form the side faces,
 * and the front face is filled with the page background.
 */
function IsometricMarginArtwork() {
  const layers = Array.from({ length: 18 }, (_, i) => 18 - i);

  return (
    <svg
      viewBox="0 0 768 256"
      className="h-full w-full"
      role="img"
      aria-label="MARGIN"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern
          id="cover-hatch"
          width="7"
          height="7"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <rect width="7" height="7" fill="var(--background)" />
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="7"
            stroke="currentColor"
            strokeWidth="1"
            opacity="0.45"
          />
        </pattern>
      </defs>

      {/* Dimension annotation across the top */}
      <g stroke="currentColor" strokeWidth="0.75" opacity="0.5">
        <line x1="24" y1="26" x2="744" y2="26" />
        <line x1="24" y1="20" x2="24" y2="32" />
        <line x1="744" y1="20" x2="744" y2="32" />
        <line x1="24" y1="26" x2="40" y2="26" strokeWidth="1.5" />
        <line x1="728" y1="26" x2="744" y2="26" strokeWidth="1.5" />
      </g>
      <rect x="362" y="12" width="44" height="16" fill="var(--background)" />
      <text
        x="384"
        y="24"
        textAnchor="middle"
        fill="currentColor"
        opacity="0.65"
        fontSize="11"
        className="font-mono"
      >
        768
      </text>

      {/* Angle annotation, top right */}
      <g stroke="currentColor" strokeWidth="0.75" opacity="0.5" fill="none">
        <line x1="676" y1="86" x2="724" y2="58" />
        <line x1="676" y1="86" x2="724" y2="86" strokeDasharray="3 3" />
        <path d="M 706 86 A 30 30 0 0 0 702 71" />
      </g>
      <text
        x="712"
        y="64"
        fill="currentColor"
        opacity="0.65"
        fontSize="11"
        className="font-mono"
      >
        30°
      </text>

      {/* Extruded side faces (hatched) */}
      {layers.map((i) => (
        <text
          key={i}
          x={384 + i * 1.9}
          y={205 - i * 1.35}
          textAnchor="middle"
          fontSize="148"
          fontWeight="800"
          letterSpacing="2"
          fill="url(#cover-hatch)"
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.85"
          className="font-sans select-none"
        >
          MARGIN
        </text>
      ))}

      {/* Front face */}
      <text
        x="384"
        y="205"
        textAnchor="middle"
        fontSize="148"
        fontWeight="800"
        letterSpacing="2"
        fill="var(--background)"
        stroke="currentColor"
        strokeWidth="1.25"
        className="font-sans select-none"
      >
        MARGIN
      </text>

      {/* Baseline annotation */}
      <g stroke="currentColor" strokeWidth="0.75" opacity="0.4">
        <line x1="88" y1="222" x2="680" y2="222" strokeDasharray="4 4" />
        <line x1="88" y1="210" x2="88" y2="230" />
        <line x1="680" y1="210" x2="680" y2="230" />
      </g>
    </svg>
  );
}

export function ProfileCover() {
  return (
    <BrandContextMenu>
      <div
        className={cn(
          "aspect-2/1 border-x border-edge select-none sm:aspect-3/1",
          "flex items-center justify-center text-zinc-800 dark:text-zinc-100",
          "screen-line-before screen-line-after before:-top-px after:-bottom-px",
          "bg-black/0.75 bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center [--pattern-foreground:var(--color-zinc-950)]/5 dark:bg-white/0.75 dark:[--pattern-foreground:var(--color-white)]/5"
        )}
      >
        <span
          id="js-cover-mark"
          className="flex h-full w-full items-center justify-center px-2"
        >
          <IsometricMarginArtwork />
        </span>
      </div>
    </BrandContextMenu>
  );
}
