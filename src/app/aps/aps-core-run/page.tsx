"use client";

import { DataTable } from "@/components/data-table";
import TitleBar from "@/components/title-bar";
import { Button } from "@/components/ui/button";
import { GalleryHorizontalIcon } from "lucide-react";
import { useEffect, useState } from "react";
import useURLQuery from "@/hooks/useURLQuery";
import {
  QUERY_KEY,
} from "@/constants/global";
import { getTime } from "@/lib/utils";
import DatePicker from "@/components/date-picker";
import { TooltipProvider } from "@/components/ui/tooltip";
import useApsCoreRun from "@/hooks/useApsCoreRun";
import { apsCoreTableColumnsV2 } from "./aps-core-table-attr";

type Props = {};

const APSCoreRunPage = (props: Props) => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const { runs, getApsCoreRun, loading } = useApsCoreRun();

  const [searchParams, setSearchParams] = useURLQuery();

  const startTimeQuery = searchParams.get(QUERY_KEY.START_TIME);
  const endTimeQuery = searchParams.get(QUERY_KEY.END_TIME);

  useEffect(() => {
    const updateQueryValues = [];
    if (!startTimeQuery)
      updateQueryValues.push({
        label: QUERY_KEY.START_TIME,
        value: getTime(-24),
      });
    if (!endTimeQuery)
      updateQueryValues.push({ label: QUERY_KEY.END_TIME, value: getTime(24) });

    setSearchParams(updateQueryValues);
  }, [searchParams]);

  useEffect(() => {
    if (startTimeQuery) {
      setStartTime(startTimeQuery);
    }
  }, [startTimeQuery]);

  useEffect(() => {
    if (endTimeQuery) {
      setEndTime(endTimeQuery);
    }
  }, [endTimeQuery]);

  useEffect(() => {
    if (startTimeQuery && endTimeQuery) {
      getApsCoreRun({
        start_time: startTimeQuery,
        end_time: endTimeQuery,
      });
    }
  }, [startTimeQuery, endTimeQuery]);

  return (
    <div className="w-full">
      <TitleBar
        icon={<GalleryHorizontalIcon className="w-7 h-7" />}
        title="APS Core Runs"
        subTitle="Contains all runs of APS Core"
      />
      <div className="p-4">
        <div className="flex items-end gap-2">
          {/* Start Date Picker */}
          <fieldset>
            <label className="text-xs">Start Date:</label>
            <DatePicker date={startTime} onDateChange={setStartTime} />
          </fieldset>

          {/* End Date Picker */}
          <fieldset>
            <label className="text-xs">End Date:</label>
            <DatePicker
              date={endTime}
              onDateChange={setEndTime}
              min={startTime}
              disabled={!startTime}
            />
          </fieldset>

          <Button
            disabled={!startTime && !endTime}
            className="ml-2"
            onClick={() => {
              const newParams = [
                { label: QUERY_KEY.START_TIME, value: startTime },
                { label: QUERY_KEY.END_TIME, value: endTime },
              ];
              setSearchParams(newParams);
            }}
          >
            Search
          </Button>
        </div>
        <TooltipProvider>
          <div className="pt-4">
            <DataTable
              columns={apsCoreTableColumnsV2()}
              data={runs || []}
              loading={loading}
              highlightEvenRows
              defaultSort={[{ id: "id", desc: true }]}
            />
          </div>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default APSCoreRunPage;
