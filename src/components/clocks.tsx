import { getUTCTime } from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

type Props = {
  className?: string;
};

const Clocks = ({ className }: Props) => {
  const [utcTime, setUtcTime] = useState(getUTCTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setUtcTime(getUTCTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={cn("w-full border rounded-md", className)}>
      <code className="flex items-center justify-center text-[4vw] p-2 leading-snug">
        {utcTime}
      </code>
    </div>
  );
};

export default Clocks;
