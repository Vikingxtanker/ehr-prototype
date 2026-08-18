"use client";

import { SectionCard, type DischargeSectionProps } from "@/components/patients/discharge-summary/section";
import { NoKnownRecordSection } from "@/components/patients/discharge-summary/record-list";

export function SocialHistorySection({
  data,
  onChange,
}: DischargeSectionProps) {
  return (
    <SectionCard id="socialHistory" label="Social History">
      <NoKnownRecordSection
        noKnownLabel="NO KNOWN SOCIAL HISTORY"
        checked={data.noKnownSocialHistory}
        onCheckedChange={(checked) =>
          onChange({ noKnownSocialHistory: checked })
        }
        records={data.socialHistory}
        onRecordsChange={(records) =>
          onChange({ socialHistory: records })
        }
        placeholder="Smoking, alcohol, occupation, etc."
        addLabel="ADD HISTORY"
        emptyText="No known social history."
      />
    </SectionCard>
  );
}
