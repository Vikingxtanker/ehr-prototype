"use client";

import type { VitalReading } from "@/lib/patients/clinical-store";

import { SectionCard } from "@/components/patients/discharge-summary/section";
import { VitalsTable } from "@/components/patients/discharge-summary/vitals-table";

import { formatVitalDate } from "@/lib/patients/discharge-summary";

export function VitalsSection({
  mode,
  vital,
  recordedAt,
}: {
  mode: "first" | "last";
  vital?: VitalReading;
  recordedAt?: string;
}) {
  const isLast = mode === "last";

  return (
    <SectionCard
      id={isLast ? "lastVitals" : "firstVitals"}
      label={isLast ? "Last Vitals" : "First Vitals"}
      required
    >
      <p className="mb-2 text-[11px] text-[#87565b]">
        {isLast
          ? "LAST VITALS RECORDED ON DATE OF DISCHARGE"
          : "FIRST VITAL RECORDED ON DATE OF ADMISSION"}
        :{" "}
        <span className="font-semibold text-[#4c1711]">
          {recordedAt ? formatVitalDate(recordedAt) : "Not recorded"}
        </span>
      </p>

      <VitalsTable vital={vital} showSensorium={isLast} />
    </SectionCard>
  );
}
