"use client";

import { DataTable, TableRef } from "@/components/data-table";
import TitleBar from "@/components/title-bar";
import useLeafspaceCandidate from "@/hooks/useLeafspaceCandidate";
import { GalleryHorizontalIcon } from "lucide-react";
import { lsTableColumns } from "./pass-table-attributes";
import { useEffect, useRef, useState } from "react";
import { TLeafSpacePassageCandidate } from "@/types/TLeafspaceCandidate";
import LSTableBulkActions from "./ls-bulk-actions";

type Props = {};

const LSPage = (props: Props) => {
  const { leafspaceCandidate, getLeafspaceCandidate, loading } = useLeafspaceCandidate();
  const [selectedRows, setSelectedRows] = useState<TLeafSpacePassageCandidate[]>([]);

  const tableRef = useRef<TableRef<TLeafSpacePassageCandidate>>(null);

  const clearRowSelection = () => {
    tableRef.current?.getTable()?.resetRowSelection();
  };
  const onTabelDataRefresh = () => {
    getLeafspaceCandidate();
    clearRowSelection();
  };
  useEffect(() => {
    getLeafspaceCandidate();
  }, []);

  return (
    <div className="w-full">
      <TitleBar
        icon={<GalleryHorizontalIcon className="w-7 h-7" />}
        title="Leafspace Candidates"
        subTitle="Get all available future candidates"
        actions={
          <div className="flex justify-end items-center gap-4 w-full">
            <LSTableBulkActions
              selectedPasses={selectedRows}
              onRefresh={onTabelDataRefresh}
            />
          </div>
        }
      />
      <div className="p-4">
        <div className="pt-4">
          <DataTable
            loading={loading}
            columns={lsTableColumns()}
            data={leafspaceCandidate || []}
            onRowSelection={setSelectedRows}
            tableRef={tableRef}
            className="max-w-[calc(100vw-100px)]"
          />
        </div>
      </div>
    </div>
  );
};

export default LSPage;
