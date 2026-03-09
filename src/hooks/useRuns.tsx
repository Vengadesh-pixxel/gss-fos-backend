"use client";

import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TRun } from "@/types/TRun";
import { useEffect, useState } from "react";

const useRuns = () => {
  const [data, setData] = useState<TRun[]>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getRuns = async () => {
      try {
        setLoading(true);
        const res = (await api.get(ENDPOINT.runs)).data as TRun[];
        setData(res);
      } catch (err) {
        console.log("error");
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    getRuns();
  }, []);

  return {
    runs: data,
    loading,
  };
};

export default useRuns;
