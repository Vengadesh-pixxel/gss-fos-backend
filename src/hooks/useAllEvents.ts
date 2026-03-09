"use client";

import { PASSES_STATUS } from "@/constants/global";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TEvent } from "@/types/TEvent";
import { TPassStatus } from "@/types/TPass";
import { useState } from "react";

export type TPassRequest = {
  startTime?: string;
  endTime?: string;
  sat?: string;
  status?: TPassStatus[]
};

const useAllEvents = () => {
  const [data, setData] = useState<TEvent[]>();
  const [loading, setLoading] = useState(false);

  const fetchAllEvents = async ({
    startTime,
    endTime,
    sat,
    status,
  }: TPassRequest) => {
    try {
      setLoading(true);
      const res = (
        await api.get<TEvent[]>(ENDPOINT.allEvents, {
          params: {
            start_time: startTime,
            end_time: endTime,
            sat: sat,
            status: status?.join(",") || 'BOOKED'
          },
        })
      ).data;
      setData(res);
    } catch (err) {
      console.log("err", err);
    } finally {
      setLoading(false);
    }
  };

  return {
    allEvents: data,
    loading,
    fetchAllEvents,
  };
};

export default useAllEvents;
