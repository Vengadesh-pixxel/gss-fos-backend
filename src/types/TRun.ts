export type TRunStatus = "PENDING" | "FAILED" | "SUCCESS";

export type TRun = {
  runId: string;
  status: TRunStatus;
  created_at: string;
  sat: string;
  type: string;
  files: {
    eph: TFile[];
    events: TFile[];
    tle: TFile[];
    report: TFile[];
  };
};

export type TRunVersion = Omit<TRun, "status"> & {
  version: string;
  releasedAt: string;
};

export type TFile = {
  name: string;
  downloadURL: string;
  fileName: string;
};

// const r = {
//   eph: [
//     { name: "EPH_{id}", downloadURL: "download-gs-events/{id}", fileName: "" },
//     { name: "EPH_{id}", downloadURL: "download-gs-events/{id}" },
//     { name: "EPH_{id}", downloadURL: "download-gs-events/{id}" },
//   ],
//   gsEvents: [
//     { name: "GS_EVENTS_{id}", downloadURL: "download-gs-events/{id}" },
//     { name: "GS_EVENTS_{id}", downloadURL: "download-gs-events/{id}" },
//     { name: "GS_EVENTS_{id}", downloadURL: "download-gs-events/{id}" },
//   ],
// };

("/runs/<run_id>/download/gsEvents");

("download-gs-events/{id}");

("/download-file/{file_type}/{id}");
