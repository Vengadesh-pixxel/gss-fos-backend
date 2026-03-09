import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

type Props = {
  title: ReactNode;
  children: ReactNode;
  className?: string
};

const Card = ({ title, children, className }: Props) => {
  return (
    <div className={cn("border rounded-md", className)}>
      <div className="bg-slate-100 text-[1vw] flex items-center gap-2 font-semibold py-2 px-3">
        {title}
      </div>
      <div className="flex flex-col gap-2 p-3">{children}</div>
    </div>
  );
};

export default Card;
