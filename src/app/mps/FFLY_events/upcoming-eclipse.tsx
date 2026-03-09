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
        "p-3 rounded-md shadow border bg-white",
        status === "sunlit"
          ? "bg-[#FEF250] text-black"
          : "bg-[#D0D0D0] text-black",
        className
      )}
    >
      <div className="text-[1vw] flex gap-1 items-center">
        {loading ? (
          <Loader2Icon className="w-5 h-5 animate-spin" />
        ) : !upcomingEvent ? (
          <p className="text-xl">No Eclipse Events!!!</p>
        ) : (
          <>
            <span>{status === "eclipse" ? "sunlit in" : "Eclipse in"}</span>
            <EventsTimeLeft
              timestamp={upcomingEvent.timestamp}
              className="text-[1vw] leading-tight text-black"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default EclipseOrbitalCard;
