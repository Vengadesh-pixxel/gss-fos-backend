"use client";

import CopyButton from "@/components/copy-button";
import DownloadFileSheet from "@/components/download-file-sheet";
import RunStatus from "@/components/RunStatus";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TRun, TRunStatus } from "@/types/TRun";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpFromLineIcon } from "lucide-react";
import { toast } from "react-toastify";

export const runTableColumns= (withConfirmation: Function) : ColumnDef<TRun>[] => [
  {
    id: "release-version",
    header: "Action",
    cell: ({ row }) => {
      const status = row.getValue("status") as TRunStatus;
      const runId = row.original.runId
      return (
        <Button
          variant={"outline"}
          disabled={status !== "SUCCESS"}
          onClick={() => {
            withConfirmation({
              title: "Are you sure want to release a new version?",
              action: () => {
                const promise = api.post(ENDPOINT.markRunOperation(runId));
                toast.promise(promise, {
                  pending: "Please wait...",
                  success: `Successfully marked operation for run id: ${runId}`,
                  error: 'Something went wrong!'
                })
              },
            });
          }}
        >
          <ArrowUpFromLineIcon className="w-4 h-4" /> Release Version
        </Button>
      );
    },
  },
  {
    accessorKey: "runId",
    header: "Run Id",
    cell: ({ row }) => {
      const runId = String(row.getValue("runId"));
      return (
        <div className="flex justify-between items-center">
          {runId} <CopyButton text={runId} />
        </div>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.getValue("status") as TRunStatus;
      return <RunStatus status={status} />;
    },
  },
  {
    accessorKey: "sat",
    header: "S/c",
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "created_at",
    header: "Created At",
  },
  {
    id: "downloads",
    accessorKey: "files",
    header: "Downloads",
    cell: ({ row }) => {
      const files = row.getValue("downloads") as TRun["files"];
      return (
        <DownloadFileSheet
          downloads={[
            { label: "EPH", files: files.eph },
            { label: "Events", files: files.events },
            { label: "Tle", files: files.tle },
            { label: "Report", files: files.report },
          ]}
        />
      );
    },
  },
];
