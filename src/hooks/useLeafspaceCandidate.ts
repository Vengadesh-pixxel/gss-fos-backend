"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TLeafSpacePassageCandidate } from "@/types/TLeafspaceCandidate";


const useLeafspaceCandidate = () => {
  const [leafspaceCandidate, setleafspaceCandidate] = useState<TLeafSpacePassageCandidate[]>();
  const [loading, setLoading] = useState(false);

  const getLeafspaceCandidate = async () => {
    try {
      setLoading(true);
      const res = (
        await api.post<any>(ENDPOINT.leafspaceCandidate)
      ).data;
      setleafspaceCandidate(res);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    leafspaceCandidate,
    getLeafspaceCandidate,
    loading,
  };
};

export default useLeafspaceCandidate;
