import { redirect } from "next/navigation";

type Props = {};

const page = (props: Props) => {
  redirect("/fds/runs");
};

export default page;
