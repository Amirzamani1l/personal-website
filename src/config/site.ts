import { USER } from "@/features/portfolio/data/user";
import type { NavItem } from "@/types/nav";

export const SITE_INFO = {
  name: USER.displayName,
  // Placeholder until a custom domain is connected.
  url: process.env.APP_URL || "https://amirzamani1l.github.io/personal-website",
  ogImage: `${process.env.APP_URL || "https://amirzamani1l.github.io/personal-website"}${USER.ogImage}`,
  description: USER.bio,
  keywords: USER.keywords,
};

export const META_THEME_COLORS = {
  light: "#ffffff",
  dark: "#09090b",
};

export const MAIN_NAV: NavItem[] = [
  { title: "Portfolio", href: "/" },
  { title: "Blog", href: "/blog" },
];

export const GITHUB_USERNAME = "Amirzamani1l";
export const SOURCE_CODE_GITHUB_REPO = "Amirzamani1l/personal-website";
export const SOURCE_CODE_GITHUB_URL =
  "https://github.com/Amirzamani1l/personal-website";

export const UTM_PARAMS = {
  utm_source: "amirzamani1l.github.io",
  utm_medium: "referral",
  utm_campaign: "portfolio",
};
