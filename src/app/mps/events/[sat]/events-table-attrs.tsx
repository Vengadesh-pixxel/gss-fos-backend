"use client";

import EventsTimeLeft from "@/components/events-time-left";
import PassStatus from "@/components/pass-status";
import { Badge } from "@/components/ui/badge";
import { formatIsoDate } from "@/lib/time-utils";
import { TSplitEvent } from "@/types/TEvent";
import { ColumnDef } from "@tanstack/react-table";

export const eventsTableColumns: ColumnDef<TSplitEvent>[] = [
  {
    accessorKey: "pass_no",
    header: "Pass No.",
    cell: ({ row }) => row.original.pass?.pass_no || "-",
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
    header: "Sub Type",
  },
  {
    header: "GS Id",
    cell: ({row}) =>  row.original.pass?.gs_id || "-"
  },
  {
    header: "Antenna",
    cell: ({row}) =>  row.original.pass?.antenna || "-"
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => <PassStatus status={row.original.pass?.status} />,
  },
];
