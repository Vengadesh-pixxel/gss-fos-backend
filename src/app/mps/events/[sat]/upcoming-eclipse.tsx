import Card from "@/components/card";
import Countdown from "@/components/countdown";
import EventsTimeLeft from "@/components/events-time-left";
import { getUTCDate } from "@/lib/time-utils";
import { cn } from "@/lib/utils";
import { TSplitEvent } from "@/types/TEvent";
import { CalendarArrowUpIcon, Loader2Icon } from "lucide-react";
import React from "react";

type Props = {
  events: TSplitEvent[];
  loading?: boolean;
  className?: string;
};

const getEclipseOrbitalEvent = (events: TSplitEvent[]) => {
  for (let i = 0; i < events.length; i++) {
    const event = events[i];
    if (event.event_type === "ECLIPSE") {
      const now = getUTCDate();
      const date = getUTCDate(event.timestamp);

      const oldEvent = now > date;

      if (!oldEvent) {
        return event;
      }
    }
  }
};

const EclipseOrbitalCard = ({ events, loading, className }: Props) => {
  const upcomingEvent = getEclipseOrbitalEvent(events);

  const status =
    upcomingEvent?.event_sub_type === "Entry" ? "sunlit" : "eclipse";

  return (
    <div
      className={cn(
        "p-4 text-[1.2vw] flex gap-3 items-end justify-end rounded-md shadow border absolute top-2 right-3 bg-white w-[17vw] h-[12vh] min-h-[100px]",
        status === "sunlit"
          ? "bg-[#FEF250] text-black"
          : "bg-[#D0D0D0] text-black",
        className
      )}
    >
      {loading ? (
        <Loader2Icon className="w-5 h-5 mx-auto my-2 animate-spin" />
      ) : !upcomingEvent ? (
        <p className="text-2xl">No Eclipse Events!!! </p>
      ) : (
        <>
          <p>{status === "eclipse" ? "sunlit in" : "Eclipse in"}</p>
          <EventsTimeLeft
            timestamp={upcomingEvent.timestamp}
            className={cn("text-[1.6vw] leading-tight text-black")}
          />
        </>
      )}
    </div>
  );
};

export default EclipseOrbitalCard;
