import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";

const editCapture = async (props: {
  id: string;
  col: string;
  updatedValues: Record<string, any>;
}) => {
  try {
    await aps_api.put(
      ENDPOINT.editCapture(props.id, props.col),
      props.updatedValues
    );
  } catch (err) {
    console.log(err);
  }
};

export const CaptureService = {
  editCapture,
};
