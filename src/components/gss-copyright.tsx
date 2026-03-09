import { cn } from "@/lib/utils";
import { CopyrightIcon } from "lucide-react";
import React from "react";
import { Meteors } from "./ui/meteors";

type Props = {
  className?: string;
};

const GssCopyright = ({ className }: Props) => {
  return (
    <div
      className={cn(
        "relative overflow-hidden p-2 w-[100px] h-[100px] shadow-lg rounded-md flex flex-col gap-2 items-center justify-center bg-white text-sm border",
        className
      )}
    >
      <div className="z-10 w-12 h-12 bg-[#353431] text-amber-500 rounded-full flex items-center justify-center">
        <CopyrightIcon className="w-8 h-8 " strokeWidth={2} />
      </div>
      @ GSS
      <Meteors number={40} />
    </div>
  );
};

export default GssCopyright;
