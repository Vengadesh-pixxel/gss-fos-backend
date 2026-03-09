import { TStrip } from "./TStrip";

export type TTask = {
  id: string;
  aoi: string;
  capture_start: string;
  capture_end: string;
  delivery_type: string;
  max_cloud_cover: number;
  max_slew: number;
  global_priority: number;
  emergency_flag: boolean;
  is_tesellated: boolean;
  orderdesk_id: string;
  task_name: string;
};
