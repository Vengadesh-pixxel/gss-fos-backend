import { KSAT_POST_PASS, LEAFSPACE_POST_PASS } from "@/constants/global";
import { getUTCDate } from "./time-utils";

export function getPassTimeStatus(aos: string, los: string) {
    try {
      const now = getUTCDate();
      const aosDate = getUTCDate(aos);
      const losDate = getUTCDate(los);
  
      if (aosDate > now) {
        return "future";
      } else if (losDate > now) {
        return "ongoing";
      } else {
        return "past";
      }
    } catch (err) {
      return '';
    }
  }


export function getPostPassDownloadOptions(provider?: string) {

  switch (provider) {
    case "KSAT":
      return KSAT_POST_PASS;
    case "LEAFSPACE":
      return LEAFSPACE_POST_PASS;
    default:
      return []
  }
}
  