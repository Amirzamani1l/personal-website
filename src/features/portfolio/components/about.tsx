"use client";

import { useState } from "react";

import { Markdown } from "@/components/markdown";
import { ProseMono } from "@/components/ui/typography";
import { USER } from "@/features/portfolio/data/user";
import { cn } from "@/lib/utils";

import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel";

export function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Panel id="about">
      <PanelHeader>
        <PanelTitle>About</PanelTitle>
      </PanelHeader>

      <PanelContent>
        <div
          className={cn(
            "relative transition-[max-height] duration-500 ease-in-out",
            expanded
              ? "max-h-[2000px] [mask-image:linear-gradient(to_bottom,transparent_0,black_28px,black_calc(100%-28px),transparent_100%)]"
              : "max-h-28 overflow-hidden [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]"
          )}
        >
          <ProseMono>
            <Markdown>{USER.about}</Markdown>
          </ProseMono>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-3 font-mono text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      </PanelContent>
    </Panel>
  );
}
