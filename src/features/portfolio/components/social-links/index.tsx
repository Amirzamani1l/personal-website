import { SOCIAL_LINKS } from "../../data/social-links";
import { Panel, PanelContent } from "../panel";
import { SocialLinkItem } from "./social-link-item";

export function SocialLinks() {
  return (
    <Panel>
      <h2 className="sr-only">Social Links</h2>

      <PanelContent>
        <div className="flex flex-wrap items-center gap-2">
          {SOCIAL_LINKS.map((link, index) => {
            return <SocialLinkItem key={index} {...link} />;
          })}
        </div>
      </PanelContent>
    </Panel>
  );
}
