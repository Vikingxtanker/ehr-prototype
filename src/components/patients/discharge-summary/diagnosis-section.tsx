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

export function DiagnosisSection({
  data,
  onChange,
}: DischargeSectionProps) {
  const update = (
    id: string,
    patch: { text?: string; icdCode?: string },
  ) =>
    onChange({
      diagnoses: data.diagnoses.map((diagnosis) =>
        diagnosis.id === id ? { ...diagnosis, ...patch } : diagnosis,
      ),
    });

  const remove = (id: string) =>
    onChange({
      diagnoses: data.diagnoses.filter(
        (diagnosis) => diagnosis.id !== id,
      ),
    });

  const add = () =>
    onChange({
      diagnoses: [
        ...data.diagnoses,
        { id: crypto.randomUUID(), text: "", icdCode: "" },
      ],
    });

  return (
    <SectionCard
      id="diagnosis"
      label="Diagnosis"
      required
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
      {data.diagnoses.length === 0 ? (
        <p className="rounded-[4px] border border-dashed border-[#e5c5c5] px-2 py-2 text-[12px] italic text-[#b8acac]">
          No diagnoses added.
        </p>
      ) : null}

      <div className="space-y-1.5">
        {data.diagnoses.map((diagnosis) => (
          <div
            key={diagnosis.id}
            className="grid grid-cols-[1fr_110px_auto] items-center gap-1.5"
          >
            <Input
              value={diagnosis.text}
              onChange={(event) =>
                update(diagnosis.id, { text: event.target.value })
              }
              placeholder="Diagnosis"
              className={fieldCls}
            />
            <Input
              value={diagnosis.icdCode}
              onChange={(event) =>
                update(diagnosis.id, { icdCode: event.target.value })
              }
              placeholder="ICD Code"
              className={cn(fieldCls, "text-[11px] uppercase")}
            />
            <button
              type="button"
              onClick={() => remove(diagnosis.id)}
              aria-label="Remove diagnosis"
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
