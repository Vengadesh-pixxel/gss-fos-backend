"use client";

import { useState } from "react";
import { TTask2 } from "@/types/TTaskV2";
import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";

type TProps = {
  start_date: string;
  end_date: string;
  provider_type: string;
};

const useTasksV2 = () => {
  const [tasks, setTasks] = useState<TTask2[]>();
  const [loading, setLoading] = useState(false);

  const getTasks = async ({ start_date, end_date, provider_type }: TProps) => {
    try {
      setLoading(true);

      const response = await aps_api.get<any>(ENDPOINT.fetchTasks, {
        params: {
          start_date,
          end_date,
          provider_types: provider_type?.split(",")
        },
        paramsSerializer: (params) => {
          const searchParams = new URLSearchParams();
          Object.entries(params).forEach(([key, value]) => {
            if (Array.isArray(value)) {
              value.forEach((v) => searchParams.append(key, v));
            } else if (value !== undefined && value !== null) {
              searchParams.append(key, value as string);
            }
          });
          return searchParams.toString();
        },
      });

      setTasks(response.data?.tasks ?? []);
    } catch (err: any) {
      console.error("Error fetching tasks:", err.response?.data || err.message || err);
    } finally {
      setLoading(false);
    }
  };


  return {
    tasks,
    getTasks,
    loading,
  };
};

export default useTasksV2;

