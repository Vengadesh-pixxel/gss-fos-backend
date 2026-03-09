import React, { JSX, useState } from "react";
import { Input } from "./ui/input";

type Props = JSX.IntrinsicElements["input"] & {
  onEnter: (value: string) => void;
};

const EditInputCell = ({ onEnter, value, ...props }: Props) => {
  const [localValue, setLocalValue] = useState(String(value));
  return (
    <Input
      {...props}
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}
      onKeyDown={(e: any) => {
        if (e.key === "Enter") {
          onEnter(localValue);
        }
      }}
    />
  );
};

export default EditInputCell;
