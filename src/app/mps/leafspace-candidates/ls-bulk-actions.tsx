import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { EllipsisVerticalIcon, LucideTicketCheck } from "lucide-react";
import { toast } from "react-toastify";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import useConfirmation from "@/hooks/useConfirmation";
import MenuOptions from "@/components/menu-options";
import { TLeafSpacePassageCandidate } from "@/types/TLeafspaceCandidate";

type Props = {
  className?: string;
  selectedPasses?: TLeafSpacePassageCandidate[];
  onRefresh: () => void;
};

const LSTableBulkActions = ({
  className,
  selectedPasses,
  onRefresh,
}: Props) => {
  const { withConfirmation } = useConfirmation();

  const book48h = async () => {
    withConfirmation({
      action: async () => {
        const passageIds = selectedPasses?.map(
          (pass) => pass.passage_candidate_id
        );

        await toast.promise(
          api.post(ENDPOINT.bookLeafspaceCandidate, passageIds),
          {
            pending: "Please wait! Booking...",
            success: "Booked successfully!",
            error: "Something went wrong!",
          }
        );

        onRefresh();
      },
      title: "Are you sure you want to book these LeafSpace passes?",
    });
  };

  const options = [
    {
      label: "Book - onDemand48h",
      icon: <LucideTicketCheck />,
      disabled: selectedPasses?.length === 0,
      onClick: () => book48h(),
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

export default LSTableBulkActions;
