import { TPassStatus } from "@/types/TPass";
import React from "react";
import { Badge, BadgeProps } from "./ui/badge";
import { cn } from "@/lib/utils";

type Props = BadgeProps & {
  status?: TPassStatus;
};

const PassStatus = ({ status, className, ...rest }: Props) => {
  const getVariant = () => {
    switch (status) {
      case "AVAILABLE":
        return "blue";
      case "BOOKED":
        return "success";
      case "CANCELLED":
        return "destructive";
      default:
        return "secondary";
    }
  };
  return (
    <Badge
      variant={getVariant()}
      className={cn("uppercase", className)}
      {...rest}
    >
      {status || "-"}
    </Badge>
  );
};

export default PassStatus;
