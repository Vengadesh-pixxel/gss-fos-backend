import { usePathname, useRouter, useSearchParams } from "next/navigation";

type TQuery = { label: string; value: string };
type TOptions = Partial<{ replace: boolean }>;

const useURLQuery = () => {
  const router = useRouter();
  const pathanme = usePathname();
  const searchParams = useSearchParams();

  const setQuery = (values: TQuery[], options: TOptions = {}) => {
    const urlSearchParams = new URLSearchParams(searchParams);

    values.forEach(({ label, value }) => {
      urlSearchParams.set(label, value);
    });

    router[options.replace ? "replace" : "push"](
      pathanme + `?${urlSearchParams.toString()}`,
    );
  };

  return [searchParams, setQuery] as [typeof searchParams, typeof setQuery];
};

export default useURLQuery;
