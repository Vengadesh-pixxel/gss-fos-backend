import React, { useState } from "react";
import Select, { SelectProps } from "./select";
import { TOption } from "./multi-select";

type Props = SelectProps & {
  onSelect: (option?: TOption) => void;
};

const EditSelectCell = ({
  onSelect,
  selectedOption,
  onSelectChange,
  ...props
}: Props) => {
  const [localValue, setLocalValue] = useState(selectedOption);
  return (
    <Select
      hideClear
      selectedOption={localValue}
      onSelectChange={(option) => {
        setLocalValue(option);
        onSelect(option);
      }}
      {...props}
    />
  );
};

export default EditSelectCell;
