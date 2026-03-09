"use client";
import { TTask } from "@/types/TTask";

import { api, aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { useEffect, useState } from "react";
import { TStrip } from "@/types/TStrip";
import { TOpportunity } from "@/types/TOpportunity";
import { TCapture, TCaptureResponse } from "@/types/TCaptures";

type TProps = {
  start_date: string,
  end_date: string
}

type TTaskRes = {
  tasks: TTask[],
  strips: TStrip[],
  opportunities: TOpportunity[];
  captures: TCaptureResponse[];
}

const useTasks = () => {
  const [tasks, setTasks] = useState<TTask[]>();
  const [strips, setStrips] = useState<TStrip[]>();
  const [opportunities, setOpportunities] = useState<TOpportunity[]>();
  const [captures, setCaptures] = useState<TCaptureResponse[]>();
  const [loading, setLoading] = useState(false);

  const getStrips = (taskId: string) => {
    return strips?.filter(strip => strip.task_id == taskId);
  }
  const getOpportunities = (stripId: string) => {
    return opportunities?.filter(opp => opp.strip_id == stripId)
  };

  const getCatures = (stripId: string) => {
    return captures?.filter(capture => capture.strip_id == stripId)
  };

  const getTasks = async ({ start_date, end_date }: TProps) => {
    try {
      setLoading(true);
      const res = (await aps_api.get<TTaskRes>(ENDPOINT.tasks(start_date, end_date))).data;
      console.log("res", res)
      setTasks(res.tasks);
      setStrips(res.strips);
      setOpportunities(res.opportunities);
      setCaptures(res.captures)
    } catch (err) {
      console.log("error");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    tasks,
    strips,
    opportunities,
    getTasks,
    getStrips,
    getOpportunities,
    getCatures,
    loading,
  };
};

export default useTasks;


