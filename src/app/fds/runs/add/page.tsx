"use client";

import { TOption } from "@/components/multi-select";
import Select from "@/components/select";
import TitleBar from "@/components/title-bar";
import { ADD_RUN_WORKFLOW } from "@/constants/global";
import { LayersIcon, RocketIcon } from "lucide-react";
import React, { ReactNode, useState } from "react";
import LeopForm from "./forms/leop-form";
import PVBaseOdForm from "./forms/pv-based-od-form";
import { Button } from "@/components/ui/button";

type Props = {};

const forms: Record<string, ReactNode> = {
  leop: <LeopForm />,
  "pv-based-od": <PVBaseOdForm />,
};

const AddRunPage = (props: Props) => {
  const [selectedWorkflow, setSelectedWorkflow] = useState<TOption>();

  return (
    <div className="w-full">
      <TitleBar
        icon={<RocketIcon className="w-7 h-7" />}
        title="Add a Run"
        subTitle="Add a new run based on different workflow"
      />
      <div className="flex border rounded m-4 min-h-[200px]">
        <div className="w-[400px] border-r">
          <div className="w-full p-2 border-b bg-slate-50 text-sm font-semibold">
            Choose a Workflow
          </div>
          <div className="flex flex-col">
            {ADD_RUN_WORKFLOW.map((item) => (
              <Button
                key={item.label}
                variant={
                  item.label === selectedWorkflow?.label ? "secondary" : "ghost"
                }
                className="justify-start rounded-none"
                onClick={() => setSelectedWorkflow(item)}
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="py-4 px-5 w-full h-full mx-auto">
          {selectedWorkflow ? (
            <>{forms[selectedWorkflow.value]}</>
          ) : (
            <div className="text-slate-400 flex flex-col gap-4 items-center justify-center w-full h-full">
              <LayersIcon className="w-16 h-16 " strokeWidth={1} />
              <p className="text-base text-center">
                Choose a workflow to <br /> add a run.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddRunPage;
