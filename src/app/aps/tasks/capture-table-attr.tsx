import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { TCaptureResponse } from "@/types/TCaptures";
import { formatToOneDecimals } from "@/lib/utils";

export const captureTableColumns = () =>
  [
    {
      id: "image_id",
      header: "Image ID",
      accessorKey: "capture.image_id",
    },
    {
      id: "image_type",
      header: "Image Type",
      accessorKey: "capture.image_type",
    },
    {
      id: "start_time",
      header: "Start Time",
      accessorKey: "capture.start_time",
    },
    {
      id: "exposure",
      header: "Exposure",
      accessorKey: "capture.exposure",
    },
    {
      id: "roll_angle",
      header: "Roll Angle",
      accessorKey: "capture.roll_angle",
      cell: ({ row }) => formatToOneDecimals(row.original.capture?.roll_angle || ""),
    },
    {
      id: "sat",
      header: "Satellite",
      accessorKey: "capture.sat",
    },
    {
      id: "trigger_interval",
      header: "Trigger Interval",
      accessorKey: "capture.trigger_interval",
    },
    {
      id: "no_of_tilestrips",
      header: "Tile Strips",
      accessorKey: "capture.no_of_tilestrips",
    },
    {
      id: "nccm1_enabled",
      header: "NCCM1",
      accessorKey: "capture.nccm1_enabled",
      cell: ({ row }) => (
        <Badge variant={row.original.capture.nccm1_enabled ? "success" : "destructive"}>
          {row.original.capture.nccm1_enabled ? "TRUE" : "FALSE"}
        </Badge>
      ),
    },
    {
      id: "nccm2_enabled",
      header: "NCCM2",
      accessorKey: "capture.nccm2_enabled",
      cell: ({ row }) => (
        <Badge variant={row.original.capture.nccm2_enabled ? "success" : "destructive"}>
          {row.original.capture.nccm2_enabled ? "TRUE" : "FALSE"}
        </Badge>
      ),
    },
    {
      id: "nccm3_enabled",
      header: "NCCM3",
      accessorKey: "capture.nccm3_enabled",
      cell: ({ row }) => (
        <Badge variant={row.original.capture.nccm3_enabled ? "success" : "destructive"}>
          {row.original.capture.nccm3_enabled ? "TRUE" : "FALSE"}
        </Badge>
      ),
    },
    {
      id: "nccm4_enabled",
      header: "NCCM4",
      accessorKey: "capture.nccm4_enabled",
      cell: ({ row }) => (
        <Badge variant={row.original.capture.nccm4_enabled ? "success" : "destructive"}>
          {row.original.capture.nccm4_enabled ? "TRUE" : "FALSE"}
        </Badge>
      ),
    },
  ] satisfies ColumnDef<TCaptureResponse>[];