"use client";

import React from "react";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip";
import { Button } from "./ui/button";

type BandsetTooltipCellProps = {
  values: number[];
};

const BandsetTooltipCell = ({ values }: BandsetTooltipCellProps) => {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">View</Button>
        </TooltipTrigger>
        <TooltipContent>
          <p>
            {values?.length ? values.join(", ") : "No bands"}
          </p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>

      );
};

export default BandsetTooltipCell;
