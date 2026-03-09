export type TAPSCoreRun = {
  id: string;
  sats: string[];
  status: string;

  start_timestamp: string;
  end_timestamp: string;
  horizon_start: string;
  horizon_end: string;

  // input_opportunity_key: string;
  // input_pass_key: string;
  // input_eclipse_key: string;
  // input_config_key: string;

  // output_opportunity_key: string;
  // output_readout_key: string;
  // output_downlink_key: string;
  // output_zip_key: string;

  aps_core_start_timestamp: string;
  aps_core_end_timestamp: string;
};
