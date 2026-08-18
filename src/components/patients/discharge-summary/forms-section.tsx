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

export function FormsSection({
  data,
  onChange,
}: DischargeSectionProps) {
  const update = (id: string, name: string) =>
    onChange({
      forms: data.forms.map((form) =>
        form.id === id ? { ...form, name } : form,
      ),
    });

  const remove = (id: string) =>
    onChange({ forms: data.forms.filter((form) => form.id !== id) });

  const add = () =>
    onChange({
      forms: [...data.forms, { id: crypto.randomUUID(), name: "" }],
    });

  return (
    <SectionCard
      id="forms"
      label="Forms"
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
      {data.forms.length === 0 ? (
        <p className="rounded-[4px] border border-dashed border-[#e5c5c5] px-2 py-2 text-[12px] italic text-[#b8acac]">
          No forms recorded.
        </p>
      ) : null}

      <div className="space-y-1.5">
        {data.forms.map((form) => (
          <div key={form.id} className="flex items-center gap-1.5">
            <Input
              value={form.name}
              onChange={(event) => update(form.id, event.target.value)}
              placeholder="Form name (e.g. Discharge card, Referral letter)"
              className={cn(fieldCls, "flex-1")}
            />
            <button
              type="button"
              onClick={() => remove(form.id)}
              aria-label="Remove form"
              className="shrink-0 text-[#b8acac] transition-colors hover:text-[#d9534f]"
            >
              <X className="size-3.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="mt-2.5">
        <FieldLabel>Forms Remarks</FieldLabel>
        <Textarea
          value={data.formsRemarks}
          onChange={(event) =>
            onChange({ formsRemarks: event.target.value })
          }
          rows={2}
          placeholder="Remarks about issued forms..."
          className="resize-none rounded-[6px] border-[#d9d2d2] bg-white text-[12px] shadow-none focus-visible:ring-[#d9534f]/30"
        />
      </div>
    </SectionCard>
  );
}
