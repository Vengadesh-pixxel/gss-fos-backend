"use client";

import Countdown from "@/components/countdown";
import Clocks from "@/components/clocks";
import OtherClocks from "@/components/other-clocks-vertical";

const REFRESH_IN_SEC = 10 * 60;

const CommonClocksAndRefresh = () => {
  return (
    <div className="w-full flex items-center justify-between px-1 py-1 bg-white rounded shadow border">
      <div className="p-3 rounded-md shadow border absolute top-2 bg-white">
        <div className="text-slate-600 text-[1vw] flex gap-1 items-center">
          Refresh in <Countdown text=" " timeInSec={REFRESH_IN_SEC} />
        </div>
      </div>

      {/* Main Clock in Center */}
      <div className="flex-1 flex justify-center">
        <Clocks className="text-center" />
      </div>

      {/* Other Clocks on Right */}
      <div className="ml-4">
        <OtherClocks />
      </div>
    </div>
  );
};

export default CommonClocksAndRefresh;
export const REFRESH_IN_SEC_GLOBAL = REFRESH_IN_SEC;
