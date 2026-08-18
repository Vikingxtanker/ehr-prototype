"use client";

import { Textarea } from "@/components/ui/textarea";

import {
  FieldLabel,
  SectionCard,
  type DischargeSectionProps,
} from "@/components/patients/discharge-summary/section";

interface TextSectionProps extends DischargeSectionProps {
  id: string;
  label: string;
  required?: boolean;
  field: "chiefComplaints" | "courseInHospital" | "conditionAtDischarge" | "referrals" | "adviceFollowups" | "dischargeOtherDetails" | "mlcOtherDetails" | "mlcAdditionalRemarks" | "surgeryRemarks" | "formsRemarks";
  rows?: number;
  placeholder?: string;
}

export function TextSection({
  id,
  label,
  required,
  field,
  rows = 3,
  placeholder,
  data,
  onChange,
}: TextSectionProps) {
  return (
    <SectionCard id={id} label={label} required={required}>
      <FieldLabel>{label}</FieldLabel>
      <Textarea
        value={data[field]}
        onChange={(event) =>
          onChange({ [field]: event.target.value })
        }
        rows={rows}
        placeholder={placeholder}
        className="resize-none rounded-[6px] border-[#d9d2d2] bg-white text-[12px] shadow-none focus-visible:ring-[#d9534f]/30"
      />
    </SectionCard>
  );
}
