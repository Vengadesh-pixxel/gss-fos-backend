"use client";

import React, { ComponentProps, useState } from "react";
import Select, { SelectProps } from "./select";
import MultiSelect, { MultiSelectProps } from "./multi-select";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";
import { Loader2Icon } from "lucide-react";
import DatePicker from "./date-picker";

type TSelectControl = SelectProps & {
  control: "select";
};

type TMultiSelectControl = MultiSelectProps & {
  control: "multi-select";
};

type TInputControl = ComponentProps<typeof Input> & {
  control: "input";
};
type TDateTimeControl = ComponentProps<typeof DatePicker> & {
  control: "datetime";
};

export type TControl = (
  | TDateTimeControl
  | TSelectControl
  | TMultiSelectControl
  | TInputControl
) & {
  label?: string;
  required?: boolean;
};

type Props = {
  onSubmit?: () => void;
  config: Array<TControl>;
  className?: string;
  isSubmitting?: boolean;
  disableSubmission?: boolean;
};

const FormBuilder = ({
  config,
  className,
  isSubmitting,
  disableSubmission,
  onSubmit,
}: Props) => {
  const getControl = ({ control, ...item }: TControl) => {
    switch (control) {
      case "input":
        return <Input {...(item as ComponentProps<typeof Input>)} />;
      case "multi-select":
        return <MultiSelect {...(item as MultiSelectProps)} />;
      case "select":
        return <Select {...(item as SelectProps)} />;
      case "datetime":
        return <DatePicker {...(item as ComponentProps<typeof DatePicker>)} />;
    }
  };
  return (
    <form
      className={cn("grid grid-cols-2 gap-4 w-full h-full m-auto", className)}
    >
      {config.map((item, index) => (
        <fieldset key={index}>
          {item.label && (
            <label className="text-sm">
              {item.label}
              {item.required && (
                <span className="text-red-500 text-base">*</span>
              )}
            </label>
          )}
          {getControl(item)}
        </fieldset>
      ))}
      <Button
        disabled={disableSubmission || isSubmitting}
        className="col-span-2 w-fit ml-auto mt-auto"
        onClick={(e) => {
          e.preventDefault();
          onSubmit?.();
        }}
      >
        {isSubmitting && <Loader2Icon className="w-4 h-4 animate-spin" />}
        Submit
      </Button>
    </form>
  );
};

export default FormBuilder;
