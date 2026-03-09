"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { formatIsoDate } from "@/lib/time-utils";
import { ColumnDef } from "@tanstack/react-table";
import { TLeafSpacePassageCandidate } from "@/types/TLeafspaceCandidate";

export const lsTableColumns = (): ColumnDef<TLeafSpacePassageCandidate>[] => [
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
    accessorKey: "satellite_name",
    header: "S/c",
  },
  {
    accessorKey: "groundstation_name",
    header: "GS",
  },
  {
    accessorKey: "aos",
    header: "AOS",
    cell: ({ row }) => formatIsoDate(row.original.aos),
  },
  {
    accessorKey: "los",
    header: "LOS",
    cell: ({ row }) => formatIsoDate(row.original.los),
  },
  {
    accessorKey: "tca",
    header: "TCA",
    cell: ({ row }) => formatIsoDate(row.original.tca),
  },
  {
    accessorKey: "max_elevation",
    header: "Max Ele.",
    cell: ({ row }) => row.original?.max_elevation,
  },
  {
    accessorKey: "passage_candidate_id",
    header: "Candidate ID",
  },
];
