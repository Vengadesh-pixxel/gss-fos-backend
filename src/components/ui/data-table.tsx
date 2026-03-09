import { cn } from "@/lib/utils";
import {
  Badge,
  DataTable as RayStackDataTable,
  DataTableColumnDef,
  Flex,
  Skeleton,
  Table,
  useDataTable,
} from "@raystack/apsara";
import { flexRender, Row } from "@tanstack/react-table";
import { useMemo, useRef } from "react";
import {
  useVirtualizer,
  VirtualItem,
  Virtualizer,
} from "@tanstack/react-virtual";

interface GroupedData<T> {
  label: string;
  group_key: string;
  subRows: T[];
  count?: number;
  showGroupCount?: boolean;
}

interface RowsProps<TData> {
  rows: Row<TData>[];
  onRowClick?: (row: TData) => void;
  classNames?: { row?: (row: TData) => string | string };
  rowVirtualizer: Virtualizer<HTMLDivElement, HTMLTableRowElement>;
  columnVirtualizer: Virtualizer<HTMLDivElement, HTMLTableCellElement>;
}

interface CustomContent<T>
  extends Omit<
    React.ComponentProps<typeof RayStackDataTable.Content>,
    "classNames"
  > {
  classNames?: RowsProps<T>["classNames"] & { header?: string };
}

const LoaderRows = <T,>({
  rowCount,
  columnVirtualizer,
  rowVirtualizer,
}: {
  rowCount: number;
  columnVirtualizer: RowsProps<T>["columnVirtualizer"];
  rowVirtualizer: RowsProps<T>["rowVirtualizer"];
}) => {
  const rows = Array.from({ length: rowCount });
  const startY = rowVirtualizer.getTotalSize();

  const { table } = useDataTable();
  const columns = table.getVisibleLeafColumns();

  const virtualColumns = columnVirtualizer.getVirtualItems();
  const totalColSize = columnVirtualizer.getTotalSize();

  const paddingLeft = virtualColumns.length > 0 ? virtualColumns[0].start : 0;
  const paddingRight =
    virtualColumns.length > 0
      ? totalColSize - virtualColumns[virtualColumns.length - 1].end
      : 0;

  return rows.map((_, rowIndex) => {
    return (
      <Table.Row
        key={"loading-row-" + rowIndex}
        style={{
          display: "flex",
          position: "absolute",
          transform: `translateY(${startY + rowIndex * 37}px)`, // 45 = estimated row height
          width: totalColSize,
        }}
      >
        {/* Left spacer */}
        {paddingLeft > 0 && (
          <Table.Cell style={{ flex: `0 0 ${paddingLeft}px` }} />
        )}

        {virtualColumns.map((virtualColumn, colIndex) => {
          const cell = columns[virtualColumn.index];

          return (
            <Table.Cell
              key={"loading-column-" + colIndex}
              style={{ width: cell.getSize() }}
            >
              <Skeleton style={{ width: "100%" }} />
            </Table.Cell>
          );
        })}
        {/* Right spacer */}
        {paddingRight > 0 && (
          <Table.Cell style={{ flex: `0 0 ${paddingRight}px` }} />
        )}
      </Table.Row>
    );
  });
};

function Headers<TData>({
  className = "",
  columnVirtualizer,
}: {
  className?: string;
  columnVirtualizer: RowsProps<TData>["columnVirtualizer"];
}) {
  const { table } = useDataTable();

  const headerGroups = table?.getHeaderGroups();

  const virtualColumns = columnVirtualizer.getVirtualItems();
  const totalSize = columnVirtualizer.getTotalSize();

  // Calculate flex "spacers"
  const paddingLeft = virtualColumns.length > 0 ? virtualColumns[0].start : 0;
  const paddingRight =
    virtualColumns.length > 0
      ? totalSize - virtualColumns[virtualColumns.length - 1].end
      : 0;

  return (
    <Table.Header
      className={className}
      style={{ display: "grid", width: totalSize }}
    >
      {headerGroups?.map((headerGroup) => (
        <Table.Row
          key={headerGroup?.id}
          style={{ display: "flex", width: "100%", height: "100%" }}
        >
          {/* Left spacer */}
          {paddingLeft > 0 && (
            <Table.Head style={{ flex: `0 0 ${paddingLeft}px` }} />
          )}

          {virtualColumns.map((virtualColumn) => {
            const index = virtualColumn.index;
            const header = headerGroup.headers[index];

            const columnDef = header.column.columnDef as DataTableColumnDef<
              TData,
              unknown
            >;

            return (
              <Table.Head
                key={header.id}
                colSpan={header.colSpan}
                className={columnDef.classNames?.header}
                style={{
                  ...(columnDef.styles?.header ?? {}),
                  width: header.getSize(),
                  minWidth: `${header.getSize()}px`,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
                data-index={index} //needed for dynamic col width measurement
                ref={(node) => columnVirtualizer.measureElement(node)} //measure dynamic col width
              >
                {flexRender(columnDef.header, header.getContext())}
              </Table.Head>
            );
          })}

          {/* Right spacer */}
          {paddingRight > 0 && (
            <Table.Head style={{ flex: `0 0 ${paddingRight}px` }} />
          )}
        </Table.Row>
      ))}
    </Table.Header>
  );
}

function GroupHeader<TData>({
  colSpan,
  data,
}: {
  colSpan: number;
  data: GroupedData<TData>;
}) {
  return (
    <Table.SectionHeader colSpan={colSpan}>
      <Flex gap={3} align="center">
        {data?.label}
        {data.showGroupCount ? (
          <Badge variant="neutral">{data?.count}</Badge>
        ) : null}
      </Flex>
    </Table.SectionHeader>
  );
}

const Rows = <T,>(props: RowsProps<T>) => {
  const {
    rows = [],
    onRowClick,
    classNames,
    rowVirtualizer,
    columnVirtualizer,
  } = props;

  const virtualColumns = columnVirtualizer.getVirtualItems();
  const totalColSize = columnVirtualizer.getTotalSize();

  const paddingLeft = virtualColumns.length > 0 ? virtualColumns[0].start : 0;
  const paddingRight =
    virtualColumns.length > 0
      ? totalColSize - virtualColumns[virtualColumns.length - 1].end
      : 0;

  return (
    <>
      {rowVirtualizer.getVirtualItems().map((virtualRow) => {
        const index = virtualRow.index;
        const row = rows[index];

        const isSelected = row.getIsSelected();
        const cells = row.getVisibleCells() || [];

        const isSectionHeadingRow = row.depth === 0 && row.getIsExpanded();
        const rowKey = row.id + "-" + index;

        return isSectionHeadingRow ? (
          <GroupHeader
            key={rowKey}
            colSpan={cells.length}
            data={row.original as GroupedData<T>}
          />
        ) : (
          <Table.Row
            key={rowKey}
            className={cn(
              "bg-[var(--rs-color-background-base-primary)] hover:bg-[var(--rs-color-background-base-primary-hover)]",
              onRowClick ? "styles['clickable']" : "",
              typeof classNames?.row === "function"
                ? classNames?.row?.(row.original)
                : classNames?.row,
            )}
            data-state={isSelected && "selected"}
            onClick={() => onRowClick?.(row.original)}
            data-index={index} //needed for dynamic row height measurement
            ref={(node) => rowVirtualizer.measureElement(node)} //measure dynamic row height
            style={{
              display: "flex",
              position: "absolute",
              transform: `translateY(${virtualRow.start}px)`,
              width: totalColSize,
            }}
          >
            {/* Left spacer */}
            {paddingLeft > 0 && (
              <Table.Cell style={{ flex: `0 0 ${paddingLeft}px` }} />
            )}

            {virtualColumns.map((virtualColumn) => {
              const cell = cells[virtualColumn.index];
              const columnDef = cell.column.columnDef as DataTableColumnDef<
                T,
                T[]
              >;

              return (
                <Table.Cell
                  key={cell.id}
                  style={{
                    ...(columnDef.styles?.cell ?? {}),
                    background: "inherit",
                    width: cell.column.getSize(),
                    minWidth: `${cell.column.getSize()}px`,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {flexRender(columnDef.cell, cell.getContext())}
                </Table.Cell>
              );
            })}

            {/* Right spacer */}
            {paddingRight > 0 && (
              <Table.Cell style={{ flex: `0 0 ${paddingRight}px` }} />
            )}
          </Table.Row>
        );
      })}
    </>
  );
};

const TableBodyEmptyRow = ({ emptyState }: { emptyState: React.ReactNode }) => {
  return (
    <Table.Row style={{ height: "100%", width: "100%" }}>
      <Table.Cell>{emptyState}</Table.Cell>
    </Table.Row>
  );
};

const TableBody = <T,>({
  classNames = {},
  tableContainerRef,
  emptyState,
  columnVirtualizer,
}: {
  classNames: RowsProps<T>["classNames"];
  tableContainerRef: React.RefObject<HTMLDivElement | null>;
  emptyState?: React.ReactNode;
  columnVirtualizer: RowsProps<T>["columnVirtualizer"];
}) => {
  const { onRowClick, table, isLoading, loadingRowCount = 3 } = useDataTable();

  const rows = table?.getRowModel().rows ?? [];

  // Important: Keep the row virtualizer in the lowest component possible to avoid unnecessary re-renders.
  const rowVirtualizer = useVirtualizer<HTMLDivElement, HTMLTableRowElement>({
    count: rows.length,
    estimateSize: () => 45, //estimate row height for accurate scrollbar dragging
    getScrollElement: () => tableContainerRef.current,
    //measure dynamic row height, except in firefox because it measures table border height incorrectly
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().height
        : undefined,
    overscan: 3,
  });

  return (
    <Table.Body
      style={{
        display: "grid",
        height: `${Math.max(rowVirtualizer.getTotalSize(), loadingRowCount * 37)}px`,
        position: "relative",
      }}
    >
      {rows?.length || isLoading ? (
        <>
          <Rows
            rows={rows}
            onRowClick={onRowClick}
            classNames={{ row: classNames.row }}
            rowVirtualizer={rowVirtualizer}
            columnVirtualizer={columnVirtualizer}
          />

          {isLoading ? (
            <LoaderRows
              rowCount={loadingRowCount}
              rowVirtualizer={rowVirtualizer}
              columnVirtualizer={columnVirtualizer}
            />
          ) : null}
        </>
      ) : (
        <TableBodyEmptyRow emptyState={emptyState} />
      )}
    </Table.Body>
  );
};

const CustomContent = <T,>({
  classNames = {},
  emptyState,
}: CustomContent<T>) => {
  const { table } = useDataTable();

  const tableContainerRef = useRef<HTMLDivElement>(null);

  const columnVirtualizer = useVirtualizer<
    HTMLDivElement,
    HTMLTableCellElement
  >({
    horizontal: true,
    count: table.getVisibleLeafColumns().length,
    estimateSize: () => 150, // width in px for an average column
    getScrollElement: () => tableContainerRef.current,
    //measure dynamic col width, except in firefox because it measures table border width incorrectly
    measureElement:
      typeof window !== "undefined" &&
      navigator.userAgent.indexOf("Firefox") === -1
        ? (element) => element?.getBoundingClientRect().width
        : undefined,
    overscan: 3,
  });

  return (
    <div ref={tableContainerRef} style={{ maxWidth: "100%" }}>
      <Table style={{ display: "grid" }}>
        <Headers<T>
          columnVirtualizer={columnVirtualizer}
          className={classNames.header}
        />

        <TableBody<T>
          emptyState={emptyState}
          classNames={classNames}
          tableContainerRef={tableContainerRef}
          columnVirtualizer={columnVirtualizer}
        />
      </Table>
    </div>
  );
};

const DataTable = Object.assign(RayStackDataTable, {
  CustomContent: CustomContent,
});

export { DataTable };
