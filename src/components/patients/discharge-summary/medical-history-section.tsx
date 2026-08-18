"use client";

import { SectionCard, type DischargeSectionProps } from "@/components/patients/discharge-summary/section";
import { NoKnownRecordSection } from "@/components/patients/discharge-summary/record-list";

export function MedicalHistorySection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard id="existingConditions" label="Medical History">
      <NoKnownRecordSection
        noKnownLabel="NO KNOWN MEDICAL CONDITIONS"
        checked={data.noKnownExistingConditions}
        onCheckedChange={(checked) =>
          onChange({ noKnownExistingConditions: checked })
        }
        records={data.existingConditions}
        onRecordsChange={(records) =>
          onChange({ existingConditions: records })
        }
        placeholder="Existing condition (e.g. Hypertension)"
        addLabel="ADD CONDITION"
        emptyText="No known medical conditions."
      />
    </SectionCard>
  );
}
