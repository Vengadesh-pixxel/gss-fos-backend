"use client";

import EventsTimeLeft from "@/components/events-time-left";
import { Badge } from "@/components/ui/badge";
import { formatIsoDate } from "@/lib/time-utils";
import { formatToOneDecimals } from "@/lib/utils";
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
        </>
      );
    },
  },
  {
    header: "Time Left",
    cell: ({ row }) => <EventsTimeLeft timestamp={row.original.timestamp} />,
  },
  {
    accessorKey: "event_sub_type",
    header: "Event Type",
  },
  {
    header: "Max Ele",
    cell: ({ row }) => {
      console.log(row);
      const max_elevation = row.original.pass?.max_elevation;
      return max_elevation != null ? formatToOneDecimals(max_elevation) : "-";
    },
  },
  {
    header: "Antenna",
    cell: ({ row }) => row.original.pass?.antenna || "-",
  },
  {
    header: "GS Id",
    cell: ({ row }) => row.original.pass?.gs_id || "-",
  },
];
