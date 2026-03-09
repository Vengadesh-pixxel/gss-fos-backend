export type TScheduleRun = {
  id: string;
  horizon_start_time: string;
  horizon_end_time: string;
  passes_object_key: string;
  opp_object_key: string;
  output_object_key: string;
  opp_output_object_key: Record<string, string>;
  downlink_output_object_key: Record<string, string>;
  readout_file_object_key: Record<string, string>;
  status: any;
  run_start_time: string;
  run_end_time: string;
};
