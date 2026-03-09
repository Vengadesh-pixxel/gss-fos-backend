import TitleBar from "@/components/title-bar";
import { SettingsIcon, UploadIcon } from "lucide-react";
import React from "react";
import RunSchedulerForm from "./run-scheduler-form";
import RunSchedulerFormWithApsCore from "./run-scheduler-form_old";

type Props = {};

const RunSchedulerPage = (props: Props) => {
  return (
    <div className="w-full flex flex-col space-y-8">
      <div>
        <TitleBar
          icon={<UploadIcon className="w-7 h-7" />}
          title="Run Scheduler Without APS Core"
        />
        <div className="p-4">
          <RunSchedulerForm />
        </div>
      </div>

      <div className="border-t border-gray-700" />

      <div>
        <TitleBar
          icon={<UploadIcon className="w-7 h-7" />}
          title="Run Scheduler With APS Core"
        />
        <div className="p-4">
          <RunSchedulerFormWithApsCore />
        </div>
      </div>
    </div>
  );
};

export default RunSchedulerPage;
