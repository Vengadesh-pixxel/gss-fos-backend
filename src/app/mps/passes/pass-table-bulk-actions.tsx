import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  ArrowBigUpDash,
  CalendarSync,
  CalendarSyncIcon,
  ClockIcon,
  CloudUploadIcon,
  DownloadCloudIcon,
  EllipsisVerticalIcon,
  Hash,
  MergeIcon,
  MinusIcon,
  RadioIcon,
  RefreshCcwIcon,
  RefreshCwOffIcon,
  TagsIcon,
  TicketCheckIcon,
  XIcon,
} from "lucide-react";
import { TPass } from "@/types/TPass";
import { toast } from "react-toastify";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import useConfirmation from "@/hooks/useConfirmation";
import {
  ASSIGN_PASSES_OPTIONS,
  FDS_EVENTS_OPTIONS,
  GROUND_STATION_IDS,
  PASS_BOOKING_TYPES,
  REFINE_PASSES_OPTIONS,
  SAT_LIST,
  STORE_POST_PASS_REPORT_OPTIONS,
  SYNC_KSAT_PASSES_OPTIONS,
  SYNC_TCA_AND_MAX_ELEVATION_OPTIONS,
} from "@/constants/global";
import MenuOptions from "@/components/menu-options";
import { downloadFile, getTime } from "@/lib/utils";
import { hoursToSeconds } from "@/lib/time-utils";
import { getPostPassDownloadOptions } from "@/lib/pass-utils";

type Props = {
  className?: string;
  selectedPasses?: TPass[];
  onRefresh: () => void;
};

const PassTableBulkActions = ({
  className,
  selectedPasses,
  onRefresh,
}: Props) => {
  const { withConfirmation } = useConfirmation();

  const isNOR01List = selectedPasses?.every(
    (p) => p.gs_id === GROUND_STATION_IDS.NOR01.id
  );

  const passBookingTypeList = isNOR01List
    ? PASS_BOOKING_TYPES.concat(GROUND_STATION_IDS.NOR01.bookingTypes)
    : PASS_BOOKING_TYPES;

  const bookBulkPass = async (pass_type: string, antenna_type?: string) => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.bookPass, {
            passes: selectedPasses,
            pass_type: pass_type,
            antenna_type: antenna_type,
          }),
          {
            pending: "Please wait! Booking the pass...",
            success: "Booked Successfully!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to book bulk passes?",
    });
  };

  const cancelBulkPass = async () => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.cancelPass, {
            data: selectedPasses?.map((p) => ({
              pass_id: p.pass_id,
              provider_id: p.provider_id,
              provider: p.provider,
            })),
          }),
          {
            pending: "Please wait! Cancelling the passes...",
            success: "Cancelled Successfully!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to cancel bulk passes?",
    });
  };

  const refineBulkPass = async () => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.refinePass, {
            data: selectedPasses?.map((p) => ({
              pass_id: p.pass_id,
              provider: p.provider,
              provider_id: p.provider_id,
              gs_id: p.gs_id,
              sat: p.sat,
              aos_new: p.aos_new,
              los_new: p.los_new,
              type: p.type,
              antenna: p.antenna,
              mission_profile: p.provider_output?.["mission_profile_type"],
            })),
          }),
          {
            pending: "Please wait! Refining the passes...",
            success: "Passes Refined Successfully!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to refine passes in bulk?",
    });
  };

  const assignPassNumber = async (hours: number) => {
    const now = getTime(0);
    const timeShift = getTime(hours);

    const payload = {
      sats: SAT_LIST,
      start: hours > 0 ? now : timeShift,
      end: hours > 0 ? timeShift : now,
    };

    withConfirmation({
      action: async () => {
        await toast.promise(api.post(ENDPOINT.assignPassNo, payload), {
          pending: "Please wait! Assigning Pass Number",
          success: "Pass No Assigned Successfully!!",
          error: "Something went wrong!",
        });
        onRefresh();
      },
      title: "Are you sure you want to assign pass no?",
    });
  };

  const createJiraTickets = async () => {
    let pass_id = selectedPasses?.map((p) => p.pass_id);
    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.createJiraTickets, {
            pass_ids: pass_id,
          }),
          {
            pending: "Please wait! Creating jira tickets...",
            success: "Jira Tickets Created Successfully!!!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to create Jira Tickets?",
    });
  };

  const syncLeafSpacePasses = async () => {
    withConfirmation({
      action: async () => {
        await toast.promise(api.post(ENDPOINT.syncLeafSpace), {
          pending: "Please wait! Syncing LeafSpace Passes...",
          success: "LeafSpace Passes Synced Successfully!!!",
          error: "Something went wrong!",
        });
        onRefresh();
      },
      title: "Are you sure you want to sync LeafSpace Passes?",
    });
  };

  const syncKsatPasses = async (hours: number) => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.syncKsatPassesModified(getTime(0), getTime(hours))),
          {
            pending: "Please wait! Syncing KSAT Passes...",
            success: "KSAT Passes Synced Successfully!!!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to sync KSAT Passes?",
    });
  };

  const syncTcaMaxEle = async (hours: number) => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.syncTcaMaxElev(getTime(0), getTime(hours))),
          {
            pending: "Please wait! Syncing Tca and Max Elevation...",
            success: "Tca and Max Elevation Synced Successfully!!!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to sync TCA and Max Elevation?",
    });
  };

  const storePostPassReport = async (hours: number) => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.storePostPassReport(getTime(-hours), getTime(0))),
          {
            pending: "Please wait! Storing Post Pass Reports in S3...",
            success: "Post Pass Reports Stored Successfully!!!",
            error: "Something went wrong!",
          }
        );
      },
      title: "Are you sure you want to store Post Pass Reports?",
    });
  };

  const downloadPostPassReport = async (passId?: string, fileType?: string) => {
    if (!passId) return;

    downloadFile(
      ENDPOINT.downloadPostPassReport(passId, fileType),
      `${passId}-${fileType}` // TODO: replace with pass no.
    );
  };

  const refinePasses = async (sat: string) => {

    const payload = {
      sats: [sat],
      start: getTime(2),
      end: getTime(26),
    };


    withConfirmation({
      action: async () => {
        await toast.promise(
          api.post(ENDPOINT.refinePasses, payload),
          {
            pending: "Please wait! Refining Passes...",
            success: "Passes refined Successfully!!!",
            error: "Something went wrong!",
          }
        );
      },
      title: "Are you sure you want to refine Passes?",
    });
  };

  const updateEvents = async (sat: string) => {
    withConfirmation({
      action: async () => {
        await toast.promise(api.post(ENDPOINT.updateEvents(sat)), {
          pending: "Please wait! Events are updating...",
          success: `Events updated for ${sat} Successfully!!!`,
          error: "Something went wrong!",
        });
      },
      title: "Are you sure you want to update events?",
    });
  };

  const options = [
    // {
    //   label: "Bulk Booking",
    //   icon: <TicketCheckIcon />,
    //   disabled: selectedPasses?.length === 0,
    //   subOptions: passBookingTypeList.map((item) => ({
    //     label: item.label,
    //     icon: <RadioIcon />,
    //     onClick: () => bookBulkPass(item.value, item.antenna_type),
    //   })),
    // },
    // {
    //   label: "Bulk Cancel",
    //   icon: <XIcon />,
    //   disabled: selectedPasses?.length === 0,
    //   onClick: () => cancelBulkPass(),
    // },
    // {
    //   label: "Bulk Refine",
    //   icon: <MinusIcon />,
    //   disabled: selectedPasses?.length === 0,
    //   onClick: () => refineBulkPass(),
    // },
    {
      label: "Create/Update Jira Tickets",
      icon: <TagsIcon />,
      disabled: selectedPasses?.length === 0,
      onClick: () => createJiraTickets(),
    },
    {
      label: "Assign Pass No",
      icon: <Hash />,
      subOptions: ASSIGN_PASSES_OPTIONS.map((item) => ({
        label: item.label,
        icon: <ClockIcon />,
        onClick: () => assignPassNumber(item.value),
      })),
    },
    // {
    //   label: "Sync KSAT Passes",
    //   icon: <RefreshCcwIcon />,
    //   subOptions: SYNC_KSAT_PASSES_OPTIONS.map((item) => ({
    //     label: item.label,
    //     icon: <ClockIcon />,
    //     onClick: () => syncKsatPasses(item.value),
    //   })),
    // },
    {
      label: "Sync KSAT Passes v2",
      icon: <RefreshCcwIcon />,
      subOptions: SYNC_KSAT_PASSES_OPTIONS.map((item) => ({
        label: item.label,
        icon: <ClockIcon />,
        onClick: () => syncKsatPasses(item.value),
      })),
    },
    {
      label: "Sync Leafspace Passes",
      icon: <CalendarSyncIcon />,
      onClick: () => syncLeafSpacePasses(),
    },
    {
      label: "Sync TCA and Max Elevation",
      icon: <MergeIcon />,
      subOptions: SYNC_TCA_AND_MAX_ELEVATION_OPTIONS.map((item) => ({
        label: item.label,
        icon: <ClockIcon />,
        onClick: () => syncTcaMaxEle(item.value),
      })),
    },
    {
      label: "Store Post Pass Report",
      icon: <CloudUploadIcon />,
      subOptions: STORE_POST_PASS_REPORT_OPTIONS.map((item) => ({
        label: item.label,
        icon: <ClockIcon />,
        onClick: () => storePostPassReport(item.value),
      })),
    },
    {
      label: "Refine Passes",
      icon: <CalendarSync />,
      subOptions: REFINE_PASSES_OPTIONS.map((item) => ({
        label: item.label,
        icon: <ClockIcon />,
        onClick: () => refinePasses(item.value),
      })),
    },
    {
      label: "Update FDS Events",
      icon: <ArrowBigUpDash />,
      subOptions: FDS_EVENTS_OPTIONS.map((item) => ({
        label: item.label,
        icon: <ClockIcon />,
        onClick: () => updateEvents(item.value),
      })),
    },
    // {
    //   label: "Download PostPass Report",
    //   icon: <DownloadCloudIcon />,
    //   disabled: selectedPasses?.length !== 1,
    //   subOptions: getPostPassDownloadOptions(selectedPasses?.[0]?.provider).map(
    //     (item) => ({
    //       label: item.label,
    //       icon: <RadioIcon />,
    //       onClick: () =>
    //         downloadPostPassReport(selectedPasses?.[0]?.pass_id, item.value),
    //     })
    //   ),
    // },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"outline"} className={className}>
          Actions
          <EllipsisVerticalIcon />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="bottom" align="end" className="w-[250px]">
        <MenuOptions options={options} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default PassTableBulkActions;
