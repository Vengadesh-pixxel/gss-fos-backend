import GssCopyright from "@/components/gss-copyright";
import Sidebar from "@/components/sidebar";
import { SAT_LIST } from "@/constants/global";
import {
  CalendarClockIcon,
  SatelliteIcon,
  Table2Icon,
  TicketCheckIcon,
  icons,
} from "lucide-react";

const sidebarMenuItems = [
  {
    label: "Passes",
    href: "/mps/passes",
    icon: <TicketCheckIcon className="min-w-5 h-5" />,
  },
  // {
  //   label: "Versions",
  //   href: "/mps/versions",
  //   icon: <GitBranchIcon className="min-w-5 h-5" />,
  // },
  {
    label: "Events",
    href: "/mps/events",
    icon: <CalendarClockIcon className="min-w-5 h-5" />,
    childrens: SAT_LIST.map((sat) => ({
      label: sat,
      href: `/mps/events/${sat}`,
      icon: <SatelliteIcon className="min-w-4 h-4" />,
    })),
  },
  {
    label: "FF Events",
    href: "/mps/FF_events",
    icon: <SatelliteIcon className="min-w-4 h-4"/>
  },
  {
    label: "FFLY Events",
    href: "/mps/FFLY_events",
    icon: <SatelliteIcon className="min-w-4 h-4"/>
  },
  {
    label: "Events Table",
    href: "/mps/events-table",
    icon: <Table2Icon className="min-w-5 h-5" />,
    
  },
  {
    label: "Leafspace Candidates",
    href: "/mps/leafspace-candidates",
    icon: <Table2Icon className="min-w-5 h-5" />,
    
  },
];

export default function FDSLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex w-full relative">
      <Sidebar title="Pixxel-MPS" items={sidebarMenuItems} />
      {children}
      {/* <GssCopyright className="fixed bottom-4 right-2" /> */}
    </div>
  );
}
