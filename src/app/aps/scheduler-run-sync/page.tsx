import TitleBar from "@/components/title-bar";
import { UploadIcon } from "lucide-react";
import React from "react";
import SyncSchedulerForm from "./sync-scheduler-run-form";

type Props = {};

const SchedulerRunSync = (props: Props) => {
  return (
    <div className="w-full">
      <TitleBar
        icon={<UploadIcon className="w-7 h-7" />}
        title="Sync Optimiser"
      />
      <div className="p-4">
      <SyncSchedulerForm />
      </div>
    </div>
  );
};

export default SchedulerRunSync;
