"use client";

import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TFinePlan } from "@/types/TFinePlan";
import { useEffect, useState } from "react";

const useFinePlans = () => {
    const [data, setData] = useState<TFinePlan[]>();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const getFinePlans = async () => {
            try {
                setLoading(true);
                const res = await aps_api.get(ENDPOINT.finePlan);
                setData(res.data);
            } catch (err) {
                console.log("error");
                console.log(err);
            } finally {
                setLoading(false);
            }
        };
        getFinePlans();
    }, []);


    return {
        finePlans: data,
        loading,
    };
};

export default useFinePlans;
