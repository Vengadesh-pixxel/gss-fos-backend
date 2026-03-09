export type TCapture = {
    id: number;
    image_id: string;
    image_type: string;
    start_time: string;
    exposure: number;
    roll_angle: string;
    sat: string;
    trigger_interval: number;
    no_of_tilestrips: number;
    bandset_sensor1: number[];
    bandset_sensor2: number[];
    bandset_sensor3: number[];
    bandset_sensor4: number[];
    bandset_thumbnail_sensor1: number[];
    bandset_thumbnail_sensor2: number[];
    bandset_thumbnail_sensor3: number[];
    bandset_thumbnail_sensor4: number[];
    nccm1_enabled: boolean;
    nccm2_enabled: boolean;
    nccm3_enabled: boolean;
    nccm4_enabled: boolean;
  };

export type TCaptureResponse = {
    strip_id: string;
    capture: TCapture;
}