import { MAP_DATA } from "@/app/aps/maps/constants";
import { useState } from "react";

type Props = {
  startTime: string;
  endTime: string;
};

const useMaps = () => {
  const [data, setData] = useState<typeof MAP_DATA>();
  const [loading, setLoading] = useState(false);

  const fetchMapData = (props: Props) => {
    setLoading(true);
    setTimeout(() => {
      setData(MAP_DATA);
      setLoading(false);
    }, 500);
  };

  return {
    mapData: data,
    loading,
    fetchMapData,
  };
};

export default useMaps;
