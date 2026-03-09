"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

export type TOption = {
  label: string;
  value: string;
};

export type SelectProps = {
  options: TOption[];
  label?: string;
  selectedOption?: TOption;
  onSelectChange?: (options?: TOption) => void;
  className?: string;
  hideClear?: boolean;
};

const Select = ({
  label,
  options,
  selectedOption,
  className,
  hideClear,
  onSelectChange,
}: SelectProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={"outline"} className={cn("justify-start", className)}>
          {label ? `${label}:` : ""}
          {!selectedOption ? (
            <p className="text-xs ml-2 text-slate-400"> Nothing Selected</p>
          ) : (
            <div className="flex gap-1 items-center text-sm">
              {
                <span className="px-2 py-1 rounded-full bg-slate-200 text-xs">
                  {selectedOption.label}
                </span>
              }
            </div>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel className="w-full flex items-center py-1">
          Choose
          {!hideClear && (
            <Button
              variant={"destructive"}
              size={"sm"}
              className="ml-auto text-xs h-7"
              onClick={() => onSelectChange?.()}
            >
              Clear
            </Button>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {options.map((opt) => (
          <DropdownMenuCheckboxItem
            key={opt.label}
            checked={Boolean(opt.label === selectedOption?.label)}
            onCheckedChange={(checked) => {
              if (checked) {
                onSelectChange?.(opt);
              } else {
                onSelectChange?.();
              }
            }}
          >
            {opt.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default Select;
