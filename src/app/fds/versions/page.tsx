"use client";

import MultiSelect, { TOption } from "@/components/multi-select";
import TitleBar from "@/components/title-bar";
import { Button } from "@/components/ui/button";
import { GitBranchIcon } from "lucide-react";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { SAT_LIST, WORK_FLOW_LIST } from "@/constants/global";
import { DataTable } from "@/components/data-table";
import {
  DUMMY_VERSION_TABLE_DATA,
  versionTableColumns,
} from "./version-table-attr";

type Props = {};

const VersionPage = (props: Props) => {
  const [selectedSat, setSelectedSat] = useState<TOption[]>([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState<TOption[]>([]);
  const [query, setQuery] = useState("");

  const tableData = query
    ? DUMMY_VERSION_TABLE_DATA.filter((item) => item.runId == query)
    : DUMMY_VERSION_TABLE_DATA;

  return (
    <div className="w-full">
      <TitleBar
        icon={<GitBranchIcon className="w-7 h-7" />}
        title="Versions"
        subTitle="Contains all information about the versions of related runs"
      />
      <div className="p-4">
        <div className="flex items-center gap-2">
          <MultiSelect
            label="S/c"
            options={SAT_LIST.map((sat) => ({ label: sat, value: sat }))}
            selectedOptions={selectedSat}
            onSelectChange={setSelectedSat}
          />
          <MultiSelect
            label="Workflow Type"
            options={WORK_FLOW_LIST}
            selectedOptions={selectedWorkflow}
            onSelectChange={setSelectedWorkflow}
          />
          <Button
            disabled={!selectedSat.length && !selectedWorkflow.length}
            className="ml-2"
          >
            Apply
          </Button>
        </div>
        <div className="pt-4">
          <div className="flex items-center justify-between pb-2">
            <Input
              className="w-[300px]"
              placeholder="Search By Run Id"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <DataTable columns={versionTableColumns} data={tableData} />
        </div>
      </div>
    </div>
  );
};

export default VersionPage;
