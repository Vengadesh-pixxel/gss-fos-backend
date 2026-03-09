import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

type Props = {
  list: { label: string; value: ReactNode }[];
  className?: string;
};

const KeyValue = ({ list, className }: Props) => {
  return (
    <div className={cn("grid grid-cols-[auto_auto_auto] gap-2 text-[1vw]", className)}>
      {list.map((item) => (
        <div key={item.label} className="flex flex-col">
          <strong className="text-[0.9vw] text-slate-500 font-normal">{item.label}</strong>
          <div className="text-[1.3vw] leading-snug">{item.value}</div>
        </div>
      ))}
    </div>
  );
};

export default KeyValue;
