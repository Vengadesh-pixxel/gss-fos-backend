"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  SortingState,
  TableOptions,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2Icon } from "lucide-react";
import React, {
  Fragment,
  ReactNode,
  useEffect,
  useImperativeHandle,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import type { ExpandedState, Table as TTable } from "@tanstack/react-table";
import { DataTablePagination } from "./pagination";

export type TableRef<TData> = {
  getTable: () => TTable<TData>;
};

interface DataTableProps<TData, TValue> extends Partial<TableOptions<TData>> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  loading?: boolean;
  className?: string;
  tableClassName?: string;
  onRowSelection?: (selectedRows: TData[]) => void;
  tableRef?: React.RefObject<TableRef<TData> | null>;
  getSubRow?: (row: TData) => ReactNode | null;
  selectedAllByDefault?: boolean;
  highlightEvenRows?: boolean;
  showPagination?: boolean;
  defaultSort?: SortingState;
}

export function DataTable<TData, TValue>({
  columns,
  data,
  loading,
  className,
  tableClassName,
  onRowSelection,
  tableRef,
  getSubRow,
  selectedAllByDefault,
  highlightEvenRows,
  showPagination = false,
  defaultSort = [],
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>(defaultSort);
  const [rowSelection, setRowSelection] = React.useState<
    Record<string, boolean>
  >({});
  const [rowExpanded, setRowExpanded] = React.useState<ExpandedState>({});

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    state: {
      sorting,
      rowSelection,
      expanded: rowExpanded,
    },
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onRowSelectionChange: setRowSelection,
    onExpandedChange: setRowExpanded,
    ...(showPagination && { getPaginationRowModel: getPaginationRowModel() }),
  });

  useImperativeHandle(tableRef, () => ({
    getTable: () => table,
  }));

  useEffect(() => {
    onRowSelection?.(data.filter((_, index) => rowSelection[index]));
  }, [rowSelection]);

  useEffect(() => {
    if (selectedAllByDefault) {
      table.toggleAllRowsSelected();
    }
  }, [selectedAllByDefault]);

  return (
    <div
      className={cn(
        "rounded-md border relative w-full max-h-[calc(100vh-100px)] overflow-auto",
        className
      )}
    >
      <Table className={tableClassName}>
        <TableHeader className="sticky top-0">
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                return (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                );
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {loading ? (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                <div className="flex items-center justify-center">
                  <Loader2Icon className="w-5 h-5 animate-spin" />
                </div>
              </TableCell>
            </TableRow>
          ) : table.getRowModel().rows?.length ? (
            table.getRowModel().rows.map((row) => {
              const isHighlighted = row.getAllCells().some((cell) => {
                const condition = (cell.column.columnDef.meta as any)
                  ?.highlightRow;
                return condition ? condition(row.original) : false;
              });
              const isSelected = row.getIsSelected();
              return (
                <Fragment key={row.id}>
                  <TableRow
                    data-state={row.getIsSelected() && "selected"}
                    className={cn(
                      isHighlighted ? "bg-sky-100" : "",
                      highlightEvenRows && "even:bg-slate-100"
                    )}
                    onClick={() => row.toggleExpanded()}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className="whitespace-nowrap w-fit"
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                  {row.getIsExpanded() && getSubRow && (
                    <TableRow>
                      <TableCell
                        colSpan={columns.length}
                        className="[&:has([role=checkbox])]:pr-4"
                      >
                        {getSubRow?.(row.original)}
                      </TableCell>
                    </TableRow>
                  )}
                </Fragment>
              );
            })
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center">
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {showPagination && (
        <div className="pt-4 pb-4 pl-4">
          <DataTablePagination table={table} />
        </div>
      )}
      
    </div>
  );
}
