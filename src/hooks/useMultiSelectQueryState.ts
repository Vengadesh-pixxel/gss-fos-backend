import { TOption } from "@/components/multi-select";
import { useEffect } from "react";
import { useQueryState } from "nuqs";

type Props = {
  query: string;
  options: TOption[];
  defaultValue?: TOption[];
};

const useMultiSelectQueryState = ({
  query,
  options,
  defaultValue,
}: Props): [TOption[], (value: TOption[]) => void] => {
  const [queryValue, setQueryValue] = useQueryState(query)

  const value =
    queryValue
      ?.split(",")
      .map(
        (item) =>
          options.find((opt) => opt.value === item) || {
            label: item,
            value: item,
          }
      ) || [];

  const setValue = (value: TOption[]) => {
    if (value.length === 0) {
      setQueryValue(null);
    } else {
      setQueryValue(value.map((item) => item.value).join(","));
    }
  };

  useEffect(() => {
    if (!value.length && defaultValue) {
      setValue(defaultValue);
    }
  }, [value, defaultValue, setValue]);

  return [value, setValue];
};

export default useMultiSelectQueryState;
