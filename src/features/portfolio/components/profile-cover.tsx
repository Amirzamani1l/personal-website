import { BrandContextMenu } from "@/components/brand-context-menu";
import { cn } from "@/lib/utils";

/**
 * Scary cover: a shadowy figure pacing slowly behind a frosted, dotted
 * layer — like someone is back there, watching. Pure CSS/SVG, monochrome,
 * respects prefers-reduced-motion.
 */
const coverStyles = `
@keyframes cover-pace {
  0% { transform: translateX(-16%) scale(1); }
  38% { transform: translateX(10%) scale(1.04); }
  52% { transform: translateX(14%) scale(1.16); }
  64% { transform: translateX(12%) scale(1.05); }
  100% { transform: translateX(-6%) scale(1); }
}
@keyframes cover-head {
  0%, 100% { transform: rotate(0deg) translateY(0); }
  30% { transform: rotate(-7deg) translateY(2%); }
  55% { transform: rotate(9deg) translateY(4%); }
  78% { transform: rotate(-3deg) translateY(1%); }
}
@keyframes cover-eyes {
  0%, 88%, 100% { opacity: 0; }
  90%, 96% { opacity: 0.9; }
}
@keyframes cover-flicker {
  0%, 100% { opacity: 0; }
  91% { opacity: 0; }
  92% { opacity: 0.14; }
  93% { opacity: 0; }
  95% { opacity: 0.1; }
  96% { opacity: 0; }
}
@keyframes cover-breathe {
  0%, 100% { transform: scaleY(1); }
  50% { transform: scaleY(1.025); }
}
.cover-figure { animation: cover-pace 26s ease-in-out infinite alternate; transform-origin: 50% 100%; will-change: transform; }
.cover-head { animation: cover-head 13s ease-in-out infinite; transform-origin: 50% 32%; transform-box: fill-box; }
.cover-body { animation: cover-breathe 5.5s ease-in-out infinite; transform-origin: 50% 100%; transform-box: fill-box; }
.cover-eyes { animation: cover-eyes 17s linear infinite; }
.cover-flicker { animation: cover-flicker 11s linear infinite; }
@media (prefers-reduced-motion: reduce) {
  .cover-figure, .cover-head, .cover-body, .cover-eyes, .cover-flicker { animation: none !important; }
  .cover-eyes { opacity: 0.55; }
}
`;

function ShadowFigure() {
  return (
    <svg
      viewBox="0 0 300 360"
      className="h-[135%] w-auto max-w-[80vw]"
      role="img"
      aria-label="A shadowy figure standing behind the cover"
      preserveAspectRatio="xMidYMax meet"
    >
      <defs>
        <filter id="cover-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
        <linearGradient id="cover-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0.92" />
          <stop offset="75%" stopColor="#000" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <g className="cover-body" filter="url(#cover-blur)" fill="url(#cover-fade)">
        <path d="M96 150 C78 210 70 285 74 352 L92 354 C90 292 96 224 108 168 Z" />
        <path d="M204 150 C222 210 230 285 226 352 L208 354 C210 292 204 224 192 168 Z" />
        <path d="M150 118 C112 118 92 140 88 178 C84 226 88 300 92 360 L208 360 C212 300 216 226 212 178 C208 140 188 118 150 118 Z" />
        <rect x="138" y="96" width="24" height="34" rx="8" />
      </g>
      <g className="cover-head" filter="url(#cover-blur)">
        <ellipse cx="150" cy="66" rx="34" ry="44" fill="#000" fillOpacity="0.94" />
        <g className="cover-eyes" fill="#e4e4e7">
          <ellipse cx="137" cy="66" rx="3.4" ry="2.2" />
          <ellipse cx="163" cy="66" rx="3.4" ry="2.2" />
        </g>
      </g>
    </svg>
  );
}

export function ProfileCover() {
  return (
    <BrandContextMenu>
      <div
        className={cn(
          "aspect-[16/10] border-x border-edge select-none sm:aspect-3/1",
          "relative overflow-hidden",
          "screen-line-before screen-line-after before:-top-px after:-bottom-px",
          "bg-zinc-100 dark:bg-zinc-950"
        )}
      >
        <style>{coverStyles}</style>
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(ellipse_55%_80%_at_50%_38%,rgba(0,0,0,0.16),transparent_70%)] dark:bg-[radial-gradient(ellipse_55%_80%_at_50%_38%,rgba(255,255,255,0.13),transparent_70%)]"
        />
        <span
          id="js-cover-mark"
          className="absolute inset-0 flex items-end justify-center"
        >
          <span className="cover-figure flex h-full items-end justify-center opacity-70 dark:opacity-90">
            <ShadowFigure />
          </span>
        </span>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 backdrop-blur-[1.5px] bg-[radial-gradient(var(--pattern-foreground)_1px,transparent_0)] bg-size-[10px_10px] bg-center [--pattern-foreground:var(--color-zinc-950)]/10 dark:[--pattern-foreground:var(--color-white)]/10"
        />
        <div
          aria-hidden
          className="cover-flicker pointer-events-none absolute inset-0 bg-white"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.28)_100%)] dark:bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.65)_100%)]"
        />
      </div>
    </BrandContextMenu>
  );
}
