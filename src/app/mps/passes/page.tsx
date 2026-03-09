"use client";

import { DataTable, TableRef } from "@/components/data-table";
import TitleBar from "@/components/title-bar";
import { Loader2Icon, TicketCheckIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { passTableColumns } from "./pass-table-attributes";
import usePasses from "@/hooks/usePasses";
import { cn, getTime } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import MultiSelect, { TOption } from "@/components/multi-select";
import { PASSES_STATUS, QUERY_KEY, SAT_LIST } from "@/constants/global";
import Countdown from "@/components/countdown";
import { Checkbox } from "@/components/ui/checkbox";
import useURLQuery from "@/hooks/useURLQuery";
import DatePicker from "@/components/date-picker";
import { TPass } from "@/types/TPass";
import PassTableBulkActions from "./pass-table-bulk-actions";
import { CSVLink } from "react-csv";

type PassesRow = {
  Pass_ID: string;
  Sat: string;
  GS_ID: string;
  Provider: string;
  Pass_No: string;
  Duration: string;
  AOS: string;
  LOS: string;
  Provider_Id: string;
  Antenna: string;
  TCA: string;
  Max_Elevation: string;
  Type: string;
  Status: string;
};

type BookedPassRow = {
  Pass_ID: string;
  Sat: string;
  GS_ID: string;
  Provider: string;
  Pass_No: string;
  Duration: string;
  AOS: string;
  LOS: string;
  Provider_Id: string;
  Antenna: string;
  TCA: string;
  Max_Elevation: string;
  Type: string;
};

type GSEventRow = {
  sat: string;
  gs_id: string;
  aos: string;
  los: string;
};

const REFRESH_IN_SEC = 10 * 60;

const PassesPage = () => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<TOption[]>([]);
  const [selectedSat, setSelectedSat] = useState<TOption[]>([]);
  const [disableAutoRefresh, setDisableAutoRefresh] = useState(false);

  const tableRef = useRef<TableRef<TPass>>(null);

  const [selectedRows, setSelectedRows] = useState<TPass[]>([]);

  const { passes, loading, fetchPasses } = usePasses();

  const [searchParams, setSearchParams] = useURLQuery();
  const startTimeQuery = searchParams.get(QUERY_KEY.START_TIME);
  const endTimeQuery = searchParams.get(QUERY_KEY.END_TIME);
  const satQuery = searchParams.get(QUERY_KEY.SAT);
  const statusQuery = searchParams.get(QUERY_KEY.STATUS);

  const fetchPassesFromQuery = () => {
    if (startTimeQuery && endTimeQuery && satQuery && statusQuery) {
      fetchPasses({
        startTime: startTimeQuery,
        endTime: endTimeQuery,
        sat: satQuery,
        status: statusQuery,
      });
    }
    clearRowSelection();
  };

  useEffect(() => {
    const updateQueryValues = [];
    if (!startTimeQuery)
      updateQueryValues.push({
        label: QUERY_KEY.START_TIME,
        value: getTime(-12),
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
        { label: QUERY_KEY.START_TIME, value: getTime(-12) },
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

  const clearRowSelection = () => {
    tableRef.current?.getTable()?.resetRowSelection();
  };

  const onTabelDataRefresh = () => {
    fetchPassesFromQuery();
  };

  return (
    <div className="w-full">
      <TitleBar
        icon={<TicketCheckIcon className="w-7 h-7" />}
        title="Passes"
        subTitle="Contains all information about the passes"
        actions={
          <div className="flex justify-end items-center gap-4 w-full">
            {passes && (
              <CSVLink
                className={buttonVariants()}
                filename={`passes.csv`}
                data={(() => {
                  let final_list: BookedPassRow[] = [];
                  passes.forEach((pass) => {
                    if (pass.status === "BOOKED") {
                      let entry_row: BookedPassRow = {
                        Pass_ID: pass.pass_id || "",
                        Sat: pass.sat || "",
                        GS_ID: pass.gs_id || "",
                        Provider: pass.provider || "",
                        Pass_No: pass.pass_no || "",
                        Duration: pass.duration || "",
                        AOS: pass.aos.replace("T", " ").slice(0, -1),
                        LOS: pass.los.replace("T", " ").slice(0, -1),
                        Provider_Id: pass.provider_id || "",
                        Antenna: pass.antenna || "",
                        TCA: pass.tca || "",
                        Max_Elevation: pass.max_elevation || "",
                        Type: pass.type || "",
                      };
                      final_list.push(entry_row);
                    }
                  });
                  final_list.sort((a, b) => {
                    const dateA = new Date(a["AOS"]);
                    const dateB = new Date(b["AOS"]);

                    return dateA.getTime() - dateB.getTime();
                  });
                  return final_list;
                })()}
                enclosingCharacter={""}
              >
                Download Booked Passes
              </CSVLink>
            )}

            {passes && (
              <CSVLink
                className={buttonVariants()}
                filename={`passes.csv`}
                data={(() => {
                  let final_list: PassesRow[] = [];
                  passes.forEach((pass) => {
                    if (pass.status != "AVAILABLE") {
                      let entry_row: PassesRow = {
                        Pass_ID: pass.pass_id || "",
                        Sat: pass.sat || "",
                        GS_ID: pass.gs_id || "",
                        Provider: pass.provider || "",
                        Pass_No: pass.pass_no || "",
                        Duration: pass.duration || "",
                        AOS: pass.aos.replace("T", " ").slice(0, -1),
                        LOS: pass.los.replace("T", " ").slice(0, -1),
                        Provider_Id: pass.provider_id || "",
                        Antenna: pass.antenna || "",
                        TCA: pass.tca || "",
                        Max_Elevation: pass.max_elevation || "",
                        Type: pass.type || "",
                        Status: pass.status,
                      };
                      final_list.push(entry_row);
                    }
                  });
                  final_list.sort((a, b) => {
                    const dateA = new Date(a["AOS"]);
                    const dateB = new Date(b["AOS"]);

                    return dateA.getTime() - dateB.getTime();
                  });
                  return final_list;
                })()}
                enclosingCharacter={""}
              >
                Download Passes
              </CSVLink>
            )}

            {passes && (
              <CSVLink
                className={buttonVariants()}
                filename={`gs_events.csv`}
                data={(() => {
                  let final_list: GSEventRow[] = [];
                  passes.forEach((pass) => {
                    console.log(pass.aos);
                    if (pass.status === "AVAILABLE") {
                      let entry_row: GSEventRow = {
                        sat: pass.sat || "",
                        gs_id: pass.gs_id || "",
                        aos: pass.aos.replace("T", " ").split(".")[0],
                        los: pass.los.replace("T", " ").split(".")[0],
                      };
                      final_list.push(entry_row);
                    }
                  });
                  final_list.sort((a, b) => {
                    const dateA = new Date(a["aos"]);
                    const dateB = new Date(b["aos"]);

                    return dateA.getTime() - dateB.getTime();
                  });
                  return final_list;
                })()}
                enclosingCharacter={""}
              >
                Download GS Events CSV
              </CSVLink>
            )}

            <PassTableBulkActions
              selectedPasses={selectedRows}
              onRefresh={onTabelDataRefresh}
            />

            <div className="flex flex-col gap-2">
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
        <div className="flex flex-wrap items-end gap-2 w-fit">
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
            columns={passTableColumns(onTabelDataRefresh)}
            data={passes || []}
            onRowSelection={setSelectedRows}
            tableRef={tableRef}
            className="max-w-[calc(100vw-100px)]"
          />
        </div>
      </div>
    </div>
  );
};

export default PassesPage;
