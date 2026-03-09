"use client";

import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TEvent } from "@/types/TEvent";
import { useState } from "react";
import { toast } from "react-toastify";

export type TEventTableRequest = {
  startTime?: string;
  endTime?: string;
  status?: string;
  sat?: string;
};

const useEventsTable = () => {
  const [data, setData] = useState<TEvent[]>();
  const [loading, setLoading] = useState(false);

  const fetchEventsTable = async ({
    startTime,
    endTime,
    status,
    sat,
  }: TEventTableRequest) => {
    try {
      setLoading(true);
      if (status == "BOOKED" && !startTime && !endTime){
        setData([]);
        toast.warn("Please select start time and end time");
        return
      };

        const res = (
          await api.get<TEvent[]>(ENDPOINT.allEvents, {
            params: {
              start_time: startTime,
              end_time: endTime,
              status: status,
              sat: sat,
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
    passes: data,
    loading,
    fetchEventsTable,
  };
};

export default useEventsTable;
