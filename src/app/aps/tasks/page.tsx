"use client";

import { DataTable, TableRef } from "@/components/data-table";
import TitleBar from "@/components/title-bar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useTasks from "@/hooks/useTasks";
import { GalleryHorizontalIcon } from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { taskTableColumns } from "./task-table-attr";
import { stripTableColumns } from "./strip-table-attr";
import { TStrip } from "@/types/TStrip";
import TaskActions from "./task-table-actions";
import { TTask } from "@/types/TTask";
import { TOpportunity } from "@/types/TOpportunity";
import { opportunityTableColumns } from "./opp-table-attr";
import { TCapture } from "@/types/TCaptures";
import { captureTableColumns } from "./capture-table-attr";
import { CSVLink } from "react-csv";

type Props = {};

const TasksPage = (props: Props) => {

  const tableRef = useRef<TableRef<TTask>>(null);

  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [selectedTasks, setSelectedTasks] = useState<TTask[]>();
  const [selectedStrips, setSelectedStrips] = useState<
    Record<string, TStrip[]>
  >({});

  const [selectedOpportunity, setSelectedOpportunity] = useState<
    Record<string, TOpportunity[]>
  >({});

  const clearRowSelection = () => {
    tableRef.current?.getTable()?.resetRowSelection();
  };

  const {
    tasks,
    strips,
    opportunities,
    getTasks,
    getStrips,
    getOpportunities,
    getCatures,
  } = useTasks();
  
  return (
    <div className="w-full">
      <TitleBar
        icon={<GalleryHorizontalIcon className="w-7 h-7" />}
        title="Tasks"
        subTitle="Contains all tasks"
        actions={
          <div className="flex justify-end items-center gap-4 w-full">
            {opportunities && tasks && strips && (
              <CSVLink
                className={buttonVariants()}
                filename={"opportunities.csv"}
                data={(() => {
                  const stripMap = new Map(strips.map((s) => [s.id, s]));
                  const taskMap = new Map(tasks.map((t) => [t.id, t]));

                  const final_list = opportunities.reduce(
                    (acc: any[], opp, index) => {
                      const strip = stripMap.get(opp.strip_id);
                      const task = strip ? taskMap.get(strip.task_id) : null;

                      if (strip && task) {
                        acc.push({
                          opportunity_id: index + 1,
                          sat: opp.sat,
                          strip_id: opp.strip_id,
                          start_time: opp.start_time,
                          end_time: opp.end_time,
                          task_id: strip.task_id,
                          latitude: opp.latitude ?? "",
                          longitude: opp.longitude ?? "",
                          tile_strips: opp.tile_strips ?? "",
                          tile_count: strip.tile_count ?? "",
                          capture_start: task.capture_start,
                          capture_end: task.capture_end,
                          Sun_in_view: opp.Sun_in_view,
                          Earth_in_view: opp.Earth_in_view,
                          Moon_in_view: opp.Moon_in_view,
                          off_nadir_angle: opp.off_nadir_angle,
                          area: opp.area ?? "",
                          cloud_cover_limit: task.max_cloud_cover ?? 0,
                          cloud_cover: opp.cloud_cover ?? 0,
                          max_slew: task.max_slew,
                          global_priority: task.global_priority,
                        });
                      }

                      return acc;
                    },
                    []
                  );

                  console.log("Final Opportunities CSV:", final_list);
                  return final_list;
                })()}
                enclosingCharacter=""
              >
                Download CSV
              </CSVLink>
            )}
            <TaskActions
              className="ml-auto"
              selectedTasks={selectedTasks}
              selectedStrips={Object.values(selectedStrips).flat()}
              selectedOpportunity={Object.values(selectedOpportunity).flat()}
              onRefresh={() => {
                clearRowSelection();
                getTasks({
                  start_date: startTime,
                  end_date: endTime,
                });
              }}
            />
          </div>
        }
      />
      <div className="p-4">
        <div className="flex items-end gap-2">
          <fieldset>
            <label className="text-xs">Start Date:</label>
            <Input
              type="date"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </fieldset>
          <fieldset>
            <label className="text-xs">End Date:</label>
            <Input
              type="date"
              min={startTime}
              disabled={!startTime}
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </fieldset>
          <Button
            disabled={!startTime && !endTime}
            className="ml-2"
            onClick={() => {
              getTasks({
                start_date: startTime,
                end_date: endTime,
              });
            }}
          >
            Search
          </Button>
        </div>
        <div className="pt-4">
          <DataTable
            columns={taskTableColumns()}
            data={tasks || []}
            className="bg-slate-100"
            onRowSelection={(_selectedTasks) => {
              setSelectedTasks(_selectedTasks);
            }}
            tableRef={tableRef}
            getSubRow={(row) => (
              <DataTable
                columns={stripTableColumns()}
                className="bg-slate-200"
                data={getStrips(row.id) || []}
                onRowSelection={(strips) => {
                  setSelectedStrips((prev) => {
                    const updatedStrips = {
                      ...prev,
                      [row.id]: strips,
                    };
                    if (strips.length === 0) {
                      delete updatedStrips[row.id];
                    }
                    return updatedStrips;
                  });
                }}
                getSubRow={(stripRow) => (
                  <div>
                    <div className="flex flex-col gap-4">
                      <DataTable
                        columns={opportunityTableColumns()}
                        data={getOpportunities(stripRow.id) || []}
                        className="bg-slate-300"
                        onRowSelection={(opps) => {
                          setSelectedOpportunity((prev) => {
                            const updatedOpps = {
                              ...prev,
                              [stripRow.id]: opps,
                            };
                            if (opps.length === 0) {
                              delete updatedOpps[stripRow.id];
                            }
                            return updatedOpps;
                          });
                        }}
                      />
                    </div>
                    <div className="flex flex-col gap-4">
                      <DataTable
                        columns={captureTableColumns()}
                        data={getCatures(stripRow.id) || []}
                        className="bg-slate-300"
                        // onRowSelection={(opps) => {
                        //   setSelectedOpportunity((prev) => {
                        //     const updatedOpps = {
                        //       ...prev,
                        //       [stripRow.id]: opps,
                        //     };
                        //     if (opps.length === 0) {
                        //       delete updatedOpps[stripRow.id];
                        //     }
                        //     return updatedOpps;
                        //   });
                        // }}
                      />
                    </div>
                  </div>
                )}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default TasksPage;
