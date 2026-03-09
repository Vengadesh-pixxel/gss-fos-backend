"use client";

import CopyButton from "@/components/copy-button";
import DownloadFileSheet from "@/components/download-file-sheet";
import { TFile, TRun, TRunVersion } from "@/types/TRun";
import { Checkbox } from "@radix-ui/react-checkbox";
import { ColumnDef } from "@tanstack/react-table";

export const versionTableColumns: ColumnDef<TRunVersion>[] = [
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
    id: "version",
    header: "Version",
    accessorKey: "version",
  },
  {
    accessorKey: "runId",
    header: "Run Id",
    cell: ({ row }) => {
      const runId = String(row.getValue("runId"));
      return (
        <div className="flex justify-between items-center">
          {runId} <CopyButton text={runId} />
        </div>
      );
    },
  },
  {
    accessorKey: "sat",
    header: "S/c",
  },
  {
    accessorKey: "type",
    header: "Type",
  },
  {
    accessorKey: "created_at",
    header: "Created At",
  },
  {
    accessorKey: "releasedAt",
    header: "Released At",
  },
  {
    id: "downloads",
    accessorKey: "files",
    header: "Downloads",
    cell: ({ row }) => {
      const files = row.getValue("downloads") as TRun["files"];
      return (
        <DownloadFileSheet
          downloads={[
            { label: "EPH", files: files.eph },
            { label: "Events", files: files.events },
            { label: "Report", files: files.report },
          ]}
        />
      );
    },
  },
];

export const DUMMY_VERSION_TABLE_DATA = [
  {
    version: "2134533478",
    releasedAt: "13 Jan 2024",
    runId: "1223897e89237e2938e7",
    created_at: "12 Jan 2024",
    sat: "FF01",
    type: "2",
    files: {
      eph: [
        { name: "EPH 1", downloadURL: "/", fileName: "file" },
        { name: "EPH 2", downloadURL: "/", fileName: "file" },
      ],
      events: [
        { name: "Events 1", downloadURL: "/", fileName: "file" },
        { name: "Events 2", downloadURL: "/", fileName: "file" },
      ],
      report: [],
    },
  },
  {
    version: "2134533478",
    releasedAt: "13 Jan 2024",
    runId: "387e3876e287368237",
    created_at: "12 Jan 2024",
    sat: "FF01",
    type: "2",
    files: {
      eph: [
        { name: "EPH 1", downloadURL: "/", fileName: "file" },
        { name: "EPH 2", downloadURL: "/", fileName: "file" },
      ],
      events: [
        { name: "Events 1", downloadURL: "/", fileName: "file" },
        { name: "Events 2", downloadURL: "/", fileName: "file" },
      ],
      report: [],
    },
  },
  {
    version: "2134533478",
    releasedAt: "13 Jan 2024",
    runId: "837y283y298y398739872",
    created_at: "12 Jan 2024",
    sat: "FF01",
    type: "2",
    files: {
      eph: [
        { name: "EPH 1", downloadURL: "/", fileName: "file" },
        { name: "EPH 2", downloadURL: "/", fileName: "file" },
      ],
      events: [
        { name: "Events 1", downloadURL: "/", fileName: "file" },
        { name: "Events 2", downloadURL: "/", fileName: "file" },
      ],
      report: [],
    },
  },
  {
    version: "2134533478",
    releasedAt: "13 Jan 2024",
    runId: "2378237482374",
    created_at: "12 Jan 2024",
    sat: "FF01",
    type: "2",
    files: {
      eph: [
        { name: "EPH 1", downloadURL: "/", fileName: "file" },
        { name: "EPH 2", downloadURL: "/", fileName: "file" },
      ],
      events: [
        { name: "Events 1", downloadURL: "/", fileName: "file" },
        { name: "Events 2", downloadURL: "/", fileName: "file" },
      ],
      report: [],
    },
  },
  {
    version: "2134533478",
    releasedAt: "13 Jan 2024",
    runId: "23233283793749873498723",
    created_at: "12 Jan 2024",
    sat: "FF01",
    type: "2",
    files: {
      eph: [
        { name: "EPH 1", downloadURL: "/", fileName: "file" },
        { name: "EPH 2", downloadURL: "/", fileName: "file" },
      ],
      events: [
        { name: "Events 1", downloadURL: "/", fileName: "file" },
        { name: "Events 2", downloadURL: "/", fileName: "file" },
      ],
      report: [],
    },
  },
  {
    version: "2134533478",
    releasedAt: "13 Jan 2024",
    runId: "248239847239847239",
    created_at: "12 Jan 2024",
    sat: "FF01",
    type: "2",
    files: {
      eph: [
        { name: "EPH 1", downloadURL: "/", fileName: "file" },
        { name: "EPH 2", downloadURL: "/", fileName: "file" },
      ],
      events: [
        { name: "Events 1", downloadURL: "/", fileName: "file" },
        { name: "Events 2", downloadURL: "/", fileName: "file" },
      ],
      report: [] as TFile[],
    },
  },
] as TRunVersion[];
