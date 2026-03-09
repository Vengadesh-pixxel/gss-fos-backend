"use client";

import React, { useEffect, useMemo } from "react";
import { DataTable } from "@/components/data-table";
import { eventsTableColumns } from "./events-table-attrs";
import useAllEvents from "@/hooks/useAllEvents";
import { getTime } from "@/lib/utils";
import Clocks from "@/components/clocks";
import UpcomingPassEvent from "./upcoming-pass-event";
import { getRecentEventList, splitEvents } from "@/lib/eclipseUtils";
import Countdown from "@/components/countdown";
import OtherClocks from "@/components/other-clocks";
import EclipseOrbitalCard from "./upcoming-eclipse";

type Props = {
  sat: string;
};

const REFRESH_IN_SEC = 10 * 60;

const EventsPageContent = ({ sat }: Props) => {
  const { allEvents, fetchAllEvents, loading } = useAllEvents();
  const splittedEvents = useMemo(
    () => (allEvents ? splitEvents(allEvents) : []),
    [allEvents]
  );

  const fetchEvents = () => {
    fetchAllEvents({
      startTime: getTime(-12),
      endTime: getTime(12),
      sat: sat,
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      fetchEvents();
    }, REFRESH_IN_SEC * 1000);
    fetchEvents();

    return () => clearInterval(interval);
  }, [sat]);

  return (
    <div className="w-full h-screen flex flex-col relative">
      <div className="p-3 rounded-md shadow border absolute top-2 left-3 bg-white">
        <p className="text-slate-400 text-[0.8vw]">Satellite</p>
        <p className="text-[1.5vw] font-semibold">{sat}</p>

        <div className="text-slate-600 text-[1vw] flex gap-1 items-center">
          Refresh in <Countdown text=" " timeInSec={REFRESH_IN_SEC} />
        </div>
      </div>
      <Clocks className="h-fit mx-4 mt-4" />
      <EclipseOrbitalCard events={splittedEvents} loading={loading} />
      <div className="flex-grow flex flex-col gap-3 p-4">
        <div className="flex h-[60%] gap-3">
          <div className="w-[40%] flex flex-col gap-4">
            <OtherClocks />
            <UpcomingPassEvent
              events={allEvents ? allEvents : []}
              splittedEvents={splittedEvents}
            />
          </div>
          <div className="w-[60%]">
            <DataTable
              loading={loading}
              columns={eventsTableColumns}
              data={getRecentEventList(splittedEvents) || []}
              className="max-h-[50vh] overflow-scroll"
              tableClassName="text-[1vw]"
            />
          </div>
        </div>
        <div className="z-[10] h-[40%] w-full border rounded flex items-center justify-center bg-slate-100">
          <iframe className="h-full w-full overflow-auto" src={`${process.env.NEXT_PUBLIC_VIS_PATH}/?layers=Offline&sat=${sat}`}></iframe>
        </div>
      </div>
    </div>
  );
};

export default EventsPageContent;
