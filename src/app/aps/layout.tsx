import Sidebar from "@/components/sidebar";
import {
  GalleryHorizontalIcon,
  CirclePlayIcon,
  ApertureIcon,
  ActivityIcon,
} from "lucide-react";

const sidebarMenuItems = [
  {
    label: "Tasks",
    href: "/aps/tasks/v2",
    icon: <GalleryHorizontalIcon className="min-w-5 h-5" />,
  },
  // {
  //   label: "Available Opportunities",
  //   href: "/aps/available-opportunities",
  //   icon: <ActivityIcon className="min-w-5 h-5" />,
  // },
  {
    label: "Capture",
    href: "/aps/captures/v2/",
    icon: <ApertureIcon className="min-w-5 h-5" />,
  },
  {
    label: "APS Core Runs",
    href: "/aps/aps-core-run/",
    icon: <CirclePlayIcon className="min-w-5 h-5" />,
  },
  {
    label: "Sync Schedule",
    href: "/aps/scheduler-run-sync/",
    icon: <CirclePlayIcon className="min-w-5 h-5" />,
  },
  // {
  //   label: "Scheduler",
  //   href: "/aps/scheduler",
  //   icon: <FileClockIcon className="min-w-5 h-5" />,
  // },
  // {
  //   label: "Fine Plan",
  //   href: "/aps/fine-plans",
  //   icon: <NotepadTextIcon className="min-w-5 h-5" />,
  // },
  // {
  //   label: "Map",
  //   href: "/aps/maps",
  //   icon: <MapIcon className="min-w-5 h-5" />,
  // },

  // {
  //   label: "Run Scheudler",
  //   href: "/aps/run-scheduler",
  //   icon: <CirclePlayIcon className="min-w-5 h-5" />,
  // },
];

export default function APSLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex w-full">
      <Sidebar title="Pixxel-APS" items={sidebarMenuItems} />
      {children}
    </div>
  );
}
