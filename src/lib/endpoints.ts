import { TTask2 } from "@/types/TTaskV2";

export const ENDPOINT = {
  runs: "/runs",
  passes: `/passes`,
  bookPass: "/book_pass",
  refinePass: "/refine-pass",
  cancelPass: "/cancel-pass",
  allEvents: '/all-events',
  createJiraTickets: '/jira-tickets',
  syncLeafSpace: '/sync-leafspace-passes',
  strips: '/strips',
  opportunity: '/opportunity',
  optimiser: '/create_run_from_selected_opportunities',
  finePlan: '/fine_plan',
  downloadSchedulerFile: (object_key: string) => `download_optimiser_file/${object_key}`,
  downloadGSPassesFile: (object_key: string) => `download_gs_passes_file/${object_key}`,
  downloadOppFile: (object_key: string) => `download_opp_file/${object_key}`,
  downloadFinePlanFile: (object_key: string) => `download_fine_plan_file/${object_key}`,
  downloadSchedulerOppOutputFile: (object_key: string) => `download_scheduler_output_file/${object_key}`,
  scheduleRuns: (start_time: string, end_time: string) => `/optimiser/${start_time}/${end_time}`,
  tasks: (start_date: string, end_date: string) => `/tasks/${start_date}/${end_date}`,
  downloadPostPassReport: (pass_id: string, file_type?: string) => `/download-post-pass-report/${pass_id}/${file_type}`,
  syncKsatPasses: (start_time: string, end_time: string) => `/sync-ksat-passes/${start_time}/${end_time}`,
  syncTcaMaxElev: (start_time: string, end_time: string) => `/sync-tca-max-elevetaion/${start_time}/${end_time}`,
  // assignPassNumber: (seconds: number) => `/assign-pass-no/${seconds}`,
  uploadFdsProducts: (sat: string) => `/upload_fds_products/${sat}`,
  markRunOperation: (runId: string) => `/mark-run-opr/${runId}`,
  triggerPvBasedOd: (sat: string, source: string) =>
    `/trigger-pv-based-od/${sat}/${source}`,
  triggerLeop: (sat: string, launch_vehicle: string, file_type: string) =>
    `/trigger-leop/${sat}/${launch_vehicle}/${file_type}`,
  storePostPassReport: (start_time: string, end_time: string) => `/store-postpass-report/${start_time}/${end_time}`,
  runScheduler: '/run_scheduler',
  createRunFromOppFile: '/create_run_from_opp_file',
  syncKsatPassesModified: (start_time: string, end_time: string) => `/sync-ksat-contacts/${start_time}/${end_time}`,
  downloadSchedulerDownlinkPassFile: (object_key: string) => `download_scheduler_downlink_file/${object_key}`,
  downloadSchedulerReadoutFile: (object_key: string) => `download_scheduler_readout_file/${object_key}`,
  update_task_name: '/update_task_name',
  assignPassNo: '/passes/assign-pass-no',
  editTask: (id: string, attr: string) => `/tasks/${id}/${attr}`,
  fetchCaptures: '/captures/ui',
  // fetchTasks: (start_time: string, end_time: string) => `/tasks/detailed?start_date=${start_time}&end_date=${end_time}`,
  editCapture: (id: string, attr: string) => `/captures/${id}/${attr}`,
  fetchAvailableOpportunities: ({
    satIds,
    start_time,
    end_time,
  }: {
    satIds: string[];
    start_time: string;
    end_time: string;
  }) =>
    `/opportunities/detailed-csv?sats=${satIds.join(",")}&start_time=${start_time}&end_time=${end_time}`,
  leafspaceCandidate: '/get-leafspace-candidates',
  bookLeafspaceCandidate: '/book-leafspace-candidates',
  fetchTasks: '/tasks/ui',
  fetchApsCoreRun: '/aps-core-runs:fetch-by-time-range',
  getInputOpportunity: (id: string) => `aps-core-run/input-opportunity?id=${id}`,
  getInputPass: (id: string) => `aps-core-run/input-pass?id=${id}`,
  getInputEclipse: (id: string) => `aps-core-run/input-eclipse?id=${id}`,
  getInputConfig: (id: string) => `aps-core-run/input-config?id=${id}`,
  getOutputOpportunity: (id: string) => `aps-core-run/output-opportunity?id=${id}`,
  getOutputReadout: (id: string) => `aps-core-run/output-readout?id=${id}`,
  getOutputDownlink: (id: string) => `aps-core-run/output-downlink?id=${id}`,
  getOutputZip: (id: string) => `aps-core-run/output-zip?id=${id}`,
  updateEvents: (sat: string) => `update-events/${sat}`,
  refinePasses: "/passes/refine",
  syncOptimiser: "/optimiser/run-sync"
  

};
