import { formatTimeLeft } from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";

type Props = {
  text?: string;
  timeInSec: number;
  className?: string;
};

const Countdown = ({ text, timeInSec, className }: Props) => {
  const [countdown, setCountdown] = useState(timeInSec);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => (prev === 0 ? timeInSec : prev - 1));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <p className={cn("text-slate-700", className)}>
      {text || "Auto Refresh in"} <strong>{formatTimeLeft(countdown)}</strong>
    </p>
  );
};

export default Countdown;
