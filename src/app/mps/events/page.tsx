import { SAT_LIST } from "@/constants/global";
import { redirect } from "next/navigation";

type Props = {};

const page = (props: Props) => {
  redirect(`events/${SAT_LIST[0]}`);
};

export default page;
