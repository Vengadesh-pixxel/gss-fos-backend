import { getISTTime, getPSTTime } from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

type Props = {
  className?: string;
};

const OtherClocks = ({ className }: Props) => {
  const [istTime, setIstTime] = useState(getISTTime());
  const [pstTime, setPstTime] = useState(getPSTTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setIstTime(getISTTime());
      setPstTime(getPSTTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("w-full text-[1.1vw] ", className)}>
      <div className="grid grid-cols-1 gap-2">
        <div className="border rounded-md flex">
          <div className="bg-slate-100 text-slate-500 p-2 flex items-center">
            IST
          </div>
          <code className="flex items-center justify-center p-3 font-semibold">
            {istTime}
          </code>
        </div>
        <div className="border rounded-md flex">
          <div className="bg-slate-100 text-slate-500 p-2 flex items-center">
            PST
          </div>
          <code className="flex items-center justify-center p-3 font-semibold">
            {pstTime}
          </code>
        </div>
      </div>
    </div>
  );
};

export default OtherClocks;
