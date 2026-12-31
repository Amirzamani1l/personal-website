import dynamic from "next/dynamic";

import { BrandMark } from "@/components/brand-mark";
import { IsometricMarginArtwork } from "@/components/isometric-margin";

import { Panel, PanelHeader, PanelTitle } from "./panel";

const BrandContextMenu = dynamic(() =>
  import("@/components/brand-context-menu").then((mod) => mod.BrandContextMenu)
);

export function Brand() {
  return (
    <Panel>
      <PanelHeader>
        <PanelTitle>Brand</PanelTitle>
      </PanelHeader>

      <BrandContextMenu>
        <div className="grid grid-cols-[2rem_1fr]">
          <div className="flex h-28 items-center justify-center border-r border-dashed border-edge bg-background">
            <span className="rotate-270 text-sm text-muted-foreground select-none">
              Mark
            </span>
          </div>

          <div className="screen-line-after flex items-center justify-center pr-8 after:z-1">
            <BrandMark className="h-16 w-auto sm:h-20" />
          </div>

          <div className="flex h-28 items-center justify-center border-r border-dashed border-edge bg-background">
            <span className="rotate-270 text-sm text-muted-foreground select-none">
              Logotype
            </span>
          </div>

          <div className="screen-line-after flex items-center justify-center pr-8 after:z-1">
            <div className="h-20 w-full max-w-xl px-2 sm:h-24 sm:px-0 text-zinc-800 dark:text-zinc-100"><IsometricMarginArtwork /></div>
          </div>
        </div>
      </BrandContextMenu>
    </Panel>
  );
}
