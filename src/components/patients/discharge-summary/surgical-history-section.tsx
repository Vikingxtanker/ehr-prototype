"use client";

import { SectionCard, type DischargeSectionProps } from "@/components/patients/discharge-summary/section";
import { NoKnownRecordSection } from "@/components/patients/discharge-summary/record-list";

export function SurgicalHistorySection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard id="surgicalHistory" label="Surgical History">
      <NoKnownRecordSection
        noKnownLabel="NO KNOWN SURGICAL HISTORY"
        checked={data.noKnownSurgicalHistory}
        onCheckedChange={(checked) =>
          onChange({ noKnownSurgicalHistory: checked })
        }
        records={data.surgicalHistory}
        onRecordsChange={(records) =>
          onChange({ surgicalHistory: records })
        }
        placeholder="Previous surgery (e.g. Appendectomy, 2015)"
        addLabel="ADD SURGERY"
        emptyText="No known surgical history."
      />
    </SectionCard>
  );
}
