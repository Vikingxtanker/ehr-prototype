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

export function RadiologyResultsSection({
  data,
  onChange,
}: DischargeSectionProps) {
  const update = (
    id: string,
    patch: { name?: string; findings?: string; date?: string },
  ) =>
    onChange({
      radiologyResults: data.radiologyResults.map((result) =>
        result.id === id ? { ...result, ...patch } : result,
      ),
    });

  const remove = (id: string) =>
    onChange({
      radiologyResults: data.radiologyResults.filter(
        (result) => result.id !== id,
      ),
    });

  const add = () =>
    onChange({
      radiologyResults: [
        ...data.radiologyResults,
        { id: crypto.randomUUID(), name: "", findings: "", date: "" },
      ],
    });

  return (
    <SectionCard
      id="radiologyResults"
      label="Radiology Results"
      action={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={add}
          className="h-6 gap-1 rounded-[4px] px-1.5 text-[10px] font-semibold text-[#d9534f] hover:bg-[#f4efee]"
        >
          <Plus className="size-3" />
          RESULTS
        </Button>
      }
    >
      {data.radiologyResults.length === 0 ? (
        <p className="rounded-[4px] border border-dashed border-[#e5c5c5] px-2 py-2 text-[12px] italic text-[#b8acac]">
          No radiology results yet.
        </p>
      ) : null}

      <div className="space-y-1.5">
        {data.radiologyResults.map((result) => (
          <div
            key={result.id}
            className="grid grid-cols-[1fr_150px_auto] items-center gap-1.5"
          >
            <Input
              value={result.name}
              onChange={(event) =>
                update(result.id, { name: event.target.value })
              }
              placeholder="Study (e.g. Chest X-Ray)"
              className={fieldCls}
            />
            <Input
              value={result.findings}
              onChange={(event) =>
                update(result.id, { findings: event.target.value })
              }
              placeholder="Findings"
              className={fieldCls}
            />
            <Input
              type="date"
              value={result.date}
              onChange={(event) =>
                update(result.id, { date: event.target.value })
              }
              className={cn(fieldCls, "w-[130px] text-[11px]")}
            />
            <button
              type="button"
              onClick={() => remove(result.id)}
              aria-label="Remove radiology result"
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
