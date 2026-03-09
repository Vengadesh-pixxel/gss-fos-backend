import { getPassTimeStatus } from "@/lib/pass-utils";
import {
  calculateTimeDifference,
  formatTimeLeft,
  getUTCDate,
} from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

type Props = {
  los: string;
  aos: string;
};

const PassTimeLeft = ({ los, aos }: Props) => {
  const aosDate = getUTCDate(aos);
  const losDate = getUTCDate(los);
  const timeStatus = getPassTimeStatus(aos, los);
  const router = useRouter();

  const calculateTimeDiffInSec = () => {
    const now = getUTCDate();
    const newTimeStatus = getPassTimeStatus(aos, los);
    if (newTimeStatus !== timeStatus) {
      router.refresh();
    }
    switch (newTimeStatus) {
      case "future":
        return calculateTimeDifference(now, aosDate);
      case "ongoing":
        return calculateTimeDifference(now, losDate);
      default:
        return calculateTimeDifference(losDate, now);
    }
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeDiffInSec());

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeDiffInSec());
    }, 1000);
    return () => clearInterval(interval);
  }, [calculateTimeDiffInSec]);

  return (
    <div
      className={cn(
        "font-semibold flex gap-2 items-center",
        timeStatus == "future" && "text-green-700",
        timeStatus == "ongoing" && "text-black",
        timeStatus == "past" && "text-red-500"
      )}
    >
      {getPassTimeStatus(aos, los) === "past" && "-"}
      {formatTimeLeft(timeLeft)}
    </div>
  );
};

export default PassTimeLeft;
