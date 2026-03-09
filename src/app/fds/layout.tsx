import Sidebar from "@/components/sidebar";
import { GitBranchIcon, RocketIcon, UploadIcon } from "lucide-react";

const sidebarMenuItems = [
  {
    label: "Runs",
    href: "/fds/runs",
    icon: <RocketIcon className="min-w-5 h-5" />,
  },
  {
    label: "Versions",
    href: "/fds/versions",
    icon: <GitBranchIcon className="min-w-5 h-5" />,
  },
  {
    label: "Upload FDS Products",
    href: "/fds/upload-fds-products",
    icon: <UploadIcon className="min-w-5 h-5" />,
  },
];

export default function FDSLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex w-full">
      <Sidebar title="Pixxel-FDS" items={sidebarMenuItems} />
      {children}
    </div>
  );
}
