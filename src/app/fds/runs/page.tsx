"use client";

import { DataTable } from "@/components/data-table";
import MultiSelect, { TOption } from "@/components/multi-select";
import TitleBar from "@/components/title-bar";
import { Button, buttonVariants } from "@/components/ui/button";
import { PlusIcon, RocketIcon } from "lucide-react";
import React, { useState } from "react";
import { runTableColumns } from "./run-table-attributes";
import { Input } from "@/components/ui/input";
import { SAT_LIST, WORK_FLOW_LIST } from "@/constants/global";
import Link from "next/link";
import { cn } from "@/lib/utils";
import useRuns from "@/hooks/useRuns";
import useConfirmation from "@/hooks/useConfirmation";

type Props = {};

const RunsPage = (props: Props) => {
  const [selectedSat, setSelectedSat] = useState<TOption[]>([]);
  const [selectedWorkflow, setSelectedWorkflow] = useState<TOption[]>([]);
  const { runs } = useRuns();
  const { withConfirmation } = useConfirmation(); // Call useConfirmation here
  const columnsWithConfirmation = runTableColumns(withConfirmation);

  return (
    <div className="w-full">
      <TitleBar
        icon={<RocketIcon className="w-7 h-7" />}
        title="Runs"
        subTitle="Contains all information about the runs"
        actions={
          <Link
            href={"/fds/runs/add/"}
            className={cn(buttonVariants(), "ml-auto")}
          >
            <PlusIcon className="w-4 h-4" />
            Add New Run
          </Link>
        }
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
            <Input className="w-[300px]" placeholder="Search By Run Id" />
          </div>
          {runs && <DataTable columns={columnsWithConfirmation} data={runs} />}
        </div>
      </div>
    </div>
  );
};

export default RunsPage;
