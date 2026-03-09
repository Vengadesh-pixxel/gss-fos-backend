import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { formatIsoDate } from "@/lib/time-utils";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, DownloadIcon } from "lucide-react";
import { TAPSCoreRun } from "@/types/TApsCoreRun";
import { downloadFile } from "@/lib/utils";
import { APS_API_BASE_URL } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";

export const apsCoreTableColumnsV2 = (): ColumnDef<TAPSCoreRun>[] => [
  {
    id: "id",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        ID
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    accessorKey: "id",
    cell: ({ row }) => <span className="font-mono">{row.original.id}</span>,
  },
  {
    id: "sats",
    header: "S/c",
    accessorKey: "sats",
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.sats.map((s) => (
          <Badge key={s} variant="outline">
            {s}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    id: "status",
    header: "Status",
    accessorKey: "status",
    cell: ({ row }) => {
      const status = row.original.status as string;
  
      const variant =
        status === "SUCCESS"
          ? "success"
          : status === "FAILURE"
          ? "destructive"
          : status === "STARTED"
          ? "blue"
          : status === "SUBMITTED"
          ? "pending"
          : "outline";
  
      return <Badge variant={variant}>{status}</Badge>;
    },
  },
  {
    id: "start_timestamp",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Start Time
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    accessorKey: "start_timestamp",
    cell: ({ row }) => formatIsoDate(row.original.start_timestamp),
  },

  {
    id: "end_timestamp",
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        End Time
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
    accessorKey: "end_timestamp",
    cell: ({ row }) => {
      if (!row.original.end_timestamp) return "-";
      formatIsoDate(row.original.end_timestamp)
    },
  },

  {
    id: "horizon_start",
    header: "Horizon Start",
    accessorKey: "horizon_start",
    cell: ({ row }) => formatIsoDate(row.original.horizon_start),
  },

  {
    id: "horizon_end",
    header: "Horizon End",
    accessorKey: "horizon_end",
    cell: ({ row }) => formatIsoDate(row.original.horizon_end),
  },

  {
    id: "input_opportunity_key",
    header: "Download Input Opportunity",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getInputOpportunity(row.original.id),
              `${row.original.id}_input_opportunity.csv`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },

  {
    id: "input_pass_key",
    header: "Download Input Pass",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getInputPass(row.original.id),
              `${row.original.id}_input_pass.csv`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },

  {
    id: "input_eclipse_key",
    header: "Download Input Eclipse",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getInputEclipse(row.original.id),
              `${row.original.id}_input_eclipse.csv`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },

  {
    id: "input_config_key",
    header: "Download Input Config",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getInputConfig(row.original.id),
              `${row.original.id}_input_config.yml`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },

  {
    id: "output_opportunity_key",
    header: "Download Output Opportunity",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getOutputOpportunity(row.original.id),
              `${row.original.id}_output_opportunity.csv`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },

  {
    id: "output_readout_key",
    header: "Download Output Readout",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getOutputReadout(row.original.id),
              `${row.original.id}_output_readout.csv`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },

  {
    id: "output_downlink_key",
    header: "Download Output Downlink",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getOutputDownlink(row.original.id),
              `${row.original.id}_output_downlink.csv`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },

  {
    id: "output_zip_key",
    header: "Download Output Zip",
    cell: ({ row }) => (
      <div style={{ display: "flex", justifyContent: "center" }}>
        <Button
          disabled={row.original.status !== "SUCCESS"}
          onClick={() =>
            downloadFile(
              APS_API_BASE_URL +
                ENDPOINT.getOutputZip(row.original.id),
              `${row.original.id}_output.zip`
            )
          }
        >
          <DownloadIcon />
        </Button>
      </div>
    ),
  },
  {
    id: "aps_core_start_timestamp",
    header: "APS Core Start",
    accessorKey: "aps_core_start_timestamp",
    cell: ({ row }) => {
      if (!row.original.aps_core_start_timestamp) return "-";
      formatIsoDate(row.original.aps_core_start_timestamp)
    },
  },

  {
    id: "aps_core_end_timestamp",
    header: "APS Core End",
    accessorKey: "aps_core_end_timestamp",
    cell: ({ row }) => {
      if (!row.original.aps_core_end_timestamp) return "-";
      formatIsoDate(row.original.aps_core_end_timestamp)
    },
  },
];
