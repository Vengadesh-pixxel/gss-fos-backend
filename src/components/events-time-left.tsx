import {
  calculateTimeDifference,
  formatTimeLeft,
  getUTCDate,
} from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";

type Props = {
  timestamp: string;
  className?: string;
};

const EventsTimeLeft = ({ timestamp ,className }: Props) => {
  const isPastEvent = () => {
    const now = getUTCDate();
    const date = getUTCDate(timestamp);
    return now > date;
  };

  const calculateTimeLeft = useCallback(() => {
    const now = getUTCDate();
    const date = getUTCDate(timestamp);
    if (now > date) return calculateTimeDifference(date, now);
    else return calculateTimeDifference(now, date);
  }, [timestamp]);

  const [timeLeftInSec, setTimeLeftInSec] = useState(calculateTimeLeft());
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      const timeLeft = calculateTimeLeft();
      if (timeLeft === 0) {
        router.refresh();
      } else {
        setTimeLeftInSec(timeLeft);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [calculateTimeLeft]);

  return (
    <div
      className={cn(
        "font-semibold flex gap-2 items-center",
        isPastEvent() ? "text-red-500" : "text-green-600",
        className
      )}
    >
      {isPastEvent() && "-"}
      {formatTimeLeft(timeLeftInSec)}
    </div>
  );
};

export default EventsTimeLeft;
