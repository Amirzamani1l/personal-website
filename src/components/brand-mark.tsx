import { cn } from "@/lib/utils";
import { withBasePath } from "@/utils/asset";

type BrandMarkProps = {
  className?: string;
  "data-visible"?: boolean;
  "aria-hidden"?: boolean | "true" | "false";
};

/** Amir's own MARGIN logo (transparent PNG), theme-aware. */
export function BrandMark({ className, ...props }: BrandMarkProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center justify-center select-none",
        !/(^|\s)(h-|size-)/.test(className ?? "") && "h-6",
        className
      )}
    >
      <img
        src={withBasePath("/margin-logo-black.png")}
        alt="MARGIN Labs logo"
        className="h-full w-auto object-contain dark:hidden"
        draggable={false}
      />
      <img
        src={withBasePath("/margin-logo-white.png")}
        alt="MARGIN Labs logo"
        className="hidden h-full w-auto object-contain dark:block"
        draggable={false}
      />
    </span>
  );
}

export function getMarkSVG(color: string) {
  const file = color === "#000" ? "margin-logo-black.png" : "margin-logo-white.png";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 564"><image href="https://amirzamani1l.github.io/personal-website/${file}" width="640" height="564"/></svg>`;
}
