"use client";

import { DataTable } from "@/components/data-table";
import TitleBar from "@/components/title-bar";
import { Button } from "@/components/ui/button";
import { GalleryHorizontalIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { taskTableColumnsV2 } from "./task-table-attr";
import useTasksV2 from "@/hooks/useTasksV2";
import useURLQuery from "@/hooks/useURLQuery";
import { APS_TASK_PROVIDER_TYPE, QUERY_KEY } from "@/constants/global";
import { getDate, getTime } from "@/lib/utils";
import DatePicker from "@/components/date-picker";
import MultiSelect, { TOption } from "@/components/multi-select";
import { Input } from "@/components/ui/input";

type Props = {};

const TasksPage = (props: Props) => {
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedProviderType, setSelectedProviderType] = useState<TOption[]>(
    []
  );
  const [query, setQuery] = useState("");

  const [searchParams, setSearchParams] = useURLQuery();

  const startTimeQuery = searchParams.get(QUERY_KEY.START_TIME);
  const endTimeQuery = searchParams.get(QUERY_KEY.END_TIME);
  const providerTypeQuery = searchParams.get(QUERY_KEY.PROVIDER_TYPE);

  const { tasks, getTasks, loading } = useTasksV2();
  const filteredTasks = tasks?.filter(
    (t) =>
      JSON.stringify(Object.values(t))
        .toLowerCase()
        .includes(query.toLowerCase())
    //{

    // if(t.name.toLowerCase().includes(query.toLowerCase())){
    //   return true
    // }
    // if(t.name.toLowerCase().includes(query.toLowerCase())){
    //   return true
    // }
    // return false
    //}
  );

  useEffect(() => {
    const updateQueryValues = [];
    if (!startTimeQuery)
      updateQueryValues.push({
        label: QUERY_KEY.START_TIME,
        value: getDate(-1),
      });

    if (!endTimeQuery)
      updateQueryValues.push({ label: QUERY_KEY.END_TIME, value: getDate(1) });

    if (!providerTypeQuery)
      updateQueryValues.push({
        label: QUERY_KEY.PROVIDER_TYPE,
        value: APS_TASK_PROVIDER_TYPE.map((item) => item.value).join(","),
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
    if (providerTypeQuery) {
      const providerTypeOptions = providerTypeQuery
        .split(",")
        .map((s) => ({ label: s, value: s }));
      setSelectedProviderType(providerTypeOptions);
    }
  }, [providerTypeQuery]);

  useEffect(() => {
    if (startTimeQuery && endTimeQuery) {
      getTasks({
        start_date: startTimeQuery,
        end_date: endTimeQuery,
        provider_type: providerTypeQuery ?? "",
      });
    }
  }, [startTimeQuery, endTimeQuery, providerTypeQuery]);

  return (
    <div className="w-full">
      <TitleBar
        icon={<GalleryHorizontalIcon className="w-7 h-7" />}
        title="Tasks"
        subTitle="Contains all tasks"
      />
      <div className="p-4">
        <div className="flex flex-wrap items-end gap-4">
          <fieldset>
            <label className="text-xs">Start Date:</label>
            <DatePicker
              type="date"
              date={startTime}
              max={endTime}
              onDateChange={setStartTime}
            />
          </fieldset>
          <fieldset>
            <label className="text-xs">End Date:</label>
            <DatePicker
              type="date"
              date={endTime}
              onDateChange={setEndTime}
              min={startTime}
              disabled={!startTime}
            />
          </fieldset>

          <MultiSelect
            label="Provider Type"
            options={APS_TASK_PROVIDER_TYPE}
            selectedOptions={selectedProviderType}
            onSelectChange={setSelectedProviderType}
            hideClearButton
          />
          <Button
            disabled={!startTime && !endTime}
            className="ml-2"
            onClick={() => {
              setSearchParams([
                { label: QUERY_KEY.START_TIME, value: startTime },
                { label: QUERY_KEY.END_TIME, value: endTime },
                {
                  label: QUERY_KEY.PROVIDER_TYPE,
                  value:
                    selectedProviderType?.map((s) => s.value).join(",") ?? "",
                },
              ]);
            }}
          >
            Apply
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

        {/* Table */}
        <div className="pt-4">
          <DataTable
            loading={loading}
            columns={taskTableColumnsV2()}
            data={filteredTasks || []}
            highlightEvenRows
            showPagination
          />
        </div>
      </div>
    </div>
  );
};

export default TasksPage;
