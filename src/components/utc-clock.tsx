"use client";

import { getUTCTime } from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import { Clock10Icon } from "lucide-react";
import React, { JSX, useEffect, useState } from "react";

type Props = JSX.IntrinsicElements["div"] & {};

const UTCClock = ({ className, ...rest }: Props) => {
  const [time, setTime] = useState(getUTCTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getUTCTime());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div
      className={cn(
        "flex flex-col gap-2 text-sm bg-slate-200 rounded-md px-2 py-3",
        className
      )}
    >
      <div className="flex items-center gap-2 font-semibold">
        <Clock10Icon className="w-4 h-4" />
        UTC Clock
      </div>
      <p suppressHydrationWarning>{time}</p>
    </div>
  );
};

export default UTCClock;
