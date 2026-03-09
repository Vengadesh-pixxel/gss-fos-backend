import React, { JSX, ReactNode } from "react";
import NextLink, { LinkProps } from "next/link";
import { ExternalLinkIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = LinkProps &
  JSX.IntrinsicElements["a"] & {
    children?: ReactNode;
    showIcon?: boolean;
  };

const Link = ({
  href,
  className,
  children,
  showIcon = true,
  ...rest
}: Props) => {
  return (
    <NextLink
      href={href}
      className={cn(
        "text-purple-600 underline underline-offset-4 flex items-center gap-2",
        className
      )}
      {...rest}
    >
      {children}
      {showIcon && <ExternalLinkIcon className="w-4 h-4" />}
    </NextLink>
  );
};

export default Link;
