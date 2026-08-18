"use client";

import * as React from "react";
import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import { fieldCls } from "@/components/patients/discharge-summary/section";

export interface DischargeRecord {
  id: string;
  text: string;
}

export function EditableRecordList({
  records,
  onChange,
  placeholder,
  addLabel = "ADD",
  emptyText,
  className,
}: {
  records: DischargeRecord[];
  onChange: (records: DischargeRecord[]) => void;
  placeholder?: string;
  addLabel?: string;
  emptyText?: string;
  className?: string;
}) {
  const update = (id: string, text: string) =>
    onChange(
      records.map((record) =>
        record.id === id ? { ...record, text } : record,
      ),
    );

  const remove = (id: string) =>
    onChange(records.filter((record) => record.id !== id));

  const add = () =>
    onChange([
      ...records,
      { id: crypto.randomUUID(), text: "" },
    ]);

  return (
    <div className={cn("space-y-1.5", className)}>
      {records.length === 0 && emptyText ? (
        <p className="rounded-[4px] border border-dashed border-[#e5c5c5] px-2 py-2 text-[12px] italic text-[#b8acac]">
          {emptyText}
        </p>
      ) : null}

      {records.map((record) => (
        <div key={record.id} className="flex items-center gap-1.5">
          <Input
            value={record.text}
            onChange={(event) => update(record.id, event.target.value)}
            placeholder={placeholder}
            className={cn(fieldCls, "flex-1")}
          />

          <button
            type="button"
            onClick={() => remove(record.id)}
            aria-label="Remove record"
            className="shrink-0 text-[#b8acac] transition-colors hover:text-[#d9534f]"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ))}

      <Button
        type="button"
        variant="ghost"
        onClick={add}
        className="h-7 gap-1 px-2 text-[11px] font-semibold text-[#4c1711] hover:bg-[#f4efee]"
      >
        <Plus className="size-3.5" />
        {addLabel}
      </Button>
    </div>
  );
}

export function NoKnownRecordSection({
  noKnownLabel,
  checked,
  onCheckedChange,
  records,
  onRecordsChange,
  placeholder,
  addLabel,
  emptyText,
}: {
  noKnownLabel: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  records: DischargeRecord[];
  onRecordsChange: (records: DischargeRecord[]) => void;
  placeholder?: string;
  addLabel?: string;
  emptyText?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="flex w-fit cursor-pointer items-center gap-2">
        <Checkbox
          checked={checked}
          onCheckedChange={(value) =>
            onCheckedChange(value === true)
          }
        />
        <span className="text-[12px] font-medium text-[#4c1711]">
          {noKnownLabel}
        </span>
      </label>

      {!checked ? (
        <EditableRecordList
          records={records}
          onChange={onRecordsChange}
          placeholder={placeholder}
          addLabel={addLabel}
          emptyText={emptyText}
        />
      ) : null}
    </div>
  );
}
