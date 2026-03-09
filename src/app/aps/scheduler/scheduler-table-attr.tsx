"use client";

import { ColumnDef } from "@tanstack/react-table";
import { TScheduleRun } from "@/types/TScheduleRun";
import { Button } from "@/components/ui/button";
import { ArrowUpFromLineIcon, DownloadIcon } from "lucide-react";
import { downloadFile } from "@/lib/utils";
import { ENDPOINT } from "@/lib/endpoints";
import { APS_API_BASE_URL } from "@/lib/api";
import { formatIsoDate } from "@/lib/time-utils";
import { Badge } from "@/components/ui/badge";

export const schedulerTableColumns = (onCreateFinePlan: (id: string) => void) =>
  [
    {
      id: "create-fine-plan",
      header: "Action",
      cell: ({ row }) => {
        return (
          <Button
            variant={"outline"}
            onClick={() => onCreateFinePlan(row.original.id)}
          >
            <ArrowUpFromLineIcon className="w-4 h-4" /> Create Fine Plan
          </Button>
        );
      },
    },
    {
      id: "id",
      header: "Scheduler Run No.",
      accessorKey: "id",
    },
    {
      id: "created_at",
      header: "Created At",
      accessorKey: "created_at",
      cell: ({ row }) => formatIsoDate(row.original.run_start_time),
    },
    {
      id: "horizon_start_time",
      header: "Horizon Start Time (UTC)",
      accessorKey: "horizon_start_time",
      cell: ({ row }) => formatIsoDate(row.original.horizon_start_time),
    },
    {
      id: "horizon_end_time",
      header: "Horizon End Time (UTC)",
      accessorKey: "horizon_end_time",
      cell: ({ row }) => formatIsoDate(row.original.horizon_end_time),
    },
    {
      id: "download_opp",
      header: "Download Opportunity",
      accessorKey: "opp_object_key",
      cell: ({ row }) => (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button
            disabled={!row.original.opp_object_key}
            onClick={() =>
              downloadFile(
                APS_API_BASE_URL +
                  ENDPOINT.downloadOppFile(row.original.opp_object_key),
                `${row.original.id}_opp.csv`
              )
            }
          >
            <DownloadIcon />
          </Button>
        </div>
      ),
    },
    {
      id: "download_gs_passes",
      header: "Download GS Passes",
      accessorKey: "passes_object_key",
      cell: ({ row }) => (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button
            disabled={!row.original.passes_object_key}
            onClick={() =>
              downloadFile(
                APS_API_BASE_URL +
                  ENDPOINT.downloadGSPassesFile(row.original.passes_object_key),
                `${row.original.id}_gs_pass.csv`
              )
            }
          >
            <DownloadIcon />
          </Button>
        </div>
      ),
    },
    {
      id: "download",
      header: "Download Output Zip",
      accessorKey: "output_object_key",
      cell: ({ row }) => (
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Button
            disabled={!row.original.output_object_key}
            onClick={() =>
              downloadFile(
                APS_API_BASE_URL +
                  ENDPOINT.downloadSchedulerFile(
                    row.original.output_object_key
                  ),
                `${row.original.id}_scheduler_run.zip`
              )
            }
          >
            <DownloadIcon />
          </Button>
        </div>
      ),
    },
    {
      id: "download_output_opp",
      header: "Download Output Opp",
      accessorKey: "opp_output_object_key",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          {row.original.opp_output_object_key &&
            Object.entries(row.original.opp_output_object_key).map(
              ([sat, object_key]) => (
                <Button
                  key={sat}
                  onClick={() =>
                    downloadFile(
                      APS_API_BASE_URL +
                        ENDPOINT.downloadSchedulerOppOutputFile(object_key),
                      `scheduler_${sat.trim()}.csv`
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
    {
      id: "download_output_downlink_pass",
      header: "Download Downlink Passes",
      accessorKey: "downlink_output_object_key",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          {row.original.downlink_output_object_key &&
            Object.entries(row.original.downlink_output_object_key).map(
              ([sat, object_key]) => (
                <Button
                  key={sat}
                  onClick={() =>
                    downloadFile(
                      APS_API_BASE_URL +
                        ENDPOINT.downloadSchedulerDownlinkPassFile(object_key),
                      `downlink_pass_${sat.trim()}.csv`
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
    {
      id: "download_output_readout_file",
      header: "Download Readout File",
      accessorKey: "readout_file_object_key",
      cell: ({ row }) => (
        <div className="flex items-center gap-3">
          {row.original.readout_file_object_key &&
            Object.entries(row.original.readout_file_object_key).map(
              ([sat, object_key]) => (
                <Button
                  key={sat}
                  onClick={() =>
                    downloadFile(
                      APS_API_BASE_URL +
                        ENDPOINT.downloadSchedulerReadoutFile(object_key),
                      `readout_${sat.trim()}.csv`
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
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => (
        <Badge variant={getVariantByStatus(row.original.status)}>
          {row.original.status}
        </Badge>
      ),
    },
  ] satisfies ColumnDef<TScheduleRun>[];

const getVariantByStatus = (status: string) => {
  switch (status) {
    case "PENDING":
      return "pending";
    case "CREATED":
      return "success";
  }
};
