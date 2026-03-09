import React, { JSX } from "react";
import { Input } from "./ui/input";
import { getUTCDate } from "@/lib/time-utils";

type Props = JSX.IntrinsicElements["input"] & {
  date?: string;
  onDateChange?: (date: string) => void;
};

const DatePicker = ({ date, type, onDateChange, ...rest }: Props) => {
  return (
    <Input
      type={type || "datetime-local"}
      value={date?.replace("Z", "")}
      onChange={(e) => {
        if (type === "date") {
          onDateChange?.(e.target.value);
        } else {
          onDateChange?.(getUTCDate(e.target.value + "Z").toISOString());
        }
      }}
      {...rest}
    />
  );
};

export default DatePicker;
