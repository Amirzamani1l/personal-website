import { BrandMark } from "./brand-mark";

/**
 * Header logo is always visible, including at the top of the homepage
 * over the cover. BrandMark is theme-aware: black logo in light mode,
 * white logo in dark mode.
 */
export function SiteHeaderMark() {
  return <BrandMark />;
}
