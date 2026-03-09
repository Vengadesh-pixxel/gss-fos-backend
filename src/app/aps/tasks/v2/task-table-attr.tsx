import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { TTask2 } from "@/types/TTaskV2";
import EditInputCell from "@/components/edit-input-cell";
import { TASK_COL, TaskService } from "@/services/task-service";
import EditSelectCell from "@/components/edit-select-cell";
import { CS_PRIORITY_OPTIONS } from "../../captures/v2/constants";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";


export const taskTableColumnsV2 = (): ColumnDef<TTask2>[] => [
  {
    id: "name",
    header: "Name",
    accessorKey: "name",
    cell: ({ row }) => (
      <EditInputCell
        value={row.original.name}
        className="min-w-[120px]"
        onEnter={(value) =>
          TaskService.editTask({
            id: row.original.id,
            col: TASK_COL.NAME,
            updatedValues: { name: value },
          })
        }
      />
    ),
  },
  {
    id: "provider_type",
    header: "Provider Type",
    accessorKey: "provider_type",
  },
  {
    id: "sat",
    header: "S/c",
    accessorKey: "sat",
  },
  {
    id: "bandset_name",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Bandset
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "bandset_name",
  },
  {
    id: "capture_start",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Capture Start
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "capture_start",
  },
  {
    id: "capture_end",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Capture End
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "capture_end",
  },
  {
    id: "cs_priority",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          CS Priority
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "cs_priority",
    cell: ({ row }) => (
      <EditSelectCell
        selectedOption={CS_PRIORITY_OPTIONS.find(
          (opt) => opt.value === String(row.original.cs_priority)
        )}
        options={CS_PRIORITY_OPTIONS}
        onSelect={(option) =>
          TaskService.editTask({
            id: row.original.id,
            col: TASK_COL.CS_PRIORITY,
            updatedValues: { cs_priority: Number(option?.value) },
          })
        }
      />
    ),
  },
  {
    id: "coordinator_priority",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Coordinator Priority
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "coordinator_priority",
    cell: ({ row }) => (
      <EditInputCell
        value={row.original.coordinator_priority}
        type="number"
        className="w-[50px]"
        onEnter={(value) =>
          TaskService.editTask({
            id: row.original.id,
            col: TASK_COL.COORDINATOR_PRIORITY,
            updatedValues: { coordinator_priority: Number(value) },
          })
        }
      />
    ),
  },
  {
    id: "orderdesk_order_item_name",
    header: "Order Item Name",
    accessorKey: "orderdesk_order_item_name",
  },
  {
    id: "orderdesk_org_name",
    header: "Org Name",
    accessorKey: "orderdesk_org_name",
  },
  {
    id: "orderdesk_org_title",
    header: "Org Title",
    accessorKey: "orderdesk_org_title",
  },
  {
    id: "orderdesk_order_item_area",
    header: "Order Item Area",
    accessorKey: "orderdesk_order_item_area",
  },
  {
    id: "orderdesk_tokens_used",
    header: "Tokens Used",
    accessorKey: "orderdesk_tokens_used",
  },
  {
    id: "orderdesk_order_item_usecase",
    header: "Use Case",
    accessorKey: "orderdesk_order_item_usecase",
  },
  {
    id: "orderdesk_order_item_capture_speed",
    header: "Capture Speed",
    accessorKey: "orderdesk_order_item_capture_speed",
  },
  {
    id: "orderdesk_order_item_recurrence",
    header: "Recurrence",
    accessorKey: "orderdesk_order_item_recurrence",
  },
  {
    id: "orderdesk_license_type",
    header: "License Type",
    accessorKey: "orderdesk_license_type",
  },
  {
    id: "orderdesk_adoption",
    header: "Adoption",
    accessorKey: "orderdesk_adoption",
  },
  {
    id: "type",
    header: "Type",
    accessorKey: "type",
  },
  {
    id: "delivery_type",
    header: "Delivery Type",
    accessorKey: "delivery_type",
    cell: ({ row }) => (
      <Badge variant={"blue"}>{row.original.delivery_type}</Badge>
    ),
  },
  {
    id: "global_priority",
    header: "Global Priority",
    accessorKey: "global_priority",
  },
  {
    id: "bias",
    header: "Bias",
    accessorKey: "bias",
    cell: ({ row }) => (
      <EditInputCell
        value={row.original.bias}
        type="number"
        className="w-[50px]"
        onEnter={(value) =>
          TaskService.editTask({
            id: row.original.id,
            col: TASK_COL.BIAS,
            updatedValues: { bias: Number(value) },
          })
        }
      />
    ),
  },
  {
    id: "max_cloud_cover",
    header: "Max Cloud Cover",
    accessorKey: "max_cloud_cover",
  },
  {
    id: "max_slew",
    header: "Max Slew",
    accessorKey: "max_slew",
  },
  {
    id: "emergency_flag",
    header: "Emergency",
    accessorKey: "emergency_flag",
    cell: ({ row }) => (row.original.emergency_flag ? "Yes" : "No"),
  },
  {
    id: "is_tesellated",
    header: "Tessellated",
    accessorKey: "is_tesellated",
    cell: ({ row }) => (row.original.is_tesellated ? "Yes" : "No"),
  },
  {
    id: "is_cancelled",
    header: "Cancelled",
    accessorKey: "is_cancelled",
    cell: ({ row }) => (row.original.is_cancelled ? "Yes" : "No"),
  },
  {
    id: "is_eligible_for_planning",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Eligible for Planning
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "is_eligible_for_planning",
    cell: ({ row }) => (row.original.is_eligible_for_planning ? "Yes" : "No"),
  },
  {
    id: "created_at",
    header: "Created At",
    accessorKey: "created_at",
  },
  {
    id: "modified_at",
    header: "Modified At",
    accessorKey: "modified_at",
  },
  {
    id: "provider_id",
    header: "Provider ID",
    accessorKey: "provider_id",
  },
  {
    id: "use_updated_tessellation_logic",
    header: "Use Updated Tessellation Logic",
    accessorKey: "use_updated_tessellation_logic",
  },
  {
    id: "orderdesk_org_id",
    header: "Org ID",
    accessorKey: "orderdesk_org_id",
  },
  {
    id: "orderdesk_status",
    header: "Status",
    accessorKey: "orderdesk_status",
  },
  {
    id: "orderdesk_delivery_status",
    header: "Delivery Status",
    accessorKey: "orderdesk_delivery_status",
  },
  {
    id: "orderdesk_order_item_org_id",
    header: "Order Item Org ID",
    accessorKey: "orderdesk_order_item_org_id",
  },
  {
    id: "orderdesk_task_id",
    header: "Task ID",
    accessorKey: "orderdesk_task_id",
  },
  {
    id: "orderdesk_order_item_id",
    header: "Order Item ID",
    accessorKey: "orderdesk_order_item_id",
  },
  {
    id: "orderdesk_gss_task_id",
    header: "GSS Task ID",
    accessorKey: "orderdesk_gss_task_id",
  },

  {
    id: "aoi_type",
    header: "AOI Type",
    accessorKey: "aoi_type",
  },
  {
    id: "type_of_target",
    header: "Target Type",
    accessorKey: "type_of_target",
  },
  {
    id: "with_marker",
    header: "With Marker",
    accessorKey: "with_marker",
  },
  {
    id: "no_of_vertices",
    header: "Vertices",
    accessorKey: "no_of_vertices",
  },
  {
    id: "tasking_type",
    header: "Tasking Type",
    accessorKey: "tasking_type",
  },
  {
    id: "category",
    header: "Category",
    accessorKey: "category",
  },
  {
    id: "area_sq_km",
    header: "Area (sq.km)",
    accessorKey: "area_sq_km",
  },

  {
    id: "centroid_altitude",
    header: "Altitude (m)",
    accessorKey: "centroid_altitude",
  },
];
