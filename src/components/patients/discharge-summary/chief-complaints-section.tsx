"use client";

import { TextSection } from "@/components/patients/discharge-summary/text-section";

import type { DischargeSectionProps } from "@/components/patients/discharge-summary/section";

export function ChiefComplaintsSection(props: DischargeSectionProps) {
  return (
    <TextSection
      {...props}
      id="chiefComplaints"
      label="Chief Complaints"
      required
      field="chiefComplaints"
      rows={3}
      placeholder="Chief complaints at the time of admission..."
    />
  );
}
