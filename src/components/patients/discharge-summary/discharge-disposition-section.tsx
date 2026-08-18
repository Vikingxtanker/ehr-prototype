"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import {
  FieldLabel,
  SectionCard,
  type DischargeSectionProps,
} from "@/components/patients/discharge-summary/section";

import { DISCHARGE_TYPES } from "@/lib/patients/discharge-summary";

export function DischargeDispositionSection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard
      id="disposition"
      label="Discharge Disposition"
      required
    >
      <div className="space-y-2.5">
        <div>
          <FieldLabel>Reason for discharge</FieldLabel>
          <Select
            value={data.dischargeType}
            onValueChange={(value) =>
              onChange({ dischargeType: value })
            }
          >
            <SelectTrigger
              size="sm"
              className="h-8 w-full rounded-[6px] border-[#d9d2d2] bg-white text-[12px] shadow-none"
            >
              <SelectValue placeholder="Select reason" />
            </SelectTrigger>
            <SelectContent>
              {DISCHARGE_TYPES.map((type) => (
                <SelectItem
                  key={type}
                  value={type}
                  className="text-[12px]"
                >
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <FieldLabel>Discharge other details</FieldLabel>
          <Textarea
            value={data.dischargeOtherDetails}
            onChange={(event) =>
              onChange({ dischargeOtherDetails: event.target.value })
            }
            rows={2}
            placeholder="Any additional details about the discharge..."
            className="resize-none rounded-[6px] border-[#d9d2d2] bg-white text-[12px] shadow-none focus-visible:ring-[#d9534f]/30"
          />
        </div>
      </div>
    </SectionCard>
  );
}
