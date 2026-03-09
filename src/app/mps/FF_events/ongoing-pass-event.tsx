import Card from "@/components/card";
import EventsTimeLeft from "@/components/events-time-left";
import KeyValue from "@/components/key-value";
import { formatIsoDate, getUTCDate } from "@/lib/time-utils";
import { formatToFourDecimals } from "@/lib/utils";
import { GroundStationPass, TEvent } from "@/types/TEvent";
import { Loader2Icon, TicketCheckIcon } from "lucide-react";
import React from "react";

type Props = {
  events: TEvent[];
  loading?: boolean;
  className?: string;
};

const getOngoingPassEvent = (events: TEvent[]) => {
  const ongoingPassEvents = events.filter((e) => {
    if (e.event_type !== "ECLIPSE" && e.status === "BOOKED") {
      const now = getUTCDate();
      const aosDate = getUTCDate(e.aos);
      const losDate = getUTCDate(e.los);
      return aosDate <= now && losDate >= now;
    } else {
      return false;
    }
  });
  return ongoingPassEvents as GroundStationPass[];
};

const OngoingPassEvent = ({ events, loading, className }: Props) => {
  const passEvents = getOngoingPassEvent(events);
  const passEvent = passEvents?.[0];

  const list = passEvent
    ? [
        {
          label: "Time Left",
          value: <EventsTimeLeft timestamp={passEvent?.los} />,
        },
        { label: "Pass No", value: passEvent?.pass_no },
        { label: "Provider", value: passEvent?.provider },
        { label: "Jira", value: passEvent?.jira_id },
        { label: "GS ID", value: passEvent?.gs_id },
        { label: "TCA", value: formatIsoDate(passEvent?.tca) },
        {
          label: "Max Ele.",
          value: formatToFourDecimals(passEvent?.max_elevation),
        },
      ]
    : [];

  return (
    <Card
      title={
        <>
          <TicketCheckIcon className="w-[1vw] h-[1vw]" />
          Ongoing Pass
        </>
      }
      className={className}
    >
      {loading ? (
        <Loader2Icon className="w-5 h-5 mx-auto my-2 animate-spin" />
      ) : passEvents.length === 0 ? (
        <>
          <p className="text-2xl">No Ongoing Pass!!!</p>
        </>
      ) : (
        <KeyValue list={list} />
      )}
    </Card>
  );
};

export default OngoingPassEvent;
