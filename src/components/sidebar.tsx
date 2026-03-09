"use client";

import Image from "next/image";
import React, { ReactNode, useState } from "react";
import { Button } from "./ui/button";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import UTCClock from "./utc-clock";
import { usePathname } from "next/navigation";

type TItem = {
  label: string;
  icon?: ReactNode;
  href: string;
  childrens?: TItem[];
};

type Props = {
  title: string;
  items: TItem[];
};

const Sidebar = ({ items, title }: Props) => {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const pathname = usePathname();

  const isActive = (href: string) => pathname.includes(href);
  return (
    <div
      className={cn(
        "z-20 py-4 px-3 border-r w-[276px] flex flex-col sticky top-0 bottom-0 left-0 h-screen bg-slate-100 transition-all",
        isCollapsed && "w-[72px] px-2"
      )}
    >
      <div className="flex items-center gap-2">
      <Image src="/logo-light.svg" width={26} height={26} className="block dark:hidden" alt="logo-light"/>
      <Image src="/logo-dark.svg" width={26} height={26} className="hidden dark:block" alt="logo-dark"/>
        {!isCollapsed && (
          <p className="text-lg font-bold tracking-wider text-nowrap">
            {title}
          </p>
        )}

        <Button
          variant={"outline"}
          size={"sm"}
          className={cn("ml-auto p-2 z-20", isCollapsed && "ml-1")}
          onClick={() => setIsCollapsed(!isCollapsed)}
        >
          <ChevronLeft
            className={cn(
              "w-4 h-4 transition-transform",
              isCollapsed && "rotate-180"
            )}
          />
        </Button>
      </div>
      <div className="mt-6 w-full flex flex-col gap-2">
        {items?.map((item) => (
          <div
            key={item.label}
            className={cn(
              "flex flex-col items-center gap-1",
              isActive(item.href) && "bg-slate-200 rounded justify-center"
            )}
          >
            <Link
              href={item.href}
              className={cn(
                "flex items-center gap-2 w-full p-2 hover:bg-slate-200 rounded",
                isCollapsed && "justify-center"
              )}
            >
              {item.icon}
              {!isCollapsed && item.label}
            </Link>
            {item.childrens &&
              item.childrens.map((child) => (
                <Link
                  key={child.label}
                  href={child.href}
                  className={cn(
                    "flex items-center gap-2 w-[90%] px-2 py-1 hover:bg-slate-300 rounded ml-2",
                    isCollapsed && "ml-0 justify-center",
                    isActive(child.href) && "bg-slate-300"
                  )}
                >
                  {!isCollapsed && child.icon}
                  {child.label}
                </Link>
              ))}
          </div>
        ))}
      </div>
      {!isCollapsed && <UTCClock className="mt-auto mb-4" />}
    </div>
  );
};

export default Sidebar;
