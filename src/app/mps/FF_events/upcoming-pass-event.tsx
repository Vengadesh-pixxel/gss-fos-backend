import Card from "@/components/card";
import EclipseStatus from "@/components/eclipse-status";
import EventsTimeLeft from "@/components/events-time-left";
import KeyValue from "@/components/key-value";
import { ProviderBadge } from "@/components/pass-provider";
import Link from "@/components/ui/link";
import { formatIsoDate, formatTimeLeft, getUTCDate } from "@/lib/time-utils";
import { cn, formatToFourDecimals } from "@/lib/utils";
import { GroundStationPass, TEvent, TSplitEvent } from "@/types/TEvent";
import { Loader2Icon, TicketCheckIcon } from "lucide-react";

import React, { ReactNode } from "react";

type Props = {
  events: TEvent[];
  splittedEvents: TSplitEvent[];
  loading?: boolean;
  className?: string;
};

const getPassEvent = (events: TEvent[]) => {
  for (let i = 0; i < events.length; i++) {
    const event = events[i];
    if (event.event_type != "ECLIPSE" && event.status === "BOOKED") {
      const now = getUTCDate();
      const los = getUTCDate(event.los);
      const aos = getUTCDate(event.aos);

      if (now > aos && now < los) {
        return {
          type: "ONGOING",
          pass: event,
        };
      } else if (aos > now) {
        return {
          type: "UPCOMING",
          pass: event,
        };
      }
    }
  }
};

const getPassTransitionStatus = (
  splittedEvents?: TSplitEvent[],
  aos?: string,
  los?: string
) => {
  if (!splittedEvents || !aos || !los) return;
  let aosEventIndex = 0;
  let losEventIndex = 0;

  let start = "";
  let end = "";

  for (let i = 0; i < splittedEvents.length; i++) {
    const event = splittedEvents[i];
    if (event.event_type !== "ECLIPSE") {
      if (event.timestamp === aos) aosEventIndex = i;
      if (event.timestamp === los) {
        losEventIndex = i;
        break;
      }
    }
  }

  for (let i = aosEventIndex - 1; i >= 0; i--) {
    if (splittedEvents[i].event_type === "ECLIPSE") {
      start = splittedEvents[i].event_sub_type;
      break;
    }
  }

  for (let i = losEventIndex + 1; i < splittedEvents.length; i++) {
    if (splittedEvents[i].event_type === "ECLIPSE") {
      end = splittedEvents[i].event_sub_type;
      break;
    }
  }

  const transition = `${start}-${end}`;

  switch (transition) {
    case "Entry-Entry":
      return "to-sunlit";
    case "Exit-Exit":
      return "to-eclipse";
    case "Entry-Exit":
      return "eclipse";
    case "Exit-Entry":
    default:
      return "sunlit";
  }
};

const UpcomingPassEvent = ({
  events,
  splittedEvents,
  loading,
  className,
}: Props) => {
  const { pass, type } = getPassEvent(events) || {};

  const transitionStatus = getPassTransitionStatus(
    splittedEvents,
    pass?.aos,
    pass?.los
  );

  const list: { label: string; value: ReactNode }[] = pass
    ? [
        { label: "Pass No", value: pass?.pass_no },
        { label: "GS ID", value: pass?.gs_id },
        { label: "AOS", value: formatIsoDate(pass?.aos) },
        { label: "Type", value: pass?.type },
        {
          label: "Max Ele.",
          value: formatToFourDecimals(pass?.max_elevation),
        },
        { label: "TCA", value: formatIsoDate(pass?.tca) },
        {
          label: "Duration",
          value: pass?.duration
            ? formatTimeLeft(parseInt(pass?.duration))
            : "-",
        },
        { label: "Antenna Id", value: pass?.antenna },
        { label: "LOS", value: formatIsoDate(pass?.los) },
      ]
    : [];

  if (!pass) return;

  return (
    <Card
      title={
        <>
          <TicketCheckIcon className="w-[1vw] h-[1vw]" />
          {type === "UPCOMING" ? "UPCOMING PASS" : "ONGOING PASS"}
        </>
      }
      className={cn("relative", className)}
    >
      <EclipseStatus
        className="absolute -top-2 -right-2 text-2xl"
        status={transitionStatus}
        iconSizeClass="w-6 h-6 3xl:w-14 3xl:h-14"
      />
      {loading ? (
        <Loader2Icon className="w-5 h-5 mx-auto my-2 animate-spin" />
      ) : !pass ? (
        <>
          <p className="text-2xl">No Upcoming Pass!!! </p>
        </>
      ) : (
        <>
          <div className="flex gap-7 items-center">
            <strong className="text-[1.2vw] text-slate-500 font-normal">
              {type === "UPCOMING" ? "AOS in" : "LOS in"}
            </strong>
            <div className="leading-snug">
              <EventsTimeLeft
                timestamp={type === "UPCOMING" ? pass?.aos : pass.los}
                className="text-[2.3vw]"
              />
            </div>
            <div className="ml-auto">
              <ProviderBadge
                provider={pass?.provider}
                className="text-[1.3vw] 3xl:text-[0.9vw] px-3 py-1.5 rounded-md"
              />
            </div>
          </div>
          <KeyValue list={list} />
        </>
      )}
    </Card>
  );
};

export default UpcomingPassEvent;
