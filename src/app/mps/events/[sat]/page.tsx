import React from "react";
import EventsPageContent from "./events-page-content";

type Props = {
  params: Promise<{
    sat: string;
  }>;
};


const Eventspage = async ({ params }: Props) => {
  const {sat} = await Promise.resolve(params);
  return <EventsPageContent sat={sat} />;
};


export default Eventspage;
