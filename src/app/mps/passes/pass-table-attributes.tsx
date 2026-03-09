"use client";

import PassStatus from "@/components/pass-status";
import PassTimeLeft from "@/components/pass-time-left";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { getPassTimeStatus } from "@/lib/pass-utils";
import { formatIsoDate, formatTimeLeft } from "@/lib/time-utils";
import { cn, downloadFile, formatToFourDecimals } from "@/lib/utils";
import { TPass } from "@/types/TPass";
import { ColumnDef } from "@tanstack/react-table";
import { ArrowUpDown, DownloadIcon, ExternalLinkIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "@/components/ui/link";
import { ENDPOINT } from "@/lib/endpoints";

export const passTableColumns = (refreshTableData: () => void) =>
  [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
    },
    {
      accessorKey: "sat",
      header: "S/c",
    },
    {
      accessorKey: "pass_no",
      header: "Pass No.",
      cell: ({ row }) => (
        <p
          className={cn(
            Number(row.original.pass_no) > 10000 && "font-semibold"
          )}
        >
          {row.original.pass_no}
        </p>
      ),
    },
    {
      accessorKey: "aos",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            AOS
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const { aos, aos_new } = row.original;
        if (!aos_new) return formatIsoDate(aos);
        return (
          <>
            <div className="flex flex-col gap-1">
              <Badge variant={"secondary"} className="px-1.5 w-fit">
                Booked:
              </Badge>
              {formatIsoDate(aos)}
            </div>
            <div className="mt-3 flex flex-col gap-1">
              <Badge variant={"secondary"} className="px-1.5 w-fit">
                Refined:
              </Badge>
              {formatIsoDate(aos_new)}
            </div>
          </>
        );
      },
    },
    {
      accessorKey: "los",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            LOS
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => {
        const { los, los_new } = row.original;
        if (!los_new) return formatIsoDate(los);
        return (
          <>
            <div className="flex flex-col gap-1">
              <Badge variant={"secondary"} className="px-1.5 w-fit">
                Booked:
              </Badge>
              {formatIsoDate(los)}
            </div>
            <div className="mt-3 flex flex-col gap-1">
              <Badge variant={"secondary"} className="px-1.5 w-fit">
                Refined:
              </Badge>
              {formatIsoDate(los_new)}
            </div>
          </>
        );
      },
    },
    {
      header: "Duration",
      cell: ({ row }) =>
        formatTimeLeft(Number(row.original.duration.split(".")?.[0])) || "-",
    },
    {
      accessorKey: "gs_id",
      header: "GS Id",
    },
    {
      accessorKey: "provider",
      header: "GS Provider",
    },
    {
      accessorKey: "tca",
      header: "TCA",
      cell: ({ row }) => formatIsoDate(row.original.tca),
    },
    {
      accessorKey: "max_elevation",
      header: "Max Ele.",
      cell: ({ row }) =>
        formatToFourDecimals(row.original?.max_elevation || ""),
    },
    {
      accessorKey: "antenna",
      header: "Antenna",
    },
    {
      accessorKey: "jira_id",
      header: "Jira Id",
      cell: ({ row }) =>
        row.original.jira_id ? (
          <Link href={row.original.jira_link} target="_blank">
            {row.original.jira_id}
          </Link>
        ) : (
          "-"
        ),
    },
    {
      header: "Time Left",
      cell: ({ row }) => (
        <PassTimeLeft aos={row.original.aos} los={row.original.los} />
      ),
      meta: {
        highlightRow: (data: TPass) =>
          getPassTimeStatus(data.aos, data.los) === "ongoing",
      },
    },
    {
      accessorKey: "status",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Status
            <ArrowUpDown className="ml-2 h-4 w-4" />
          </Button>
        );
      },
      cell: ({ row }) => <PassStatus status={row.original.status} />,
    },
    {
      accessorKey: "type",
      header: "Type",
    },
    {
      header: "Profile",
      cell: ({ row }) =>
        row.original?.provider_output?.mission_profile_type || "",
    },
    {
      accessorKey: "provider_id",
      header: "Provider ID",
    },
    {
      id: "report",
      header: () => <div className="w-[80px]">Report</div>,
      cell: ({ row }) => {
        const { pass_id, sat, pass_no, report } = row.original;
        if (!report) return "-";

        const { TEXT, JSON, FFT, TRAJECTORY } = report || {};

        const downloadPostPassReport = async (fileType?: string) => {
          if (!pass_id) return;

          downloadFile(
            ENDPOINT.downloadPostPassReport(pass_id, fileType),
            `${sat}-${pass_no}-${fileType}`
          );
        };

        const downloads = [
          { type: "TEXT", value: TEXT },
          { type: "JSON", value: JSON },
          { type: "FFT", value: FFT },
          { type: "TRAJECTORY", value: TRAJECTORY },
        ].filter((item) => item.value);

        return (
          <div className="flex gap-2 items-center">
            {downloads.map((item) => (
              <Button
                key = {item.type}
                variant={"outline"}
                size={"sm"}
                onClick={() => downloadPostPassReport(item.type)}
              >
                <DownloadIcon className="mr-2" />
                {item.type}
              </Button>
            ))}
          </div>
        );
      },
    },
  ] satisfies ColumnDef<TPass>[];
