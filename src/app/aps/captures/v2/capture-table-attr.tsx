import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { TCaptureV2 } from "@/types/TCaptureV2";
import { formatIsoDate } from "@/lib/time-utils";
import { formatToFourDecimals } from "@/lib/utils";
import EditSelectCell from "@/components/edit-select-cell";
import {
  CMD_INTENTION_STATUS_OPTIONS,
  CMD_SENT_STATUS_OPTIONS,
  OPS_READOUT_FAILED_OPTIONS,
} from "./constants";
import { CaptureService } from "@/services/capture-service";
import BandsetTooltipCell from "@/components/tool_tip";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

export const captureTableColumnsV2 = (): ColumnDef<TCaptureV2>[] => [
  { id: "id", header: "ID", accessorKey: "id" },
  {
    id: "sat",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          S/c
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "sat",
  },
  { id: "image_id", header: "Image ID", accessorKey: "image_id" },
  {
    id: "strip_bandset_name",
    header: "Strip Bandset",
    accessorKey: "strip_bandset_name",
  },
  {
    id: "start_time",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Start Time
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "start_time",
    cell: ({ row }) => formatIsoDate(row.original.start_time),
  },
  { id: "task_name", header: "Task Name", accessorKey: "task_name" },
  {
    id: "ops_image_status",
    header: "OPS Image Status",
    accessorKey: "ops_image_status",
  },
  { id: "ops_reason", header: "Ops Reason", accessorKey: "ops_reason" },
  { id: "ops_remarks", header: "Ops Remarks", accessorKey: "ops_remarks" },
  {
    id: "ops_readout_failed",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          OPS Readout Failed
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "ops_readout_failed",
    cell: ({ row }) => (
      <EditSelectCell
        selectedOption={OPS_READOUT_FAILED_OPTIONS.find(
          (opt) => opt.value === String(row.original.ops_readout_failed)
        )}
        options={OPS_READOUT_FAILED_OPTIONS}
        onSelect={(option) =>
          CaptureService.editCapture({
            id: row.original.id,
            col: "ops_readout_failed",
            updatedValues: {
              ops_readout_failed: option?.value,
            },
          })
        }
      />
    ),
  },
  {
    id: "command_intention",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Command Intention
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "command_intention",
    cell: ({ row }) => (
      <EditSelectCell
        selectedOption={CMD_INTENTION_STATUS_OPTIONS.find(
          (opt) => opt.value === String(row.original.command_intention)
        )}
        options={CMD_INTENTION_STATUS_OPTIONS}
        onSelect={(option) =>
          CaptureService.editCapture({
            id: row.original.id,
            col: "command_intention",
            updatedValues: {
              command_intention: option?.value,
            },
          })
        }
      />
    ),
  },
  {
    id: "command_sent",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Command Sent
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "command_sent",
    cell: ({ row }) => (
      <EditSelectCell
        selectedOption={CMD_SENT_STATUS_OPTIONS.find(
          (opt) => opt.value === String(row.original.command_sent)
        )}
        options={CMD_SENT_STATUS_OPTIONS}
        onSelect={(option) =>
          CaptureService.editCapture({
            id: row.original.id,
            col: "command_sent",
            updatedValues: {
              command_sent: option?.value,
            },
          })
        }
      />
    ),
  },
  {
    id: "task_provider_type",
    header: "Provider Type",
    accessorKey: "task_provider_type",
  },
  {
    id: "task_provider_id",
    header: "Provider ID",
    accessorKey: "task_provider_id",
  },
  {
    id: "onboard_status",
    header: "Onboard Status",
    accessorKey: "onboard_status",
  },
  {
    id: "ipr_thumbnail_status",
    header: "Thumbnail Status",
    accessorKey: "ipr_thumbnail_status",
  },
  {
    id: "ipr_fulfillment_status",
    header: "Fulfillment Status",
    accessorKey: "ipr_fulfillment_status",
  },
  {
    id: "aoc_approval_status",
    header: "AOC Approval",
    accessorKey: "aoc_approval_status",
  },
  {
    id: "downlink_intention",
    header: "Downlink Intention",
    accessorKey: "downlink_intention",
  },
  {
    id: "deletion_intention",
    header: "Deletion Intention",
    accessorKey: "deletion_intention",
    cell: ({ row }) => (row.original.deletion_intention ? "Yes" : "No"),
  },
  {
    id: "ipr_on_target_status",
    header: "On Target Status",
    accessorKey: "ipr_on_target_status",
  },
  {
    id: "quanta_downlink_status",
    header: "Quanta Downlink Status",
    accessorKey: "quanta_downlink_status",
  },
  {
    id: "is_gps_aux_complete",
    header: "Is GPS AUX Complete",
    accessorKey: "is_gps_aux_complete",
  },
  {
    id: "is_aocs_aux_complete",
    header: "Is AOCS AUX Complete",
    accessorKey: "is_aocs_aux_complete",
  },
  {
    id: "nccm1_is_cam_aux_complete",
    header: "NCCM1 CAM AUX Complete",
    accessorKey: "nccm1_is_cam_aux_complete",
  },
  {
    id: "nccm2_is_cam_aux_complete",
    header: "NCCM2 CAM AUX Complete",
    accessorKey: "nccm2_is_cam_aux_complete",
  },
  {
    id: "nccm3_is_cam_aux_complete",
    header: "NCCM3 CAM AUX Complete",
    accessorKey: "nccm3_is_cam_aux_complete",
  },
  {
    id: "nccm4_is_cam_aux_complete",
    header: "NCCM4 CAM AUX Complete",
    accessorKey: "nccm4_is_cam_aux_complete",
  },
  {
    id: "thumbnail_downlink_status",
    header: "Thumbnail Downlink Status",
    accessorKey: "thumbnail_downlink_status",
  },
  {
    id: "gps_aux_can0_size",
    header: "GPS AUX CAN0 Size",
    accessorKey: "gps_aux_can0_size",
  },
  {
    id: "gps_aux_can1_size",
    header: "GPS AUX CAN1 Size",
    accessorKey: "gps_aux_can1_size",
  },
  {
    id: "aocs_aux_size",
    header: "AOCS AUX Size",
    accessorKey: "aocs_aux_size",
  },
  {
    id: "nccm1_cam_aux_size",
    header: "NCCM1 CAM AUX Size",
    accessorKey: "nccm1_cam_aux_size",
  },
  {
    id: "nccm2_cam_aux_size",
    header: "NCCM2 CAM AUX Size",
    accessorKey: "nccm2_cam_aux_size",
  },
  {
    id: "nccm3_cam_aux_size",
    header: "NCCM3 CAM AUX Size",
    accessorKey: "nccm3_cam_aux_size",
  },
  {
    id: "nccm4_cam_aux_size",
    header: "NCCM4 CAM AUX Size",
    accessorKey: "nccm4_cam_aux_size",
  },
  {
    id: "pldp_updated_at",
    header: "PLDP Updated At",
    accessorKey: "pldp_updated_at",
  },
  { id: "tilestrips", header: "Tilestrips", accessorKey: "tilestrips" },
  {
    id: "roll_angle",
    header: "Roll Angle",
    accessorKey: "roll_angle",
    cell: ({ row }) => formatToFourDecimals(String(row.original.roll_angle)),
  },
  {
    id: "trigger_interval",
    header: "Trigger Interval",
    accessorKey: "trigger_interval",
  },
  { id: "exposure", header: "Exposure", accessorKey: "exposure" },
  {
    id: "bandset_sensor1",
    header: "Sensor 1 Bands",
    accessorKey: "bandset_sensor1",
    cell: ({ row }) => (
      <BandsetTooltipCell values={row.original.bandset_sensor1} />
    ),
  },
  {
    id: "bandset_sensor2",
    header: "Sensor 2 Bands",
    accessorKey: "bandset_sensor2",
    cell: ({ row }) => (
      <BandsetTooltipCell values={row.original.bandset_sensor2} />
    ),
  },
  {
    id: "bandset_sensor3",
    header: "Sensor 3 Bands",
    accessorKey: "bandset_sensor3",
    cell: ({ row }) => (
      <BandsetTooltipCell values={row.original.bandset_sensor3} />
    ),
  },
  {
    id: "bandset_sensor4",
    header: "Sensor 4 Bands",
    accessorKey: "bandset_sensor4",
    cell: ({ row }) => (
      <BandsetTooltipCell values={row.original.bandset_sensor4} />
    ),
  },
  {
    id: "bandset_thumbnail_sensor1",
    header: "Thumbnail Sensor 1",
    accessorKey: "bandset_thumbnail_sensor1",
  },
  {
    id: "bandset_thumbnail_sensor2",
    header: "Thumbnail Sensor 2",
    accessorKey: "bandset_thumbnail_sensor2",
  },
  {
    id: "bandset_thumbnail_sensor3",
    header: "Thumbnail Sensor 3",
    accessorKey: "bandset_thumbnail_sensor3",
  },
  {
    id: "bandset_thumbnail_sensor4",
    header: "Thumbnail Sensor 4",
    accessorKey: "bandset_thumbnail_sensor4",
  },

  {
    id: "nccm1_enabled",
    header: "NCCM1 Enabled",
    accessorKey: "nccm1_enabled",
    cell: ({ row }) => (row.original.nccm1_enabled ? "Yes" : "No"),
  },
  {
    id: "nccm2_enabled",
    header: "NCCM2 Enabled",
    accessorKey: "nccm2_enabled",
    cell: ({ row }) => (row.original.nccm2_enabled ? "Yes" : "No"),
  },
  {
    id: "nccm3_enabled",
    header: "NCCM3 Enabled",
    accessorKey: "nccm3_enabled",
    cell: ({ row }) => (row.original.nccm3_enabled ? "Yes" : "No"),
  },
  {
    id: "nccm4_enabled",
    header: "NCCM4 Enabled",
    accessorKey: "nccm4_enabled",
    cell: ({ row }) => (row.original.nccm4_enabled ? "Yes" : "No"),
  },
  { id: "image_type", header: "Image Type", accessorKey: "image_type" },
  {
    id: "gsd",
    header: "GSD",
    accessorKey: "gsd",
    cell: ({ row }) => formatToFourDecimals(String(row.original.gsd)),
  },
  {
    id: "sat_elevation",
    header: "Sat Elevation",
    accessorKey: "sat_elevation",
  },
  { id: "sat_azimuth", header: "Sat Azimuth", accessorKey: "sat_azimuth" },
  {
    id: "sun_elevation",
    header: "Sun Elevation",
    accessorKey: "sun_elevation",
  },
  { id: "sun_azimuth", header: "Sun Azimuth", accessorKey: "sun_azimuth" },
  {
    id: "ipr_target_capture_status",
    header: "Target Capture Status",
    accessorKey: "ipr_target_capture_status",
  },
  { id: "ipr_review", header: "IPR Review", accessorKey: "ipr_review" },
  { id: "ipr_reason", header: "IPR Reason", accessorKey: "ipr_reason" },
  { id: "ipr_action", header: "IPR Action", accessorKey: "ipr_action" },
  { id: "ipr_level", header: "IPR Level", accessorKey: "ipr_level" },
  { id: "ipr_comments", header: "IPR Comments", accessorKey: "ipr_comments" },
  { id: "strip_id", header: "Strip ID", accessorKey: "strip_id" },
  { id: "strip_name", header: "Strip Name", accessorKey: "strip_name" },
  {
    id: "strip_tilestrips",
    header: "Strip Tilestrips",
    accessorKey: "strip_tilestrips",
  },
  { id: "strip_bias", header: "Strip Bias", accessorKey: "strip_bias" },
  {
    id: "strip_line_of_sight_start_lat",
    header: "Start Lat",
    accessorKey: "strip_line_of_sight_start_lat",
  },
  {
    id: "strip_line_of_sight_start_long",
    header: "Start Long",
    accessorKey: "strip_line_of_sight_start_long",
  },
  {
    id: "strip_fulfilled_by_capture_id",
    header: "Fulfilled By Capture ID",
    accessorKey: "strip_fulfilled_by_capture_id",
  },
  {
    id: "strip_eligible_for_planning",
    header: "Eligible",
    accessorKey: "strip_eligible_for_planning",
    cell: ({ row }) =>
      row.original.strip_eligible_for_planning ? "Yes" : "No",
  },
  {
    id: "strip_fulfillment_status",
    header: "Fulfilled",
    accessorKey: "strip_fulfillment_status",
    cell: ({ row }) => (row.original.strip_fulfillment_status ? "Yes" : "No"),
  },
  {
    id: "strip_fulfillment_time",
    header: "Strip Fulfillment Time",
    accessorKey: "strip_fulfillment_time",
  },
  {
    id: "strip_created_at",
    header: "Strip Created At",
    accessorKey: "strip_created_at",
    cell: ({ row }) => formatIsoDate(row.original.strip_created_at),
  },
  {
    id: "strip_modified_at",
    header: "Strip Modified At",
    accessorKey: "strip_modified_at",
    cell: ({ row }) => formatIsoDate(row.original.strip_modified_at),
  },
  {
    id: "strip_is_valid_for_task",
    header: "Valid for Task",
    accessorKey: "strip_is_valid_for_task",
    cell: ({ row }) => (row.original.strip_is_valid_for_task ? "Yes" : "No"),
  },
  {
    id: "strip_generation_run_id",
    header: "strip Gen Run ID",
    accessorKey: "strip_generation_run_id",
  },
  {
    id: "strip_reference_swath",
    header: "Reference Swath",
    accessorKey: "strip_reference_swath",
  },
  {
    id: "strip_reference_tile_strip_length",
    header: "Reference Tile Strip Length",
    accessorKey: "strip_reference_tile_strip_length",
  },
  { id: "task_id", header: "Task ID", accessorKey: "task_id" },  
  { id: "task_type", header: "Task Type", accessorKey: "task_type" },
  {
    id: "task_capture_start",
    header: "Capture Start",
    accessorKey: "task_capture_start",
  },
  {
    id: "task_capture_end",
    header: "Capture End",
    accessorKey: "task_capture_end",
  },
  {
    id: "task_delivery_type",
    header: "Delivery Type",
    accessorKey: "task_delivery_type",
    cell: ({ row }) => (
      <Badge variant="blue">{row.original.task_delivery_type}</Badge>
    ),
  },
  {
    id: "task_global_priority",
    header: "Global Priority",
    accessorKey: "task_global_priority",
  },
  { id: "task_bias", header: "Bias", accessorKey: "task_bias" },
  {
    id: "task_max_cloud_cover",
    header: "Max Cloud",
    accessorKey: "task_max_cloud_cover",
  },
  { id: "task_max_slew", header: "Max Slew", accessorKey: "task_max_slew" },
  {
    id: "task_emergency_flag",
    header: "Emergency",
    accessorKey: "task_emergency_flag",
    cell: ({ row }) => (row.original.task_emergency_flag ? "Yes" : "No"),
  },
  {
    id: "task_is_tesellated",
    header: "Tessellated",
    accessorKey: "task_is_tesellated",
    cell: ({ row }) => (row.original.task_is_tesellated ? "Yes" : "No"),
  },
  {
    id: "task_is_cancelled",
    header: "Cancelled",
    accessorKey: "task_is_cancelled",
    cell: ({ row }) => (row.original.task_is_cancelled ? "Yes" : "No"),
  },
  {
    id: "task_is_eligible_for_planning",
    header: "Eligible",
    accessorKey: "task_is_eligible_for_planning",
    cell: ({ row }) =>
      row.original.task_is_eligible_for_planning ? "Yes" : "No",
  },
  { id: "task_aoi_type", header: "AOI Type", accessorKey: "task_aoi_type" },
  {
    id: "task_type_of_target",
    header: "Target Type",
    accessorKey: "task_type_of_target",
  },
  {
    id: "task_with_marker",
    header: "With Marker",
    accessorKey: "task_with_marker",
    cell: ({ row }) => (row.original.task_with_marker ? "Yes" : "No"),
  },
  {
    id: "task_no_of_vertices",
    header: "Vertices",
    accessorKey: "task_no_of_vertices",
  },
  {
    id: "task_area_sq_km",
    header: "Area (sq.km)",
    accessorKey: "task_area_sq_km",
  },
  {
    id: "task_tasking_type",
    header: "Tasking Type",
    accessorKey: "task_tasking_type",
  },
  { id: "task_category", header: "Category", accessorKey: "task_category" },
  {
    id: "task_centroid_altitude",
    header: "Altitude (m)",
    accessorKey: "task_centroid_altitude",
  },
  {
    id: "task_created_at",
    header: "Task Created",
    accessorKey: "task_created_at",
  },
  {
    id: "task_modified_at",
    header: "Task Modified",
    accessorKey: "task_modified_at",
  },
  {
    id: "task_cs_priority",
    header: "CS Priority",
    accessorKey: "task_cs_priority",
  },
  {
    id: "task_coordinator_priority",
    header: "Coordinator Priority",
    accessorKey: "task_coordinator_priority",
  },
  {
    id: "task_use_updated_tessellation_logic",
    header: "New Tessellation",
    accessorKey: "task_use_updated_tessellation_logic",
    cell: ({ row }) =>
      row.original.task_use_updated_tessellation_logic ? "Yes" : "No",
  },
  {
    id: "fine_plan_uploaded",
    header: "Fine Plan Uploaded",
    accessorKey: "fine_plan_uploaded",
    cell: ({ row }) => (row.original.fine_plan_uploaded ? "Yes" : "No"),
  },
  {
    id: "opportunity_start_time",
    header: "Opportunity Start",
    accessorKey: "opportunity_start_time",
  },
  {
    id: "opportunity_end_time",
    header: "Opportunity End",
    accessorKey: "opportunity_end_time",
  },
  {
    id: "opportunity_created_at",
    header: "Opportunity Created At",
    accessorKey: "opportunity_created_at",
    cell: ({ row }) => formatIsoDate(row.original.opportunity_created_at),
  },
  {
    id: "opportunity_sat_elevation",
    header: "Opp Sat Ele.",
    accessorKey: "opportunity_sat_elevation",
  },
  {
    id: "opportunity_sat_azimuth",
    header: "Opp Sat Azimuth",
    accessorKey: "opportunity_sat_azimuth",
  },
  {
    id: "opportunity_sun_elevation",
    header: "Opp Sun Ele.",
    accessorKey: "opportunity_sun_elevation",
  },
  {
    id: "opportunity_sun_azimuth",
    header: "Opp Sun Azimuth",
    accessorKey: "opportunity_sun_azimuth",
  },
  {
    id: "opportunity_generation_run_id",
    header: "Opp Gen Run ID",
    accessorKey: "opportunity_generation_run_id",
  },
  { id: "opportunity_slew", header: "Slew", accessorKey: "opportunity_slew" },
  {
    id: "opportunity_cloud_cover",
    header: "Cloud Cover",
    accessorKey: "opportunity_cloud_cover",
  },
  {
    id: "opportunity_sun_in_view",
    header: "Sun In View",
    accessorKey: "opportunity_sun_in_view",
    cell: ({ row }) => (row.original.opportunity_sun_in_view ? "Yes" : "No"),
  },
  {
    id: "opportunity_earth_in_view",
    header: "Earth In View",
    accessorKey: "opportunity_earth_in_view",
    cell: ({ row }) => (row.original.opportunity_earth_in_view ? "Yes" : "No"),
  },
  {
    id: "opportunity_moon_in_view",
    header: "Moon In View",
    accessorKey: "opportunity_moon_in_view",
    cell: ({ row }) => (row.original.opportunity_moon_in_view ? "Yes" : "No"),
  },
  {
    id: "task_bandset_name",
    header: "Bandset",
    accessorKey: "task_bandset_name",
  },
  {
    id: "opportunity_bias",
    header: "Opportunity Bias",
    accessorKey: "opportunity_bias",
  },
  {
    id: "generation_run_id",
    header: "Run ID",
    accessorKey: "generation_run_id",
  },
  {
    id: "created_at",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Created At
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    accessorKey: "created_at",
    cell: ({ row }) => formatIsoDate(row.original.created_at),
  },
  {
    id: "modified_at",
    header: "Modified At",
    accessorKey: "modified_at",
    cell: ({ row }) => formatIsoDate(row.original.modified_at),
  },
  {
    id: "quanta_downlink_status",
    header: "Quanta Downlink Status",
    accessorKey: "quanta_downlink_status",
  },
  {
    id: "is_gps_aux_complete",
    header: "Is GPS AUX Complete",
    accessorKey: "is_gps_aux_complete",
  },
  {
    id: "is_aocs_aux_complete",
    header: "Is AOCS AUX Complete",
    accessorKey: "is_aocs_aux_complete",
  },
  {
    id: "nccm1_is_cam_aux_complete",
    header: "NCCM1 CAM AUX Complete",
    accessorKey: "nccm1_is_cam_aux_complete",
  },
  {
    id: "nccm2_is_cam_aux_complete",
    header: "NCCM2 CAM AUX Complete",
    accessorKey: "nccm2_is_cam_aux_complete",
  },
  {
    id: "nccm3_is_cam_aux_complete",
    header: "NCCM3 CAM AUX Complete",
    accessorKey: "nccm3_is_cam_aux_complete",
  },
  {
    id: "nccm4_is_cam_aux_complete",
    header: "NCCM4 CAM AUX Complete",
    accessorKey: "nccm4_is_cam_aux_complete",
  },
];
