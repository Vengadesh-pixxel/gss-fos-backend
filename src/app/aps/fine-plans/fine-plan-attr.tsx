"use client";

import { ColumnDef } from "@tanstack/react-table";
import { TScheduleRun } from "@/types/TScheduleRun";
import { Button } from "@/components/ui/button";
import { DownloadIcon } from "lucide-react";
import { downloadFile } from "@/lib/utils";
import { ENDPOINT } from "@/lib/endpoints";
import { APS_API_BASE_URL } from "@/lib/api";
import { TFinePlan } from "@/types/TFinePlan";

export const finePlanTableColumns = () =>
  [
    {
      id: "version",
      header: "Version",
      accessorKey: "version",
    },
    {
      id: "scheduler-id",
      header: "Scheduler Run No.",
      accessorKey: "scheduler_run_id",
    },
    {
      id: "download",
      header: "Download",
      accessorKey: "object_keys",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          {row.original.object_keys &&
            Object.entries(row.original.object_keys).map(
              ([sat, object_key]) => (
                <Button
                  key={sat}
                  onClick={() =>
                    downloadFile(
                      APS_API_BASE_URL +
                        ENDPOINT.downloadFinePlanFile(object_key),
                      `${object_key}_fine_plan_${sat}.csv`
                    )
                  }
                >
                  {sat} <DownloadIcon />
                </Button>
              )
            )}
        </div>
      ),
    },
  ] satisfies ColumnDef<TFinePlan>[];
