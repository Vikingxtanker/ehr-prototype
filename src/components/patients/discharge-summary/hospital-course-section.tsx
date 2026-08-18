"use client";

import { TextSection } from "@/components/patients/discharge-summary/text-section";

import type { DischargeSectionProps } from "@/components/patients/discharge-summary/section";

export function HospitalCourseSection(props: DischargeSectionProps) {
  return (
    <TextSection
      {...props}
      id="courseInHospital"
      label="Course in Hospital"
      required
      field="courseInHospital"
      rows={4}
      placeholder="Describe the hospital course, day-by-day events, procedures and response to treatment..."
    />
  );
}
