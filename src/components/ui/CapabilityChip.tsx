import React from "react";

interface CapabilityChipProps {
  label: string;
  className?: string;
}

export function CapabilityChip({ label, className = "" }: CapabilityChipProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-[#C5A253]/30 bg-[#F4EFE6] px-3 py-1.5 text-[12px] font-medium leading-none text-[#2A2A2A] ${className}`}
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C5A253]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
