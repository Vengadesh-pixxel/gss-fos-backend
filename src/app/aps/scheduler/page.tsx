"use client";

import TitleBar from "@/components/title-bar";
import { FileClockIcon, Loader2Icon } from "lucide-react";
import React, { useState } from "react";
import useSchedulerRuns from "@/hooks/useSchedulerRuns";
import { DataTable } from "@/components/data-table";
import { schedulerTableColumns } from "./scheduler-table-attr";
import DatePicker from "@/components/date-picker";
import { Button } from "@/components/ui/button";
import useConfirmation from "@/hooks/useConfirmation";
import { toast } from "react-toastify";
import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";

type Props = {};

const TasksPage = (props: Props) => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const { scheduleRuns, fetchScheduleRuns, loading } = useSchedulerRuns();
  const { withConfirmation } = useConfirmation();

  const onApplyChanges = () => {
    fetchScheduleRuns({
      startTime,
      endTime,
    });
  };

  const onCreateFinePlan = async (id: string) => {
    withConfirmation({
      title: "Are you sure want to create a fine plan?",
      action: () => {
        const promise = aps_api.post(ENDPOINT.finePlan, {
          scheduler_run_id: String(id),
        });
        toast.promise(promise, {
          pending: "Please wait...",
          success: `Successfully created fine plan for run id: ${id}`,
          error: "Something went wrong!",
        });
      },
    });
  };

  return (
    <div className="w-full">
      <TitleBar
        icon={<FileClockIcon className="w-7 h-7" />}
        title="Scheduler"
        subTitle="Contains all runs"
      />
      <div className="flex flex-wrap items-end gap-2 w-fit p-4">
        <fieldset>
          <label className="text-xs">Start Date:</label>
          <DatePicker date={startTime} onDateChange={setStartTime} />
        </fieldset>
        <fieldset>
          <label className="text-xs">End Date:</label>
          <DatePicker date={endTime} onDateChange={setEndTime} />
        </fieldset>
        <Button onClick={onApplyChanges} disabled={loading}>
          {loading && <Loader2Icon className="w-4 h-4 animate-spin" />}
          Apply
        </Button>
      </div>
      <div className="p-4">
        <DataTable
          columns={schedulerTableColumns(onCreateFinePlan)}
          data={scheduleRuns || []}
        />
      </div>
    </div>
  );
};

export default TasksPage;
