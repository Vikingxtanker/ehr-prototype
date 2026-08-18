"use client";

import { SectionCard, type DischargeSectionProps } from "@/components/patients/discharge-summary/section";
import { NoKnownRecordSection } from "@/components/patients/discharge-summary/record-list";

export function FamilyHistorySection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard id="familyHistory" label="Family History">
      <NoKnownRecordSection
        noKnownLabel="NO KNOWN FAMILY HISTORY"
        checked={data.noKnownFamilyHistory}
        onCheckedChange={(checked) =>
          onChange({ noKnownFamilyHistory: checked })
        }
        records={data.familyHistory}
        onRecordsChange={(records) =>
          onChange({ familyHistory: records })
        }
        placeholder="Family history (e.g. Diabetes in parents)"
        addLabel="ADD HISTORY"
        emptyText="No known family history."
      />
    </SectionCard>
  );
}
