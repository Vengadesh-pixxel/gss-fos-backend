"use client";

import { DataTable } from "@/components/data-table";
import TitleBar from "@/components/title-bar";
import { Button } from "@/components/ui/button";
import { GalleryHorizontalIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { captureTableColumnsV2 } from "../../captures/v2/capture-table-attr";
import useURLQuery from "@/hooks/useURLQuery";
import {
  COMMAND_INTENTION_LIST,
  COMMAND_SENT_LIST,
  QUERY_KEY,
  SAT_LIST,
} from "@/constants/global";
import { getTime } from "@/lib/utils";
import DatePicker from "@/components/date-picker";
import useCaptures from "@/hooks/useCaptures";
import MultiSelect, { TOption } from "@/components/multi-select";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Input } from "@/components/ui/input";

type Props = {};

const CapturePage = (props: Props) => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedSat, setSelectedSat] = useState<TOption[]>([]);
  const [query, setQuery] = useState("");
  const [selectedCommandIntentionList, setCommandIntentionList] = useState<
    TOption[]
  >([]);
  const [selectedCommandSentList, setCommandSentList] = useState<TOption[]>([]);

  const { captures, getCaptures } = useCaptures();
  const filteredCaptures = captures?.filter(
    (c) =>
      JSON.stringify(Object.values(c))
        .toLowerCase()
        .includes(query.toLowerCase())
  );


  const [searchParams, setSearchParams] = useURLQuery();

  const startTimeQuery = searchParams.get(QUERY_KEY.START_TIME);
  const endTimeQuery = searchParams.get(QUERY_KEY.END_TIME);
  const satQuery = searchParams.get(QUERY_KEY.SAT);
  const commandIntentionListQuery = searchParams.get(
    QUERY_KEY.COMMAND_INTENTION_LIST
  );
  const commandSentListQuery = searchParams.get(QUERY_KEY.COMMAND_SENT_LIST);

  useEffect(() => {
    const updateQueryValues = [];
    if (!startTimeQuery)
      updateQueryValues.push({
        label: QUERY_KEY.START_TIME,
        value: getTime(-6),
      });
    if (!endTimeQuery)
      updateQueryValues.push({ label: QUERY_KEY.END_TIME, value: getTime(12) });

    if (!satQuery)
      updateQueryValues.push({
        label: QUERY_KEY.SAT,
        value: SAT_LIST.join(","),
      });

    if (!commandIntentionListQuery)
      updateQueryValues.push({
        label: QUERY_KEY.COMMAND_INTENTION_LIST,
        value: COMMAND_INTENTION_LIST.map(item => item.value).join(","),
      });

    if (!commandSentListQuery)
      updateQueryValues.push({
        label: QUERY_KEY.COMMAND_SENT_LIST,
        value: COMMAND_SENT_LIST.map((item) => item.value).join(","),
      });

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
    if (satQuery) {
      const satOptions = satQuery
        .split(",")
        .map((s) => ({ label: s, value: s }));
      setSelectedSat(satOptions);
    }
  }, [satQuery]);

  useEffect(() => {
    if (commandIntentionListQuery) {
      const commandIntentionListOptions = commandIntentionListQuery
        .split(",")
        .map((s) => ({ label: s, value: s }));
      setCommandIntentionList(commandIntentionListOptions);
    }
  }, [commandIntentionListQuery]);

  useEffect(() => {
    if (commandSentListQuery) {
      const commandSentListOptions = commandSentListQuery
        .split(",")
        .map((s) => ({ label: s, value: s }));
      setCommandSentList(commandSentListOptions);
    }
  }, [commandSentListQuery]);

  useEffect(() => {
    if (startTimeQuery && endTimeQuery) {
      getCaptures({
        start_time: startTimeQuery,
        end_time: endTimeQuery,
        sats: satQuery ?? "",
        command_intention_list: commandIntentionListQuery ?? "",
        command_sent_list: commandSentListQuery ?? "",
      });
    }
  }, [
    startTimeQuery,
    endTimeQuery,
    satQuery,
    commandIntentionListQuery,
    commandSentListQuery,
  ]);

  return (
    <div className="w-full">
      <TitleBar
        icon={<GalleryHorizontalIcon className="w-7 h-7" />}
        title="Captures"
        subTitle="Contains all captures"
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

          <MultiSelect
            label="S/c"
            options={SAT_LIST.map((sat) => ({ label: sat, value: sat }))}
            selectedOptions={selectedSat}
            onSelectChange={setSelectedSat}
            hideClearButton
          />

          <MultiSelect
            label="Command Intention List"
            options={COMMAND_INTENTION_LIST}
            selectedOptions={selectedCommandIntentionList}
            onSelectChange={setCommandIntentionList}
            hideClearButton
          />
          <MultiSelect
            label="Command Sent List"
            options={COMMAND_SENT_LIST}
            selectedOptions={selectedCommandSentList}
            onSelectChange={setCommandSentList}
            hideClearButton
          />

          <Button
            disabled={!startTime && !endTime}
            className="ml-2"
            onClick={() => {
              const newParams = [
                { label: QUERY_KEY.START_TIME, value: startTime },
                { label: QUERY_KEY.END_TIME, value: endTime },
                {
                  label: QUERY_KEY.SAT,
                  value: selectedSat.map((s) => s.value).join(","),
                },
                {
                  label: QUERY_KEY.COMMAND_INTENTION_LIST,
                  value:
                    selectedCommandIntentionList
                      ?.map((s) => s.value)
                      .join(",") ?? "",
                },
                {
                  label: QUERY_KEY.COMMAND_SENT_LIST,
                  value:
                    selectedCommandSentList?.map((s) => s.value).join(",") ??
                    "",
                },
              ];
              setSearchParams(newParams);
            }}
          >
            Search
          </Button>
        </div>
        <div className="flex items-end gap-2 mt-4">
          <fieldset className="flex flex-col w-full sm:w-64">
            <Input
              type="text"
              placeholder="Enter keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-8 w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </fieldset>
        </div>
        <TooltipProvider>
          <div className="pt-4">
            <DataTable
              columns={captureTableColumnsV2()}
              data={filteredCaptures || []}
              highlightEvenRows
              showPagination
            />
          </div>
        </TooltipProvider>
      </div>
    </div>
  );
};

export default CapturePage;
