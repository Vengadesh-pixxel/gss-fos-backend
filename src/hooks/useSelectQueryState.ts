import { TOption } from "@/components/multi-select";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  query: string;
  options: TOption[];
};

const useSelectQueryState = ({
  query,
  options,
}: Props): [TOption | undefined, (value: TOption | undefined) => void] => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const valueFromQuery = searchParams.get(query);
  const value = options.find((opt) => opt.value === valueFromQuery);

  const setValue = (opt: TOption | undefined) => {
    const url = new URLSearchParams(searchParams);
    if (!opt) {
      url.delete(query);
    } else {
      url.set(query, opt.value);
    }
    router.push(`${pathname}?${url.toString()}`);
  };

  return [value, setValue];
};

export default useSelectQueryState;
