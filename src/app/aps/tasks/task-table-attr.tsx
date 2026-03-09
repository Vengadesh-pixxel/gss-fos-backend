"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { TTask } from "@/types/TTask";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { toast } from "react-toastify";
import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";


const TaskNameCell = ({ row }: { row: any }) => {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(row.original.task_name ?? "");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!editing) return;
    setEditing(false);
    setLoading(true);

    await toast.promise(
      aps_api.post(ENDPOINT.update_task_name, {
        task_id: row.original.id,
        task_name: value,
      }),
      {
        pending: "Updating name...",
        success: "Task name updated!",
        error: "Failed to update task name.",
      }
    );

    setLoading(false);
  };

  return editing ? (
    <input
      type="text"
      value={value}
      autoFocus
      onChange={(e) => setValue(e.target.value)}
      onBlur={handleSave}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleSave();
        if (e.key === "Escape") setEditing(false);
      }}
      className="border px-2 py-1 w-full"
    />
  ) : (
    <span
      onClick={() => setEditing(true)}
      className="cursor-pointer text-blue-600 hover:underline"
    >
      {value || "-"}
    </span>
  );
};


export const taskTableColumns = () =>

  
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
      id: "task_name",
      header: "Name",
      accessorKey: "task_name",
      cell: TaskNameCell,
    },

    {
      id: "id",
      header: "Task ID",
      accessorKey: "id",
    },
    {
      id: "orderdesk_id",
      header: "Orderdesk ID",
      accessorKey: "orderdesk_id",
    },
    {
      id: "capture_start",
      header: "Capture Start",
      accessorKey: "capture_start",
    },
    {
      id: "capture_end",
      header: "Capture End",
      accessorKey: "capture_end",
    },
    {
      id: "delivery_type",
      header: "Delivery Type",
      accessorKey: "delivery_type",
      cell: ({ row }) => (
        <Badge variant={getVariantByDeliveryType(row.original.delivery_type)}>
          {row.original.delivery_type}
        </Badge>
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
      id: "global_priority",
      header: "Global Priority",
      accessorKey: "global_priority",
    },
    {
      id: "emergency_flag",
      header: "Emergency Flag",
      accessorKey: "emergency_flag",
    },
    {
      id: "is_tesellated",
      header: "Is Tesellated",
      accessorKey: "is_tesellated",
    },
  ] satisfies ColumnDef<TTask>[];

const getVariantByDeliveryType = (deliveryType: string) => {
  switch (deliveryType) {
    case "STANDARD":
      return "outline";
    case "EXPEDITED":
      return "pending";
    case "SUPER_EXPEDITED":
      return "gold";
  }
};
