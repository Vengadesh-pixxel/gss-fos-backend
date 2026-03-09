"use client";

import { useState } from "react";
import { TCaptureV2 } from "@/types/TCaptureV2";
import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";

type TProps = {
  start_time: string;
  end_time: string;
  sats: string;
  command_intention_list: string;
  command_sent_list: string;
};

const useCaptures = () => {
  const [captures, setCaptures] = useState<TCaptureV2[]>();
  const [loading, setLoading] = useState(false);

  const getCaptures = async ({ start_time, end_time, sats, command_intention_list, command_sent_list }: TProps) => {
    try {
      setLoading(true);
      const res = (
        await aps_api.get<any>(ENDPOINT.fetchCaptures, {
          params: {
            start_time,
            end_time,
            sats: sats.split(","),
            command_intention_list: command_intention_list.split(","),
            command_sent_list: command_sent_list.split(","),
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
        })
      ).data;
      setCaptures(res.captures);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    captures,
    getCaptures,
    loading,
  };
};

export default useCaptures;
