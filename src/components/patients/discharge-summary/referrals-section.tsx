"use client";

import { TextSection } from "@/components/patients/discharge-summary/text-section";

import type { DischargeSectionProps } from "@/components/patients/discharge-summary/section";

export function ReferralsSection(props: DischargeSectionProps) {
  return (
    <TextSection
      {...props}
      id="referrals"
      label="Referrals"
      field="referrals"
      rows={3}
      placeholder="Referred to..."
    />
  );
}
