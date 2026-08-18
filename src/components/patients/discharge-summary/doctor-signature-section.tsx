"use client";

import { Input } from "@/components/ui/input";

import {
  FieldLabel,
  SectionCard,
  type DischargeSectionProps,
} from "@/components/patients/discharge-summary/section";
import { fieldCls } from "@/components/patients/discharge-summary/section";

export function DoctorSignatureSection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard
      id="doctorSignature"
      label="Doctor Signature"
      required
    >
      <div className="grid gap-2.5 sm:grid-cols-2">
        <div>
          <FieldLabel>Prepared by Doctor</FieldLabel>
          <Input
            value={data.preparedByDoctor}
            onChange={(event) =>
              onChange({ preparedByDoctor: event.target.value })
            }
            placeholder="Doctor's name"
            className={fieldCls}
          />
        </div>

        <div>
          <FieldLabel>Patient / Attender name</FieldLabel>
          <Input
            value={data.patientAttenderName}
            onChange={(event) =>
              onChange({ patientAttenderName: event.target.value })
            }
            placeholder="Patient or attender name"
            className={fieldCls}
          />
        </div>
      </div>
    </SectionCard>
  );
}
