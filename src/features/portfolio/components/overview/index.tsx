import { MapPinIcon } from "lucide-react";

import { USER } from "@/features/portfolio/data/user";

import { Panel, PanelContent } from "../panel";
import { CurrentLocalTimeItem } from "./current-local-time-item";
import { EmailItem } from "./email-item";
import { IntroItem, IntroItemContent, IntroItemIcon } from "./intro-item";
import { JobItem } from "./job-item";

export function Overview() {
  return (
    <Panel>
      <h2 className="sr-only">Overview</h2>

      <PanelContent>
        <div className="grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
          {USER.jobs.map((job, index) => {
            return (
              <JobItem
                key={index}
                title={job.title}
                company={job.company}
                website={job.website}
              />
            );
          })}

          <IntroItem>
            <IntroItemIcon>
              <MapPinIcon />
            </IntroItemIcon>
            <IntroItemContent aria-label={`Location: ${USER.address}`}>
              {USER.address}
            </IntroItemContent>
          </IntroItem>

          <EmailItem email={USER.email} />

          <CurrentLocalTimeItem timeZone={USER.timeZone} />
        </div>
      </PanelContent>
    </Panel>
  );
}
