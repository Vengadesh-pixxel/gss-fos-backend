"use client";

import React, { useEffect, useMemo } from "react";
import { DataTable } from "@/components/data-table";
import { eventsTableColumns } from "./events-table-attrs";
import useAllEvents from "@/hooks/useAllEvents";
import { getTime } from "@/lib/utils";
import UpcomingPassEvent from "./upcoming-pass-event";
import { getRecentEventList, splitEvents } from "@/lib/eclipseUtils";
import Countdown from "@/components/countdown";
import EclipseOrbitalCard from "./upcoming-eclipse";

type Props = {
  sat: string;
};

const REFRESH_IN_SEC = 10 * 60;

const SatelliteSection = ({ sat }: Props) => {
  const { allEvents, fetchAllEvents, loading } = useAllEvents();

  const splittedEvents = useMemo(
    () => (allEvents ? splitEvents(allEvents) : []),
    [allEvents]
  );

  const fetchEvents = () => {
    fetchAllEvents({
      startTime: getTime(-12),
      endTime: getTime(12),
      sat,
    });
  };

  useEffect(() => {
    const interval = setInterval(fetchEvents, REFRESH_IN_SEC * 1000);
    fetchEvents();
    return () => clearInterval(interval);
  }, [sat]);

  return (
    <div className="relative flex flex-col gap-2 3xl:gap-9 h-screen">
      <div className="relative flex items-start justify-between">
        <div className="text-xl 3xl:text-5xl font-bold">{sat}</div>
        <div className="absolute right-0 bottom-1">
          <EclipseOrbitalCard events={splittedEvents} />
        </div>
      </div>

      <div className="flex-none">
        <UpcomingPassEvent
          events={allEvents || []}
          splittedEvents={splittedEvents}
        />
      </div>

      <div className="flex-grow overflow-y-scroll border rounded p-1 bg-slate-50">
        <DataTable
          loading={loading}
          columns={eventsTableColumns}
          data={getRecentEventList(splittedEvents) || []}
          tableClassName="text-s 3xl:text-2xl"
        />
      </div>
    </div>
  );
};

export default SatelliteSection;
