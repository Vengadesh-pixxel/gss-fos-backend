import { TPassStatus } from "@/types/TPass";

export const SAT_LIST = ["FF01", "FF02", "FF03", "FFLY01", "FFLY02", "FFLY03"];

export const COMMAND_INTENTION_LIST = [
  { label: "True", value: "True" },
  { label: "False", value: "False" },
];

export const COMMAND_SENT_LIST = [
  { label: "True", value: "True" },
  { label: "False", value: "False" },
];

export const APS_TASK_PROVIDER_TYPE = [
  { label: "OREDERDESK", value: "ORDERDESK" },
  { label: "IPR", value: "IPR" },
];

export const WORK_FLOW_LIST = [
  { label: "Post Launch", value: "PostLaunch" },
  { label: "Pre Launch", value: "PreLaunch" },
  { label: "Pv Based Od", value: "PvBasedOd" },
];

export const ADD_RUN_WORKFLOW = [
  { label: "LEOP", value: "leop" },
  { label: "PV Based Od", value: "pv-based-od" },
];

export const LAUNCH_VEHICLE = [
  { label: "Falcon 9", value: "FALCON_9" },
  { label: "PSLV", value: "PSLV" },
];

export const LAUNCH_FILE = [
  { label: "Post Launch", value: "POSTLAUNCH" },
  { label: "Pre Launch", value: "PRELAUNCH" },
];

export const PV_BASED_OD_SOURCE = [
  { label: "GPS1", value: "GPS1" },
  { label: "GPS2", value: "GPS2" },
];

export const PASSES_STATUS: TPassStatus[] = [
  "AVAILABLE",
  "BOOKED",
  "CANCELLED",
];

export const QUERY_KEY = {
  START_TIME: "startDate",
  END_TIME: "endDate",
  SAT: "sat",
  STATUS: "status",
  COMMAND_INTENTION_LIST: "command_intention_list",
  COMMAND_SENT_LIST: "command_sent_list",
  PROVIDER_TYPE: "provider_type"
}

export const PASS_BOOKING_TYPES = [
  { label: "S", value: "S_UP_DOWN", antenna_type: '' },
  { label: "SX (Akash)", value: "S_UP_DOWN_X_AKASH_DOWN", antenna_type: '' },
  { label: "SX (Enduro)", value: "S_UP_DOWN_X_ENDUROSAT_DOWN", antenna_type: '' },
  { label: "X (Akash)", value: "X_AKASH_DOWN", antenna_type: '' },
  { label: "X (Enduro)", value: "X_ENDUROSAT_DOWN", antenna_type: '' },
]

export const PASS_BOOKING_TYPES_NOR01_SG245 = [
  { label: "S - SG245", value: "S_UP_DOWN", antenna_type: 'SG245' },
  { label: "SX (Akash) - SG245", value: "S_UP_DOWN_X_AKASH_DOWN", antenna_type: 'SG245' },
  { label: "SX (Enduro) - SG245", value: "S_UP_DOWN_X_ENDUROSAT_DOWN", antenna_type: 'SG245' },
  { label: "X (Akash) - SG245", value: "X_AKASH_DOWN", antenna_type: 'SG245' },
  { label: "X (Enduro) - SG245", value: "X_ENDUROSAT_DOWN", antenna_type: 'SG245' },
]

export const GROUND_STATION_IDS = {
  NOR01: {
    id: 'NOR01',
    location: 'Svalbard, Norway',
    bookingTypes: PASS_BOOKING_TYPES_NOR01_SG245,
    antennaName: 'SG245',
  }
}

export const SYNC_KSAT_PASSES_OPTIONS = [
  { label: "For next 24 hours", value: 24 },
  { label: "For next 48 hours", value: 48 },
  { label: "For next 120 hours", value: 120 }
];

export const ASSIGN_PASSES_OPTIONS = [
  { label: "For last 72 hours", value: -72 },
  { label: "For next 24 hours", value: 24 },
  { label: "For next 48 hours", value: 48 },
  { label: "For next 3 days", value: 72 },
  { label: "For next 4 days", value: 96 },
  { label: "For next 5 days", value: 120 },
  { label: "For next 7 days", value: 168 },
];

export const SYNC_TCA_AND_MAX_ELEVATION_OPTIONS = [
  { label: "For next 24 hours", value: 24 },
  { label: "For next 48 hours", value: 48 },
  { label: "For next 3 days", value: 72 },
  { label: "For next 4 days", value: 96 },
  { label: "For next 5 days", value: 120 },
  { label: "For next 7 days", value: 168 },
];

export const STORE_POST_PASS_REPORT_OPTIONS = [
  { label: "For last 3 hours", value: 3 },
  { label: "For last 6 hours", value: 6 },
  { label: "For last 24 hours", value: 24 },
  { label: "For last 2 days", value: 48 },
  { label: "For last 7 days", value: 168 },
]

export const KSAT_POST_PASS = [
  { label: "Text", value: 'TEXT' },
  { label: "Json", value: 'JSON' },
]

export const LEAFSPACE_POST_PASS = [
  { label: "FFT", value: 'FFT' },
  { label: "TRAJECTORY", value: 'TRAJECTORY' },
]

export const CREATE_OPPOURTUNITY_OPTIONS = [
  { label: "For next 12 hours", value: 12 },
  { label: "For next 24 hours", value: 24 },
  { label: "For next 48 hours", value: 48 },
  { label: "For next 72 hours", value: 72 },
  { label: "For next 96 hours", value: 96 },
];

export const RUN_SCHEDULER_OPTIONS = [
  { label: "For next 12 hours", value: 12 },
  { label: "For next 24 hours", value: 24 },
  { label: "For next 48 hours", value: 48 },
  { label: "For next 72 hours", value: 72 },
  { label: "For next 96 hours", value: 96 },
];

export const FDS_EVENTS_OPTIONS = [
  { label: "FF01", value: "FF01" },
  { label: "FF02", value: "FF02" },
  { label: "FF03", value: "FF03" },
  { label: "FFLY01", value: "FFLY01" },
  { label: "FFLY02", value: "FFLY02" },
  { label: "FFLY03", value: "FFLY03" },
];

export const REFINE_PASSES_OPTIONS = [
  { label: "FF01", value: "FF01" },
  { label: "FF02", value: "FF02" },
  { label: "FF03", value: "FF03" },
  { label: "FFLY01", value: "FFLY01" },
  { label: "FFLY02", value: "FFLY02" },
  { label: "FFLY03", value: "FFLY03" },
];
