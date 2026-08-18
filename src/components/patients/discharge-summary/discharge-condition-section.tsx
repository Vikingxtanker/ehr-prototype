"use client";

import { TextSection } from "@/components/patients/discharge-summary/text-section";

import type { DischargeSectionProps } from "@/components/patients/discharge-summary/section";

export function DischargeConditionSection(
  props: DischargeSectionProps,
) {
  return (
    <TextSection
      {...props}
      id="conditionAtDischarge"
      label="Condition at the Time of Discharge"
      required
      field="conditionAtDischarge"
      rows={3}
      placeholder="Condition of the patient at the time of discharge..."
    />
  );
}
