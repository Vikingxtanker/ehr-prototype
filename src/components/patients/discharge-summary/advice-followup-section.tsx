"use client";

import { TextSection } from "@/components/patients/discharge-summary/text-section";

import type { DischargeSectionProps } from "@/components/patients/discharge-summary/section";

export function AdviceFollowupSection(props: DischargeSectionProps) {
  return (
    <TextSection
      {...props}
      id="adviceFollowups"
      label="Advice and Follow-up"
      required
      field="adviceFollowups"
      rows={4}
      placeholder="Advice to the patient, diet, activity, and follow-up plan..."
    />
  );
}
