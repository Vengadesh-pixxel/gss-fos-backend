export type TPass = {
  sat: string;
  aos: string;
  aos_new: string;
  los: string;
  los_new: string;
  gs_id: string;
  provider: string;
  buttons?: {
    book: boolean;
    refine: boolean;
    cancel: boolean;
    action: boolean;
  };
  jira_id: string;
  jira_link: string;
  status: TPassStatus;
  duration: string;
  pass_id: string;
  pass_no: string;
  tca: string;
  max_elevation: string;
  type?: string;
  provider_id?: string;
  antenna?: string;
  provider_output?: Record<string, any>
  report?: {
    TEXT?: string;
    JSON?: string;
    FFT?: string;
    TRAJECTORY?:  string;
  }
};

export type TPassStatus = "AVAILABLE" | "BOOKED" | "CANCELLED";
