"use client";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import {
  SectionCard,
  fieldCls,
  type DischargeSectionProps,
} from "@/components/patients/discharge-summary/section";

export function TreatmentCourseSection({
  data,
  onChange,
}: DischargeSectionProps) {
  const update = (
    id: string,
    patch: { text?: string; date?: string },
  ) =>
    onChange({
      treatmentCourse: data.treatmentCourse.map((entry) =>
        entry.id === id ? { ...entry, ...patch } : entry,
      ),
    });

  const remove = (id: string) =>
    onChange({
      treatmentCourse: data.treatmentCourse.filter(
        (entry) => entry.id !== id,
      ),
    });

  const add = () =>
    onChange({
      treatmentCourse: [
        ...data.treatmentCourse,
        { id: crypto.randomUUID(), text: "", date: "" },
      ],
    });

  return (
    <SectionCard
      id="treatmentCourse"
      label="Treatment Course"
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
      {data.treatmentCourse.length === 0 ? (
        <p className="rounded-[4px] border border-dashed border-[#e5c5c5] px-2 py-2 text-[12px] italic text-[#b8acac]">
          No treatment entries added.
        </p>
      ) : null}

      <div className="space-y-1.5">
        {data.treatmentCourse.map((entry) => (
          <div
            key={entry.id}
            className="grid grid-cols-[130px_1fr_auto] items-center gap-1.5"
          >
            <Input
              type="date"
              value={entry.date}
              onChange={(event) =>
                update(entry.id, { date: event.target.value })
              }
              className={cn(fieldCls, "text-[11px]")}
            />
            <Input
              value={entry.text}
              onChange={(event) =>
                update(entry.id, { text: event.target.value })
              }
              placeholder="Treatment given on this date"
              className={fieldCls}
            />
            <button
              type="button"
              onClick={() => remove(entry.id)}
              aria-label="Remove treatment entry"
              className="shrink-0 text-[#b8acac] transition-colors hover:text-[#d9534f]"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
