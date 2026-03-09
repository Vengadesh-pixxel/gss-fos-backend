import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  CalendarClockIcon,
  ClockIcon,
  EllipsisVerticalIcon,
  LandPlotIcon,
  WandSparklesIcon,
} from "lucide-react";
import MenuOptions from "@/components/menu-options";
import { TTask } from "@/types/TTask";
import useConfirmation from "@/hooks/useConfirmation";
import { toast } from "react-toastify";
import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import {
  CREATE_OPPOURTUNITY_OPTIONS,
  RUN_SCHEDULER_OPTIONS,
} from "@/constants/global";
import { getTime } from "@/lib/utils";
import { TStrip } from "@/types/TStrip";
import { TOpportunity } from "@/types/TOpportunity";

type Props = {
  className?: string;
  selectedTasks?: TTask[];
  selectedStrips?: TStrip[];
  selectedOpportunity?: TOpportunity[];
  onRefresh: () => void;
};

const TaskActions = ({
  className,
  selectedTasks,
  selectedStrips,
  selectedOpportunity,
  onRefresh,
}: Props) => {
  const { withConfirmation } = useConfirmation();

  console.log("selectedStrips", selectedStrips);
  console.log("selectedTasks", selectedTasks);
  console.log("selectedOpportunity", selectedOpportunity);

  const createStrips = async () => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          aps_api.post(ENDPOINT.strips, {
            tasks_ids: selectedTasks?.map((task) => String(task.id)),
          }),
          {
            pending: "Please wait! Creating the strips...",
            success: "Strips Created Successfully!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to create strips?",
    });
  };

  const createOpportunity = async (hours: number) => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          aps_api.post(ENDPOINT.opportunity, {
            start_time: getTime(0),
            end_time: getTime(hours),
          }),
          {
            pending: "Please wait! Creating the opportunity...",
            success: "Opportunity Created Successfully!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to create opportunity?",
    });
  };

  const runSchedulerBySelectedOpp = async () => {
    withConfirmation({
      action: async () => {
        await toast.promise(
          aps_api.post(ENDPOINT.optimiser, {
            opp_list: selectedOpportunity,
          }),
          {
            pending: "Please wait! Creating a Schedule...",
            success: "Schedule Created Successfully!",
            error: "Something went wrong!",
          }
        );
        onRefresh();
      },
      title: "Are you sure you want to create a Schedule?",
    });
  };

  const options = [
    {
      label: "Create Strips",
      icon: <LandPlotIcon />,
      disabled: selectedTasks?.length === 0,
      onClick: () => createStrips(),
    },
    {
      label: "Create Opportunity",
      icon: <WandSparklesIcon />,
      subOptions: CREATE_OPPOURTUNITY_OPTIONS.map((item) => ({
        label: item.label,
        icon: <ClockIcon />,
        onClick: () => createOpportunity(item.value),
      })),
    },
    {
      label: "Create Schedule",
      icon: <CalendarClockIcon />,
      onClick: () => runSchedulerBySelectedOpp(),
    },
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

export default TaskActions;
