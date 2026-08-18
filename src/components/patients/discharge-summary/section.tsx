"use client";

import * as React from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

import type { DischargeSummaryData } from "@/lib/patients/discharge-summary";

export interface DischargeSectionProps {
  data: DischargeSummaryData;
  onChange: (patch: Partial<DischargeSummaryData>) => void;
}

export const fieldCls =
  "h-8 rounded-[6px] border border-[#d9d2d2] bg-white px-2 text-[12px] text-[#333333] shadow-none outline-none transition-colors placeholder:text-[#b8acac] focus:border-[#d9534f] focus:ring-1 focus:ring-[#d9534f]/30";

export function SectionCard({
  id,
  label,
  required,
  action,
  defaultOpen = true,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  action?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);

  return (
    <section
      data-discharge-section
      data-section-id={id}
      className="rounded-[6px] border border-[#e5c5c5] bg-[#fdfaf8] shadow-sm"
    >
      <div className="flex items-center gap-1.5 border-b border-[#f0e2df] px-3 py-2">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex min-w-0 flex-1 items-center gap-1 text-left"
        >
          <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#4c1711]">
            {label}
          </span>

          {required ? (
            <span className="text-[12px] font-bold leading-none text-[#d9534f]">
              *
            </span>
          ) : null}

          <span className="ml-auto shrink-0 text-[#87565b]">
            {open ? (
              <ChevronDown className="size-3.5" />
            ) : (
              <ChevronRight className="size-3.5" />
            )}
          </span>
        </button>

        {action ? (
          <div className="flex shrink-0 items-center gap-1">{action}</div>
        ) : null}
      </div>

      {open ? <div className="p-3">{children}</div> : null}
    </section>
  );
}

export function FieldLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "mb-1 block text-[10px] font-medium uppercase tracking-wide text-[#87565b]",
        className,
      )}
    >
      {children}
    </label>
  );
}
