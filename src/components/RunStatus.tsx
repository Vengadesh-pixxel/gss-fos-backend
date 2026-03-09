import { Badge, BadgeProps } from "@/components/ui/badge";
import { TRunStatus } from "@/types/TRun";
import React from "react";

type Props = {
  status: TRunStatus;
};

const RunStatus = ({ status }: Props) => {
    
  const getVariantByStatus = (): BadgeProps["variant"] => {
    switch (status) {
      case "SUCCESS":
        return "success";
      case "FAILED":
        return "destructive";
      case "PENDING":
        return "pending";
    }
  };

  return (
    <Badge variant={getVariantByStatus()} className="text-sm">
      {status}
    </Badge>
  );
};

export default RunStatus;
