import type { SocialLink } from "@/features/portfolio/types/social-links";
import { cn } from "@/lib/utils";

const ICON_PATHS: Record<string, string> = {
  GitHub: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.15c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.68 1.25 3.34.95.1-.74.4-1.25.72-1.53-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 1.28.41.36.78 1.06 0 2.12-.01 1.53 0 2.76 0 1.96 0 .3.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z",
  LinkedIn: "M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.55C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.72C24 .77 23.2 0 22.22 0z",
  Telegram: "M11.94 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.97 6.91-1.6 7.54c-.12.53-.44.66-.9.41l-2.48-1.83-1.2 1.15c-.13.13-.24.24-.5.24l.18-2.57 4.68-4.23c.2-.18-.04-.28-.32-.1L9.98 13.16 7.5 12.38c-.54-.17-.55-.54.11-.8l9.7-3.74c.45-.17.84.1.6.97z",
  Email: "M2 5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5zm2.3.3L12 11l7.7-5.7H4.3zM20 7.4l-8 5.9-8-5.9V19h16V7.4z",
};

export function SocialLinkItem({ title, description, href }: SocialLink) {
  const path = ICON_PATHS[title];

  return (
    <a
      className={cn(
        "flex size-9 items-center justify-center rounded-lg border border-edge bg-muted/50 text-foreground",
        "transition-colors select-none hover:bg-accent hover:text-accent-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      )}
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noopener noreferrer"
      title={description ? `${title} · ${description}` : title}
      aria-label={description ? `${title}: ${description}` : title}
    >
      {path ? (
        <svg
          viewBox="0 0 24 24"
          className="size-4.5 fill-current"
          aria-hidden="true"
        >
          <path d={path} />
        </svg>
      ) : (
        <span className="text-xs font-medium">{title.slice(0, 1)}</span>
      )}
      <span className="sr-only">{title}</span>
    </a>
  );
}
