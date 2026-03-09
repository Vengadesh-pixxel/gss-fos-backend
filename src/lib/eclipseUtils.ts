import { TEvent, TSplitEvent } from "@/types/TEvent";
import { getUTCDate } from "./time-utils";

export function splitEvents(events: TEvent[]) {
    const res = [];
    for (let i = 0; i < events.length; i++) {
        const event = events[i];
        if (event.event_type === 'ECLIPSE') {
            res.push({
                event_sub_type: 'Entry',
                event_type: 'ECLIPSE',
                timestamp: event.start_time,
                sat: event.sat
            });
            res.push({
                event_sub_type: 'Exit',
                event_type: 'ECLIPSE',
                timestamp: event.end_time,
                sat: event.sat
            });
        } else {
            res.push({
                event_sub_type: 'AOS',
                event_type: 'GS PASS',
                timestamp: event.aos,
                pass: event,
                sat: event.sat
            });
            res.push({
                event_sub_type: 'LOS',
                event_type: 'GS PASS',
                timestamp: event.los,
                pass: event,
                sat: event.sat
            });
        }
    }
    return res.toSorted((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
}


export function getRecentEventList(events: TSplitEvent[]) {

    let res: TSplitEvent[] = []

    for (let i = 0; i < events.length; i++) {
        const event = events[i]
        const now = getUTCDate();
        if (getUTCDate(event.timestamp) > now) {
            // for (let j = i - 1; j >= i - 3; j--) {
            //     if (j < 0) break;
            //     res.push(events[j]);
            // }
            // res.reverse()
            // for (let j = i; j <= i + 3; j++) {
            //     res.push(events[j]);
            // }
            // return res;
            res.push(event);
        }
    }
    return res;
}

