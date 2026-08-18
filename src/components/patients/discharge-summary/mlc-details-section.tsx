"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import {
  FieldLabel,
  SectionCard,
  type DischargeSectionProps,
} from "@/components/patients/discharge-summary/section";
import { fieldCls } from "@/components/patients/discharge-summary/section";

export function MLCDetailsSection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard id="mlc" label="MLC Details">
      <div className="space-y-2.5">
        <div>
          <FieldLabel>MLC Police Case No</FieldLabel>
          <Input
            value={data.mlcPoliceNo}
            onChange={(event) =>
              onChange({ mlcPoliceNo: event.target.value })
            }
            placeholder="Police case number, if applicable"
            className={fieldCls}
          />
        </div>

        <div>
          <FieldLabel>MLC Other details</FieldLabel>
          <Textarea
            value={data.mlcOtherDetails}
            onChange={(event) =>
              onChange({ mlcOtherDetails: event.target.value })
            }
            rows={2}
            placeholder="Medico-legal details..."
            className="resize-none rounded-[6px] border-[#d9d2d2] bg-white text-[12px] shadow-none focus-visible:ring-[#d9534f]/30"
          />
        </div>

        <div>
          <FieldLabel>MLC Additional remarks</FieldLabel>
          <Textarea
            value={data.mlcAdditionalRemarks}
            onChange={(event) =>
              onChange({ mlcAdditionalRemarks: event.target.value })
            }
            rows={2}
            placeholder="Additional remarks..."
            className="resize-none rounded-[6px] border-[#d9d2d2] bg-white text-[12px] shadow-none focus-visible:ring-[#d9534f]/30"
          />
        </div>
      </div>
    </SectionCard>
  );
}
