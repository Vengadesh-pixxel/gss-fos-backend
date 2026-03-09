"use client";

import { useState } from "react";
import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TAPSCoreRun } from "@/types/TApsCoreRun";

type TProps = {
  start_time: string;
  end_time: string;
};

const useApsCoreRun = () => {
  const [runs, setRuns] = useState<TAPSCoreRun[]>();
  const [loading, setLoading] = useState(false);

  const getApsCoreRun = async ({ start_time, end_time}: TProps) => {
    try {
      setLoading(true);
      const res = (
        await aps_api.get<any>(ENDPOINT.fetchApsCoreRun, {
          params: {
            start_time,
            end_time
          },
        })
      ).data;
      setRuns(res);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    runs,
    getApsCoreRun,
    loading,
  };
};

export default useApsCoreRun;
