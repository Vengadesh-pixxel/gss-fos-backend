import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { TScheduleRun } from "@/types/TScheduleRun";
import { useState } from "react";

const useSchedulerRuns = () => {
    const [data, setData] = useState<TScheduleRun[]>();
    const [loading, setLoading] = useState(false);

    const fetchScheduleRuns = async (props: { startTime: string, endTime: string }) => {
        try {
            setLoading(true);
            const res = await aps_api.get<TScheduleRun[]>(ENDPOINT.scheduleRuns(props.startTime, props.endTime));
            setData(res.data);
        } catch (err) {
            console.log("error");
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return {
        scheduleRuns: data,
        fetchScheduleRuns,
        loading,
    };
};


// export const scheduleRuns: TScheduleRun[] = [
//     {
//         start_time: "2025-02-22T08:00:00Z",
//         end_time: "2025-02-22T10:00:00Z",
//         scheduler_run_no: "SRN-001",
//         file_url: "https://example.com/file1.csv",
//     },
//     {
//         start_time: "2025-02-22T11:00:00Z",
//         end_time: "2025-02-22T13:00:00Z",
//         scheduler_run_no: "SRN-002",
//         file_url: "https://example.com/file2.csv",
//     },
//     {
//         start_time: "2025-02-22T14:00:00Z",
//         end_time: "2025-02-22T16:00:00Z",
//         scheduler_run_no: "SRN-003",
//         file_url: "https://example.com/file3.csv",
//     },
// ];


export default useSchedulerRuns;