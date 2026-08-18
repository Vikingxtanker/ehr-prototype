"use client";

import type { VitalReading } from "@/lib/patients/clinical-store";

interface VitalsTableProps {
  vital?: VitalReading;
  showSensorium?: boolean;
}

interface VitalItem {
  label: string;
  value: string;
}

function vitalsToItems(
  vital: VitalReading | undefined,
  showSensorium: boolean,
): VitalItem[] {
  const items: VitalItem[] = [
    { label: "Height", value: vital?.height ?? "" },
    { label: "Weight", value: vital?.weight ?? "" },
    { label: "BMI", value: vital?.bmi ?? "" },
    {
      label: "Temperature",
      value: vital?.temperature ?? "",
    },
    { label: "Heart Rate", value: vital?.heartRate ?? "" },
    {
      label: "Respiratory Rate",
      value: vital?.respiratoryRate ?? "",
    },
    {
      label: "Blood Pressure",
      value: vital?.systolicBP || vital?.diastolicBP
        ? `${vital?.systolicBP ?? "—"}/${vital?.diastolicBP ?? "—"}`
        : "",
    },
    { label: "SpO2", value: vital?.spo2 ?? "" },
    { label: "Blood Sugar", value: vital?.bloodSugar ?? "" },
    { label: "Pain Score", value: vital?.painScore ?? "" },
    { label: "GCS", value: vital?.gcs ?? "" },
  ];

  if (showSensorium) {
    items.push({ label: "Sensorium", value: vital?.avpu ?? "" });
    items.push({ label: "Urine Output", value: vital?.urineOutput ?? "" });
  }

  return items;
}

export function VitalsTable({
  vital,
  showSensorium = false,
}: VitalsTableProps) {
  const items = vitalsToItems(vital, showSensorium);

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2 md:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className="min-w-0">
          <div className="text-[10px] font-medium uppercase tracking-wide text-[#87565b]">
            {item.label}
          </div>
          <div className="truncate text-[13px] font-semibold text-[#2b0b08]">
            {item.value || "—"}
          </div>
        </div>
      ))}
    </div>
  );
}
