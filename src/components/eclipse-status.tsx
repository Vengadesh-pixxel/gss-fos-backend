import { cn } from "@/lib/utils";
import { ArrowRightIcon, EclipseIcon, SunIcon } from "lucide-react";
import React from "react";

type Props = {
  className?: string;
  status?: "eclipse" | "sunlit" | "to-eclipse" | "to-sunlit";
  iconSizeClass?: string;
};

const EclipseStatus = ({ className, status, iconSizeClass = "w-6 h-6" }: Props) => {

  const getContent = () => {
    switch (status) {
      case "eclipse":
        return (<EclipseIcon className={cn("text-gray-300 fill-slate-500", iconSizeClass)}/>);

      case "sunlit":
        return <SunIcon className={cn("text-amber-500", iconSizeClass)} />;

      case "to-eclipse":
      case "to-sunlit":
        return (
          <div
            className={cn(
              "flex gap-2 items-center",
              status === "to-sunlit" && "flex-row-reverse"
            )}
          >
            <SunIcon className={cn("text-amber-500", iconSizeClass)} />
            <ArrowRightIcon className={cn("text-gray-300", iconSizeClass)} />
            <EclipseIcon className={cn("text-gray-300 fill-slate-500", iconSizeClass)}/>
          </div>
        );
    }
  };

  return (
    <div className={cn("bg-white shadow border rounded p-2", className)}>
      {getContent()}
    </div>
  );
};

export default EclipseStatus;
