'use client';

import React, { MouseEvent, useState } from "react";
import { Button, ButtonProps } from "./ui/button";
import { CheckIcon, CopyIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = ButtonProps & {
  text: string;
};

const CopyButton = ({
  text,
  className,
  onClick,
  variant,
  size,
  ...rest
}: Props) => {
  const [isCopied, setIsCopied] = useState(false);
  const onCopy = (e: MouseEvent<HTMLButtonElement>) => {
    try {
      window.navigator.clipboard.writeText(text);
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 1000);
      onClick?.(e);
    } catch (err) {
      console.log(err);
      setIsCopied(false);
    }
  };
  return (
    <Button
      onClick={onCopy}
      className={cn("text-sm", className)}
      variant={variant || "outline"}
      size={size || "icon"}
      {...rest}
    >
      {isCopied ? (
        <CheckIcon className="w-4 h-4 text-green-500" />
      ) : (
        <CopyIcon className="w-4 h-4" />
      )}
    </Button>
  );
};

export default CopyButton;
