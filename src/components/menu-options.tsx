import React from "react";
import {
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
} from "@/components/ui/dropdown-menu";

export type TMenuOption = {
  label: string;
  value?: string | number;
  icon?: React.ReactNode;
  disabled?: boolean;
  onClick?: () => Promise<void>;
  subOptions?: TMenuOption[];
};

type Props = {
  options: TMenuOption[];
};

const MenuOptions = ({ options }: Props) => {
  return (
    <>
      {options.map((option) =>
        option.subOptions ? (
          <DropdownMenuSub key={option.label}>
            <DropdownMenuSubTrigger disabled={option.disabled}>
              {option.icon} {option.label}
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent className="w-[200px]">
                {option.subOptions.map((subOption) => (
                  <DropdownMenuItem
                    key={subOption.label}
                    onClick={subOption.onClick}
                  >
                    {subOption.icon}
                    <span>{subOption.label}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        ) : (
          <DropdownMenuItem
            key={option.label}
            disabled={option.disabled}
            onClick={option.onClick}
          >
            {option.icon} {option.label}
          </DropdownMenuItem>
        )
      )}
    </>
  );
};

export default MenuOptions;
