"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { TOpportunity } from "@/types/TOpportunity";
import { formatToOneDecimals } from "@/lib/utils";

export const opportunityTableColumns = () =>
  [
    {
      id: "select",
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
      id: "sat",
      header: "Satellite",
      accessorKey: "sat",
    },
    {
      id: "start_time",
      header: "Start Time",
      accessorKey: "start_time",
    },
    {
      id: "end_time",
      header: "End Time",
      accessorKey: "end_time",
    },
    {
      id: "slew",
      header: "Slew",
      accessorKey: "slew",
    },
    {
      id: "earth_in_view",
      header: "Earth in View",
      accessorKey: "Earth_in_view",
      cell: ({ row }) => (
        <Badge variant={row.original.Earth_in_view ? "success" : "destructive"}>
          {row.original.Earth_in_view ? "TRUE" : "FALSE"}
        </Badge>
      ),
    },
    {
      id: "moon_in_view",
      header: "Moon in View",
      accessorKey: "Moon_in_view",
      cell: ({ row }) => (
        <Badge variant={row.original.Moon_in_view ? "success" : "destructive"}>
          {row.original.Moon_in_view ? "TRUE" : "FALSE"}
        </Badge>
      ),
    },
    {
      id: "sun_in_view",
      header: "Sun in View",
      accessorKey: "Sun_in_view",
      cell: ({ row }) => (
        <Badge variant={row.original.Sun_in_view ? "success" : "destructive"}>
          {row.original.Sun_in_view ? "TRUE" : "FALSE"}
        </Badge>
      ),
    },
    {
      id: "strip_id",
      header: "Strip ID",
      accessorKey: "strip_id",
    },
    {
      id: "tile_strips",
      header: "Tile Strips",
      accessorKey: "tile_strips",
    },
    {
      id: "latitude",
      header: "Latitude",
      accessorKey: "latitude",
      cell: ({ row }) =>
        formatToOneDecimals(row.original?.latitude || ""),
    },
    {
      id: "longitude",
      header: "Longitude",
      cell: ({ row }) =>
        formatToOneDecimals(row.original?.longitude || ""),
    },
    {
      id: "off_nadir_angle",
      header: "Off Nadir Angle",
      cell: ({ row }) =>
        formatToOneDecimals(row.original?.off_nadir_angle || ""),
    },
  ] satisfies ColumnDef<TOpportunity>[];