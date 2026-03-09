"use client";

import EventsTimeLeft from "@/components/events-time-left";
import PassStatus from "@/components/pass-status";
import { Badge } from "@/components/ui/badge";
import { formatIsoDate } from "@/lib/time-utils";
import { formatToFourDecimals } from "@/lib/utils";
import { TSplitEvent } from "@/types/TEvent";
import { ColumnDef } from "@tanstack/react-table";

export const eventsTableColumns: ColumnDef<TSplitEvent>[] = [
  {
    accessorKey: "pass_no",
    header: "Pass No.",
    cell: ({ row }) => row.original.pass?.pass_no || "-",
  },
  {
    accessorKey: "sat",
    header: "Sat",
    cell: ({ row }) => row.original.sat || "-",
  },
  {
    accessorKey: "timestamp",
    header: "Timestamp",
    cell: ({ row }) => {
      const { timestamp, timestamp_new } = row.original;
      if (!timestamp_new) return formatIsoDate(timestamp);
      return (
        <>
          <div>
            <Badge variant={"secondary"} className="px-1.5 mr-1">
              Booked:
            </Badge>
            {formatIsoDate(timestamp)}
          </div>
          <div className="mt-2">
            <Badge variant={"secondary"} className="px-1.5 mr-1">
              New Computed:
            </Badge>
            {formatIsoDate(timestamp_new)}
          </div>
        </>
      );
    },
  },
  {
    header: "Time Left",
    cell: ({ row }) => <EventsTimeLeft timestamp={row.original.timestamp} />,
  },
  {
    accessorKey: "event_type",
    header: "Events Type",
  },
  {
    accessorKey: "event_sub_type",
    header: "Events Sub Type",
  },
  {
    header: "Max Elevation",
    cell: ({ row }) =>
      formatToFourDecimals(row.original.pass?.max_elevation || ""),
  },
  {
    header: "Duration",
    cell: ({ row }) => formatToFourDecimals(row.original.pass?.duration || ""),
  },
  {
    header: "TCA",
    cell: ({ row }) => formatToFourDecimals(row.original.pass?.tca || ""),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <PassStatus status={row.original.pass?.status} />,
  },
];
