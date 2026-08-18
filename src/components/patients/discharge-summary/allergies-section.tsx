"use client";

import { SectionCard, type DischargeSectionProps } from "@/components/patients/discharge-summary/section";
import { NoKnownRecordSection } from "@/components/patients/discharge-summary/record-list";

export function AllergiesSection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard id="allergies" label="Allergies" required>
      <NoKnownRecordSection
        noKnownLabel="NO KNOWN ALLERGIES"
        checked={data.noKnownAllergies}
        onCheckedChange={(checked) =>
          onChange({ noKnownAllergies: checked })
        }
        records={data.allergies}
        onRecordsChange={(records) => onChange({ allergies: records })}
        placeholder="Allergy name (e.g. Penicillin)"
        addLabel="ADD ALLERGY"
        emptyText="No allergies recorded."
      />
    </SectionCard>
  );
}
