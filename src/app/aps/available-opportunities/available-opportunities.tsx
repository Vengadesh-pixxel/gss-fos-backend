"use client";
import { useCallback, useMemo, useState } from "react";

import {
  Checkbox,
  DataTableColumnDef,
  EmptyState,
  Select,
} from "@raystack/apsara";
import { Header } from "@/components/ui/header";
import useURLQuery from "@/hooks/useURLQuery";
import { formatIsoDate } from "@/lib/time-utils";
import {
  AvailableOpportunitiesDataWithGroups,
  useAvailableOpportunities,
} from "@/hooks/useAvailableOpportunities";
import { DataTable } from "@/components/ui/data-table";
import { TableIcon } from "lucide-react";

const AvailableOpportunitiesHeader = ({ disabled }: { disabled: boolean }) => {
  const [searchParams, setSearchParams] = useURLQuery();
  const sats = searchParams.get("sats") || "FF01";

  const options = [
    { label: "FF01", value: "FF01" },
    { label: "FF02", value: "FF02" },
    { label: "FF03", value: "FF03" },
    { label: "FFLY01", value: "FFLY01" },
    { label: "FFLY02", value: "FFLY02" },
    { label: "FFLY03", value: "FFLY03" },
  ];

  return (
    <Header
      title="Available Opportunities"
      headerEl={
        <Select
          value={sats}
          onValueChange={(value) => {
            setSearchParams([{ label: "sats", value }], { replace: true });
          }}
        >
          <Select.Trigger size="small">
            <Select.Value placeholder="Satellite" />
          </Select.Trigger>

          <Select.Content>
            <Select.Group>
              {options.map((option) => (
                <Select.Item key={option.value} value={option.value}>
                  {option.label}
                </Select.Item>
              ))}
            </Select.Group>
          </Select.Content>
        </Select>
      }
    >
      <DataTable.Search
        placeholder="Search opportunities"
        size="small"
        showClearButton={true}
        disabled={disabled}
      />
    </Header>
  );
};

export const AvailableOpportunities = () => {
  const { availableOpportunities, isAvailableOpportunitiesLoading } =
    useAvailableOpportunities();

  const [selectedItems, setSelectedItems] = useState<Set<number>>(new Set());

  const columns: DataTableColumnDef<
    AvailableOpportunitiesDataWithGroups,
    AvailableOpportunitiesDataWithGroups[]
  >[] = useMemo(
    () => [
      {
        header: "",
        id: "select",
        accessorKey: "",
        cell: ({ row }) => {
          const isChecked = selectedItems.has(row.index);

          return (
            <Checkbox
              checked={isChecked}
              onCheckedChange={(checked) => {
                setSelectedItems((prev) => {
                  checked ? prev.add(row.index) : prev.delete(row.index);
                  return new Set(prev);
                });
              }}
            />
          );
        },
        size: 60,
      },
      {
        accessorKey: "sat",
        header: "Sat ID",
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: true,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: false,
        showGroupCount: false,
      },
      {
        accessorKey: "start_time",
        header: "Start time",
        cell: ({ getValue }) => formatIsoDate(getValue() as unknown as string),
        filterType: "date",
        enableHiding: false,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: true,
        size: 200,
      },
      {
        accessorKey: "end_time",
        header: "End time",
        cell: ({ getValue }) => formatIsoDate(getValue() as unknown as string),
        filterType: "date",
        enableHiding: false,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: true,
        size: 200,
      },
      {
        accessorKey: "task_name",
        header: "Task Name",
        cell: ({ getValue }) => getValue() || "N/A",
        filterType: "string",
        enableHiding: false,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: false,
        showGroupCount: false,
        size: 300,
      },
      {
        accessorKey: "sun_azimuth",
        header: "Off Nadir",
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: true,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: true,
      },
      {
        accessorKey: "cloud_cover",
        header: "CC_Meteo",
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: false,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: false,
      },
      {
        accessorKey: "task_global_priority",
        header: "Global priority",
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: true,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: true,
      },
      {
        accessorKey: "task_cs_priority",
        header: "CS Priority",
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: true,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: true,
      },
      {
        accessorKey: "task_coordinator_priority",
        header: "Coordinator Priority",
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: true,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: true,
      },
      {
        accessorKey: "strip_tilestrips",
        header: "Tile strips",
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: true,
        enableGrouping: false,
        enableColumnFilter: true,
        enableSorting: true,
        showGroupCount: true,
      },
      ...([
        "slew",
        "sun_in_view",
        "earth_in_view",
        "moon_in_view",
        "sat_elevation",
        "sat_azimuth",
        "sun_elevation",
        "strip_id",
        "generation_run_id",
        "created_at",
        "bias",
        "task_id",
        "task_bandset",
        "task_bandset_name",
        "task_type",
        "task_aoi",
        "task_capture_start",
        "task_capture_end",
        "task_delivery_type",
        "task_bias",
        "task_max_cloud_cover",
        "task_max_slew",
        "task_emergency_flag",
        "task_is_tesellated",
        "task_is_cancelled",
        "task_is_cancelled_history",
        "task_is_eligible_for_planning",
        "task_is_eligible_for_planning_history",
        "task_aoi_type",
        "task_type_of_target",
        "task_with_marker",
        "task_no_of_vertices",
        "task_area_sq_km",
        "task_tasking_type",
        "task_category",
        "task_centroid_altitude",
        "task_created_at",
        "task_modified_at",
        "task_provider_type",
        "task_provider_id",
        "task_use_updated_tessellation_logic",
        "strip_aoi",
        "strip_bandset",
        "strip_bandset_name",
        "strip_name",
        "strip_bias",
        "strip_line_of_sight_start_lat",
        "strip_line_of_sight_start_long",
        "strip_fulfilled_by_capture_id",
        "strip_eligible_for_planning",
        "strip_fulfillment_status",
        "strip_fulfillment_time",
        "strip_created_at",
        "strip_modified_at",
        "strip_generation_run_id",
        "strip_eligible_for_planning_history",
        "strip_is_valid_for_task",
        "strip_reference_swath",
        "strip_reference_tile_strip_length",
      ].map((key) => ({
        accessorKey: key,
        header: key.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
        cell: ({ getValue }) => getValue(),
        filterType: "string",
        enableHiding: true,
        enableGrouping: false,
        enableColumnFilter: false,
        enableSorting: false,
        showGroupCount: false,
        defaultHiding: true,
      })) as DataTableColumnDef<
        AvailableOpportunitiesDataWithGroups,
        AvailableOpportunitiesDataWithGroups[]
      >[]),
    ],
    [selectedItems],
  );

  const rowClass = useCallback((row: AvailableOpportunitiesDataWithGroups) => {
    return Number(row.group) % 2 === 0
      ? "bg-[var(--rs-color-background-neutral-primary)] hover:bg-[var(--rs-color-border-base-secondary)]"
      : "bg-[var(--rs-color-background-base-primary)] hover:bg-[var(--rs-color-border-base-secondary)]";
  }, []);

  return (
    <div
      className="flex-1 flex flex-col h-full max-h-lvh overflow-hidden data-table-container"
      style={{ backgroundColor: "var(--rs-color-background-base-primary)" }}
    >
      <DataTable
        mode="client"
        columns={columns}
        data={availableOpportunities}
        isLoading={isAvailableOpportunitiesLoading}
        defaultSort={{ name: "start_time", order: "asc" }}
        loadingRowCount={15}
      >
        <AvailableOpportunitiesHeader
          disabled={isAvailableOpportunitiesLoading}
        />

        <DataTable.Toolbar />

        <DataTable.CustomContent<AvailableOpportunitiesDataWithGroups>
          classNames={{ row: rowClass }}
          emptyState={
            <EmptyState
              heading="No Opportunities Available"
              icon={<TableIcon />}
            />
          }
        />
      </DataTable>
    </div>
  );
};
