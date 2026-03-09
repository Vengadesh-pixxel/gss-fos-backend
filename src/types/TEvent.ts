import { TPass, TPassStatus } from "./TPass";

export type TSplitEvent = {
    event_type: string;
    timestamp: string;
    timestamp_new?: string;
    event_sub_type: string;
    status?: TPassStatus;
    pass?: GroundStationPass;
    max_elevation?: string;
    duration?: string;
    sat?: string;
}

export type EclipseEvent = {
    sat: string;
    start_time: string;
    end_time: string;
    event_type: "ECLIPSE";
};

export type GroundStationPass = TPass & {
    event_type: "GS_Pass";
};

export type TEvent = EclipseEvent | GroundStationPass;
