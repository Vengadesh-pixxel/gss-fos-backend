import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";

export const TASK_COL = {
  NAME: "name",
  BIAS: "bias",
  CS_PRIORITY: "cs_priority",
  COORDINATOR_PRIORITY: "coordinator_priority",
};

const editTask = async (props: {
  id: string;
  col: string;
  updatedValues: Record<string, any>;
}) => {
  try {
    await aps_api.put(
      ENDPOINT.editTask(props.id, props.col),
      props.updatedValues
    );
  } catch (err) {
    console.log(err);
  }
};

export const TaskService = {
  editTask,
};
