"use client";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

import {
  FieldLabel,
  SectionCard,
  fieldCls,
  type DischargeSectionProps,
} from "@/components/patients/discharge-summary/section";

export function SurgeryDetailsSection({
  data,
  onChange,
}: DischargeSectionProps) {
  const update = (id: string, text: string) =>
    onChange({
      surgeryDetails: data.surgeryDetails.map((entry) =>
        entry.id === id ? { ...entry, text } : entry,
      ),
    });

  const remove = (id: string) =>
    onChange({
      surgeryDetails: data.surgeryDetails.filter(
        (entry) => entry.id !== id,
      ),
    });

  const add = () =>
    onChange({
      surgeryDetails: [
        ...data.surgeryDetails,
        { id: crypto.randomUUID(), text: "" },
      ],
    });

  return (
    <SectionCard
      id="surgeryDetails"
      label="Surgery Details"
      action={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={add}
          className="h-6 gap-1 rounded-[4px] px-1.5 text-[10px] font-semibold text-[#d9534f] hover:bg-[#f4efee]"
        >
          <Plus className="size-3" />
          ADD
        </Button>
      }
    >
      {data.surgeryDetails.length === 0 ? (
        <p className="rounded-[4px] border border-dashed border-[#e5c5c5] px-2 py-2 text-[12px] italic text-[#b8acac]">
          No surgeries recorded.
        </p>
      ) : null}

      <div className="space-y-1.5">
        {data.surgeryDetails.map((entry) => (
          <div key={entry.id} className="flex items-center gap-1.5">
            <Input
              value={entry.text}
              onChange={(event) => update(entry.id, event.target.value)}
              placeholder="Surgery performed during this admission"
              className={cn(fieldCls, "flex-1")}
            />
            <button
              type="button"
              onClick={() => remove(entry.id)}
              aria-label="Remove surgery"
              className="shrink-0 text-[#b8acac] transition-colors hover:text-[#d9534f]"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-2.5">
        <FieldLabel>Surgery Remarks</FieldLabel>
        <Textarea
          value={data.surgeryRemarks}
          onChange={(event) =>
            onChange({ surgeryRemarks: event.target.value })
          }
          rows={2}
          placeholder="Post-operative remarks..."
          className="resize-none rounded-[6px] border-[#d9d2d2] bg-white text-[12px] shadow-none focus-visible:ring-[#d9534f]/30"
        />
      </div>
    </SectionCard>
  );
}
