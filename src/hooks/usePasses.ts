"use client";

import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TPass } from "@/types/TPass";
import { useState } from "react";
import { toast } from "react-toastify";

export type TPassRequest = {
  startTime?: string;
  endTime?: string;
  status?: string;
  sat?: string;
};

const usePasses = () => {
  const [data, setData] = useState<TPass[]>();
  const [loading, setLoading] = useState(false);

  const fetchPasses = async ({
    startTime,
    endTime,
    status,
    sat,
  }: TPassRequest) => {
    try {
      setLoading(true);
      if (status == "BOOKED" && !startTime && !endTime){
        setData([]);
        toast.warn("Please select start time and end time");
        return
      };

        const res = (
          await api.get<TPass[]>(ENDPOINT.passes, {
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
    fetchPasses,
  };
};

export default usePasses;
