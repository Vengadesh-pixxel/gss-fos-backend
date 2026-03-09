"use client";

import { DataTable } from "@/components/data-table";
import TitleBar from "@/components/title-bar";
import { DownloadIcon, Loader2Icon, TicketCheckIcon } from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { eventsTableColumns } from "./events-table-attributes";
import useEventsTable from "@/hooks/useEventsTable";
import { cn, getTime } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import MultiSelect, { TOption } from "@/components/multi-select";
import { PASSES_STATUS, QUERY_KEY, SAT_LIST } from "@/constants/global";
import Countdown from "@/components/countdown";
import { Checkbox } from "@/components/ui/checkbox";
import { CSVLink } from "react-csv";
import useURLQuery from "@/hooks/useURLQuery";
import DatePicker from "@/components/date-picker";
import { getRecentEventList, splitEvents } from "@/lib/eclipseUtils";
import {
  calculateTimeDifferenceWithPrecision,
  getUTCDate,
} from "@/lib/time-utils";

const REFRESH_IN_SEC = 10 * 60;

type Row = {
  "Event Type": string;
  "Event ID": string;
  "Event Time (UTC)": string;
  "Duration (s)": number;
  "Extra Data": string;
};

const EventsTablePage = () => {
  function formatDateToCustomString(dateString: string): string {
    const date = new Date(dateString);
    const year = date.getUTCFullYear();
    const month = date.getUTCMonth() + 1;
    const day = date.getUTCDate();
    const hours = date.getUTCHours();
    const minutes = date.getUTCMinutes();
    const seconds = date.getUTCSeconds();
    const milliseconds = date.getUTCMilliseconds();

    return `datetime.datetime(${year}, ${month}, ${day}, ${hours}, ${minutes}, ${seconds}, ${milliseconds})`;
  }

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<TOption[]>([]);
  const [selectedSat, setSelectedSat] = useState<TOption[]>([]);
  const [disableAutoRefresh, setDisableAutoRefresh] = useState(false);

  const { passes, loading, fetchEventsTable } = useEventsTable();
  const splittedEvents = useMemo(
    () => (passes ? splitEvents(passes) : []),
    [passes]
  );

  const [searchParams, setSearchParams] = useURLQuery();
  const startTimeQuery = searchParams.get(QUERY_KEY.START_TIME);
  const endTimeQuery = searchParams.get(QUERY_KEY.END_TIME);
  const satQuery = searchParams.get(QUERY_KEY.SAT);
  const statusQuery = searchParams.get(QUERY_KEY.STATUS);

  const fetchPassesFromQuery = () => {
    if (startTimeQuery && endTimeQuery && satQuery && statusQuery) {
      fetchEventsTable({
        startTime: startTimeQuery,
        endTime: endTimeQuery,
        sat: satQuery,
        status: statusQuery,
      });
    }
  };

  useEffect(() => {
    const updateQueryValues = [];
    if (!startTimeQuery)
      updateQueryValues.push({
        label: QUERY_KEY.START_TIME,
        value: getTime(-3),
      });

    if (!endTimeQuery)
      updateQueryValues.push({ label: QUERY_KEY.END_TIME, value: getTime(12) });

    if (!satQuery)
      updateQueryValues.push({
        label: QUERY_KEY.SAT,
        value: SAT_LIST.join(","),
      });

    if (!statusQuery)
      updateQueryValues.push({
        label: QUERY_KEY.STATUS,
        value: PASSES_STATUS.join(","),
      });

    setSearchParams(updateQueryValues);
  }, [searchParams]);

  useEffect(() => {
    if (startTimeQuery) setStartTime(startTimeQuery);
  }, [startTimeQuery]);

  useEffect(() => {
    if (endTimeQuery) setEndTime(endTimeQuery);
  }, [endTimeQuery]);

  useEffect(() => {
    if (satQuery) {
      setSelectedSat(satQuery.split(",").map((s) => ({ label: s, value: s })));
    }
  }, [satQuery]);

  useEffect(() => {
    if (statusQuery) {
      setSelectedStatus(
        statusQuery.split(",").map((s) => ({ label: s, value: s }))
      );
    }
  }, [statusQuery]);

  useEffect(() => {
    fetchPassesFromQuery();
  }, [startTimeQuery, endTimeQuery, satQuery, statusQuery]);

  useEffect(() => {
    if (disableAutoRefresh) return;
    const interval = setInterval(() => {
      setSearchParams([
        { label: QUERY_KEY.START_TIME, value: getTime(-3) },
        { label: QUERY_KEY.END_TIME, value: getTime(12) },
      ]);
    }, REFRESH_IN_SEC * 1000);
    return () => clearInterval(interval);
  }, [disableAutoRefresh]);

  const onApplyChanges = () => {
    setSearchParams([
      { label: QUERY_KEY.START_TIME, value: startTime },
      { label: QUERY_KEY.END_TIME, value: endTime },
      {
        label: QUERY_KEY.SAT,
        value: selectedSat.map((s) => s.value).join(","),
      },
      {
        label: QUERY_KEY.STATUS,
        value: selectedStatus.map((s) => s.value).join(","),
      },
    ]);
  };

  return (
    <div className="w-full">
      <TitleBar
        icon={<TicketCheckIcon className="w-7 h-7" />}
        title="Events"
        subTitle="Contains all information about the events"
        actions={
          <div className="flex items-center justify-between w-full">
            <div className="flex gap-2 ml-auto">
              {passes && (
                <CSVLink
                  className={cn("ml-auto mr-3", buttonVariants())}
                  filename={`passes.csv`}
                  data={(() => {
                    let final_list: Row[] = [];
                    passes.forEach((pass) => {
                      if (pass.event_type === "ECLIPSE") {
                        let duration = calculateTimeDifferenceWithPrecision(
                          getUTCDate(pass.start_time),
                          getUTCDate(pass.end_time)
                        );

                        let entry_row = {
                          "Event Type": "Eclipse",
                          "Event ID": "Entry",
                          "Event Time (UTC)": pass.start_time
                            .replace("T", " ")
                            .slice(0, -1),
                          "Duration (s)": duration,
                          "Extra Data": `"{'End Time': ${formatDateToCustomString(
                            pass.end_time
                          )}}"`,
                        };
                        let exit_row = {
                          "Event Type": "Eclipse",
                          "Event ID": "Exit",
                          "Event Time (UTC)": pass.end_time
                            .replace("T", " ")
                            .slice(0, -1),
                          "Duration (s)": duration,
                          "Extra Data": `"{'Start Time': ${formatDateToCustomString(
                            pass.start_time
                          )}}"`,
                        };

                        final_list.push(entry_row, exit_row);
                      } else {
                        let aos_row = {
                          "Event Type": "GS_pass",
                          "Event ID": "AOS",
                          "Event Time (UTC)": pass.aos
                            .replace("T", " ")
                            .slice(0, -1),
                          "Duration (s)": Number(pass.duration),
                          "Extra Data": `"{'TCA': '${pass.tca}', 'MAX_EL': ${
                            pass.max_elevation
                          }, 'GS_NAME': '${pass.gs_id}', 'Pass_ID': '${
                            pass.pass_no
                          }', 'LOS': '${pass.los.slice(0, -1)}'}"`,
                        };
                        let los_row = {
                          "Event Type": "GS_pass",
                          "Event ID": "LOS",
                          "Event Time (UTC)": pass.los
                            .replace("T", " ")
                            .slice(0, -1),
                          "Duration (s)": Number(pass.duration),
                          "Extra Data": `"{'TCA': ${pass.tca}, 'MAX_EL': ${
                            pass.max_elevation
                          }, 'GS_NAME': ${pass.gs_id}, 'Pass_ID': '${
                            pass.pass_no
                          }', 'AOS': None}"`,
                        };
                        final_list.push(aos_row, los_row);
                      }
                    });
                    final_list.sort((a, b) => {
                      const dateA = new Date(a["Event Time (UTC)"]);
                      const dateB = new Date(b["Event Time (UTC)"]);

                      return dateA.getTime() - dateB.getTime();
                    });
                    return final_list;
                  })()}
                  enclosingCharacter={""}
                >
                  Download CSV
                </CSVLink>
              )}
            </div>
            <div className="flex flex-col gap-2 items-end">
              {!disableAutoRefresh && <Countdown timeInSec={REFRESH_IN_SEC} />}
              <label className="flex gap-2 text-sm items-center cursor-pointer">
                <Checkbox
                  checked={disableAutoRefresh}
                  onCheckedChange={(checked) =>
                    setDisableAutoRefresh(!!checked)
                  }
                />
                Disable Auto Refresh
              </label>
            </div>
          </div>
        }
      />
      <div className="p-4 flex flex-col gap-2 flex-wrap">
        <div className="flex items-end gap-2 w-fit">
          <fieldset>
            <label className="text-xs">Start Date:</label>
            <DatePicker date={startTime} onDateChange={setStartTime} />
          </fieldset>
          <fieldset>
            <label className="text-xs">End Date:</label>
            <DatePicker date={endTime} onDateChange={setEndTime} />
          </fieldset>
          <MultiSelect
            label="S/c"
            options={SAT_LIST.map((sat) => ({ label: sat, value: sat }))}
            selectedOptions={selectedSat}
            onSelectChange={setSelectedSat}
            hideClearButton
          />
          <MultiSelect
            label="Status"
            options={PASSES_STATUS.map((s) => ({ label: s, value: s }))}
            selectedOptions={selectedStatus}
            onSelectChange={setSelectedStatus}
            hideClearButton
          />
          <Button onClick={onApplyChanges} disabled={loading}>
            {loading && <Loader2Icon className="w-4 h-4 animate-spin" />}
            Apply
          </Button>
        </div>
        <div className="pt-4">
          <DataTable
            loading={loading}
            columns={eventsTableColumns}
            data={splittedEvents || []}
          />
        </div>
      </div>
    </div>
  );
};

export default EventsTablePage;
