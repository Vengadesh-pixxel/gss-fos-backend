import React from "react";

type ProviderBadgeProps = {
  provider: string;
  className?: string;
};

export const ProviderBadge = ({ provider, className = "" }: ProviderBadgeProps) => {
  const styles: Record<string, string> = {
    ksat: "bg-blue-100 text-blue-700",
    leafspace: "bg-orange-100 text-orange-700",
  };

  const lower = provider.toLowerCase();

  const baseClass = styles[lower] ?? "bg-gray-100 text-gray-700";

  return (
    <span
      className={`px-2 py-1 rounded text-xs font-semibold uppercase tracking-wide ${baseClass} ${className}`}
    >
      {provider}
    </span>
  );
};
