"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { TStrip } from "@/types/TStrip";
import { Badge } from "@/components/ui/badge";

export const stripTableColumns = () =>
  [
    {
      id: "select",
      // header: ({ table }) => (
      //   <Checkbox
      //     checked={
      //       table.getIsAllPageRowsSelected() ||
      //       (table.getIsSomePageRowsSelected() && "indeterminate")
      //     }
      //     onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
      //     aria-label="Select all"
      //   />
      // ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
          onClick={(e) => e.stopPropagation()}
        />
      ),
    },
    {
      id: "id",
      header: "Strip ID",
      accessorKey: "id"
    },
    // {
    //   id: "altitude",
    //   header: "Altitude",
    //   accessorKey: "altitude",
    // },
    {
      id: "start_lat",
      header: "Lat",
      accessorKey: "start_lat",
    },
    {
      id: "start_long",
      header: "Long",
      accessorKey: "start_long",
    },
    {
      id: "status",
      header: "Status",
      accessorKey: "status",
      cell: ({ row }) => <Badge variant={"blue"}>{row.original.status}</Badge>,
    },
    // {
    //   id: "task_id",
    //   header: "Task Id",
    //   accessorKey: "task_id",
    // },
    {
      id: "tile_count",
      header: "Tile Count",
      accessorKey: "tile_count",
    },
  ] satisfies ColumnDef<TStrip>[];
