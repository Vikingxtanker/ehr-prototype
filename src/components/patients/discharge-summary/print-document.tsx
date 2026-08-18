"use client";

import * as React from "react";

import type { ClinicalRecords, VitalReading } from "@/lib/patients/clinical-store";
import type { Patient } from "@/lib/types/patient";

import {
  formatVitalDate,
  getDischargeTemplate,
  sortVitalsByTime,
  type DischargeSummaryData,
} from "@/lib/patients/discharge-summary";

import { getPatientFullName } from "@/lib/types/patient";
import { getAge } from "@/lib/patients/format";
import {
  GENDER_LABELS,
  MARITAL_STATUS_LABELS,
  ADMISSION_TYPE_LABELS,
} from "@/lib/constants/patient";

function formatPrintDate(value: string): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function PrintBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-3">
      <h3 className="border-b border-[#1a1a1a] pb-0.5 text-[10px] font-bold uppercase tracking-wider">
        {title}
      </h3>
      <div className="mt-1.5">{children}</div>
    </section>
  );
}

function PrintField({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <div>
      <div className="text-[9px] font-semibold uppercase tracking-wide text-[#444444]">
        {label}
      </div>
      <div className="text-[11px] font-medium text-[#1a1a1a]">
        {value || "—"}
      </div>
    </div>
  );
}

function PrintList({ items }: { items: { id: string; text: string }[] }) {
  if (items.length === 0) return null;

  return (
    <ul className="ml-4 list-disc space-y-0.5 text-[11px]">
      {items.map((item) => (
        <li key={item.id}>{item.text || "—"}</li>
      ))}
    </ul>
  );
}

function PrintNone({ hidden }: { hidden: boolean }) {
  if (!hidden) return null;

  return (
    <p className="text-[11px] italic text-[#444444]">None known</p>
  );
}

function PrintVitals({ vital }: { vital?: VitalReading }) {
  const rows: [string, string][] = [
    ["Height", vital?.height ?? ""],
    ["Weight", vital?.weight ?? ""],
    ["BMI", vital?.bmi ?? ""],
    ["Temperature", vital?.temperature ?? ""],
    ["Heart Rate", vital?.heartRate ?? ""],
    ["Respiratory Rate", vital?.respiratoryRate ?? ""],
    [
      "Blood Pressure",
      vital?.systolicBP || vital?.diastolicBP
        ? `${vital?.systolicBP ?? "—"}/${vital?.diastolicBP ?? "—"}`
        : "",
    ],
    ["SpO2", vital?.spo2 ?? ""],
    ["Blood Sugar", vital?.bloodSugar ?? ""],
    ["Pain Score", vital?.painScore ?? ""],
    ["GCS", vital?.gcs ?? ""],
    ["Sensorium", vital?.avpu ?? ""],
    ["Urine Output", vital?.urineOutput ?? ""],
  ];

  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-1">
      {rows.map(([label, value]) => (
        <PrintField key={label} label={label} value={value} />
      ))}
    </div>
  );
}

function PrintTable({
  head,
  rows,
}: {
  head: string[];
  rows: (string | undefined)[][];
}) {
  if (rows.length === 0) return null;

  return (
    <table className="w-full border-collapse">
      <thead>
        <tr>
          {head.map((column) => (
            <th
              key={column}
              className="border border-[#999999] bg-[#f2f2f2] px-1.5 py-0.5 text-left text-[9px] font-bold uppercase tracking-wide"
            >
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, cellIndex) => (
              <td
                key={cellIndex}
                className="border border-[#999999] px-1.5 py-0.5 text-[10px]"
              >
                {cell || "—"}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function DischargeSummaryDocument({
  patient,
  data,
  records,
}: {
  patient: Patient;
  data: DischargeSummaryData;
  records: ClinicalRecords;
}) {
  const template = getDischargeTemplate(data.templateId);
  const vitals = sortVitalsByTime(records.vitals);
  const firstVital = vitals[0];
  const lastVital = vitals[vitals.length - 1];
  const sections = template.sections;

  const has = (id: (typeof sections)[number]) => sections.includes(id);

  const age = getAge(patient.dateOfBirth);
  const dischargeDate = formatPrintDate(
    data.updatedAt || new Date().toISOString(),
  );
  const admittedAt = formatPrintDate(patient.admission?.admittedAt ?? "");

  return (
    <div className="mx-auto max-w-[800px] bg-white p-6 font-sans text-[#1a1a1a]">
      <div className="border-2 border-[#1a1a1a] px-4 py-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-full bg-[#4c1711] text-[13px] font-bold text-white">
                A
              </div>
              <div>
                <div className="text-[14px] font-bold leading-tight">
                  ANEXRA MULTI-SPECIALITY HOSPITAL
                </div>
                <div className="text-[9px] text-[#444444]">
                  123, Janpath Road, New Delhi 110001 | 1800-123-4567 |
                  care@anexra.example
                </div>
              </div>
            </div>
          </div>
          <div className="text-right text-[9px] text-[#444444]">
            <div className="text-[10px] font-bold text-[#1a1a1a]">
              DISCHARGE SUMMARY
            </div>
            <div>{template.name}</div>
            <div>UHID: {patient.uhid}</div>
            <div>Date: {dischargeDate}</div>
          </div>
        </div>
      </div>

      <div className="mt-3 border border-[#1a1a1a]">
        <div className="border-b border-[#1a1a1a] bg-[#f2f2f2] px-2 py-1 text-[10px] font-bold uppercase tracking-wider">
          Patient Information
        </div>
        <div className="grid grid-cols-3 gap-x-3 gap-y-1.5 p-2">
          <PrintField
            label="Patient Name"
            value={getPatientFullName(patient)}
          />
          <PrintField
            label="Age / Sex"
            value={`${age ?? "—"} yrs / ${GENDER_LABELS[patient.gender] ?? "—"}`}
          />
          <PrintField
            label="Blood Group"
            value={patient.bloodGroup}
          />
          <PrintField
            label="Marital Status"
            value={MARITAL_STATUS_LABELS[patient.maritalStatus] ?? "—"}
          />
          <PrintField
            label="Occupation"
            value={patient.occupation}
          />
          <PrintField
            label="Phone"
            value={patient.phone}
          />
          <PrintField
            label="Address"
            value={`${patient.addressLine}, ${patient.city}`}
          />
          <PrintField
            label="Admission Type"
            value={
              patient.admission
                ? ADMISSION_TYPE_LABELS[patient.admission.type]
                : "—"
            }
          />
          <PrintField
            label="Ward / Bed"
            value={
              patient.admission
                ? `${patient.admission.ward} / ${patient.admission.bedNumber}`
                : "—"
            }
          />
          <PrintField
            label="Admitted On"
            value={admittedAt}
          />
          <PrintField
            label="Discharged On"
            value={dischargeDate}
          />
          <PrintField
            label="Consultant"
            value={patient.admission?.consultantName}
          />
        </div>
      </div>

      {has("disposition") ? (
        <PrintBlock title="Discharge Disposition">
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            <PrintField
              label="Reason for Discharge"
              value={data.dischargeType}
            />
            <PrintField
              label="Discharge Other Details"
              value={data.dischargeOtherDetails}
            />
          </div>
        </PrintBlock>
      ) : null}

      {has("mlc") ? (
        <PrintBlock title="MLC Details">
          <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
            <PrintField label="Police Case No" value={data.mlcPoliceNo} />
            <PrintField label="Other Details" value={data.mlcOtherDetails} />
          </div>
          <div className="mt-1">
            <PrintField
              label="Additional Remarks"
              value={data.mlcAdditionalRemarks}
            />
          </div>
        </PrintBlock>
      ) : null}

      {has("diagnosis") ? (
        <PrintBlock title="Diagnosis">
          {data.diagnoses.length === 0 ? (
            <p className="text-[11px] italic text-[#444444]">—</p>
          ) : (
            <ul className="ml-4 list-decimal space-y-0.5 text-[11px]">
              {data.diagnoses.map((diagnosis) => (
                <li key={diagnosis.id}>
                  {diagnosis.text}
                  {diagnosis.icdCode ? (
                    <span className="text-[#444444]">
                      {" "}
                      [{diagnosis.icdCode}]
                    </span>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </PrintBlock>
      ) : null}

      {has("allergies") ? (
        <PrintBlock title="Allergies">
          <PrintNone hidden={data.noKnownAllergies} />
          <PrintList items={data.allergies} />
        </PrintBlock>
      ) : null}

      {has("chiefComplaints") ? (
        <PrintBlock title="Chief Complaints">
          <p className="text-[11px] whitespace-pre-wrap">
            {data.chiefComplaints || "—"}
          </p>
        </PrintBlock>
      ) : null}

      {has("existingConditions") ? (
        <PrintBlock title="Medical History">
          <PrintNone hidden={data.noKnownExistingConditions} />
          <PrintList items={data.existingConditions} />
        </PrintBlock>
      ) : null}

      {has("familyHistory") ? (
        <PrintBlock title="Family History">
          <PrintNone hidden={data.noKnownFamilyHistory} />
          <PrintList items={data.familyHistory} />
        </PrintBlock>
      ) : null}

      {has("surgicalHistory") ? (
        <PrintBlock title="Surgical History">
          <PrintNone hidden={data.noKnownSurgicalHistory} />
          <PrintList items={data.surgicalHistory} />
        </PrintBlock>
      ) : null}

      {has("socialHistory") ? (
        <PrintBlock title="Social History">
          <PrintNone hidden={data.noKnownSocialHistory} />
          <PrintList items={data.socialHistory} />
        </PrintBlock>
      ) : null}

      {has("firstVitals") ? (
        <PrintBlock title="First Vitals (Date of Admission)">
          <p className="mb-1 text-[10px] text-[#444444]">
            Recorded on:{" "}
            {firstVital?.createdAt
              ? formatVitalDate(firstVital.createdAt)
              : "Not recorded"}
          </p>
          <PrintVitals vital={firstVital} />
        </PrintBlock>
      ) : null}

      {has("courseInHospital") ? (
        <PrintBlock title="Course in Hospital">
          <p className="text-[11px] whitespace-pre-wrap">
            {data.courseInHospital || "—"}
          </p>
        </PrintBlock>
      ) : null}

      {has("treatmentCourse") ? (
        <PrintBlock title="Treatment Course">
          {data.treatmentCourse.length === 0 ? (
            <p className="text-[11px] italic text-[#444444]">—</p>
          ) : (
            <ul className="ml-4 list-disc space-y-0.5 text-[11px]">
              {data.treatmentCourse.map((entry) => (
                <li key={entry.id}>
                  <span className="font-semibold">
                    {entry.date ? formatPrintDate(entry.date) : "—"}:
                  </span>{" "}
                  {entry.text || "—"}
                </li>
              ))}
            </ul>
          )}
        </PrintBlock>
      ) : null}

      {has("surgeryDetails") ? (
        <PrintBlock title="Surgery Details">
          <PrintList items={data.surgeryDetails} />
          <div className="mt-1">
            <PrintField label="Surgery Remarks" value={data.surgeryRemarks} />
          </div>
        </PrintBlock>
      ) : null}

      {has("labResults") ? (
        <PrintBlock title="Lab Results">
          <PrintTable
            head={["Test", "Result", "Date"]}
            rows={data.labResults.map((result) => [
              result.name,
              result.value,
              formatPrintDate(result.date),
            ])}
          />
        </PrintBlock>
      ) : null}

      {has("radiologyResults") ? (
        <PrintBlock title="Radiology Results">
          <PrintTable
            head={["Study", "Findings", "Date"]}
            rows={data.radiologyResults.map((result) => [
              result.name,
              result.findings,
              formatPrintDate(result.date),
            ])}
          />
        </PrintBlock>
      ) : null}

      {has("conditionAtDischarge") ? (
        <PrintBlock title="Condition at the Time of Discharge">
          <p className="text-[11px] whitespace-pre-wrap">
            {data.conditionAtDischarge || "—"}
          </p>
        </PrintBlock>
      ) : null}

      {has("lastVitals") ? (
        <PrintBlock title="Last Vitals (Date of Discharge)">
          <p className="mb-1 text-[10px] text-[#444444]">
            Recorded on:{" "}
            {lastVital?.createdAt
              ? formatVitalDate(lastVital.createdAt)
              : "Not recorded"}
          </p>
          <PrintVitals vital={lastVital} />
        </PrintBlock>
      ) : null}

      {has("dischargeMedications") ? (
        <PrintBlock title="Discharge Medications">
          <PrintTable
            head={[
              "Drug",
              "Strength",
              "Dose",
              "Route",
              "Frequency",
              "Duration",
              "Instructions",
            ]}
            rows={data.dischargeMedications.map((medication) => [
              medication.name,
              medication.strength,
              medication.dose,
              medication.route,
              medication.frequency,
              medication.duration,
              medication.instructions,
            ])}
          />
        </PrintBlock>
      ) : null}

      {has("forms") ? (
        <PrintBlock title="Forms">
          <PrintList
            items={data.forms.map((form) => ({
              id: form.id,
              text: form.name,
            }))}
          />
          <div className="mt-1">
            <PrintField label="Forms Remarks" value={data.formsRemarks} />
          </div>
        </PrintBlock>
      ) : null}

      {has("referrals") ? (
        <PrintBlock title="Referrals">
          <p className="text-[11px] whitespace-pre-wrap">
            {data.referrals || "—"}
          </p>
        </PrintBlock>
      ) : null}

      {has("adviceFollowups") ? (
        <PrintBlock title="Advice and Follow-up">
          <p className="text-[11px] whitespace-pre-wrap">
            {data.adviceFollowups || "—"}
          </p>
        </PrintBlock>
      ) : null}

      <div className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <div className="border-t border-[#1a1a1a] pt-1 text-[11px] font-semibold">
            {data.preparedByDoctor || "Prepared by Doctor"}
          </div>
          <div className="text-[9px] uppercase tracking-wide text-[#444444]">
            Doctor Signature &amp; Seal
          </div>
        </div>

        <div>
          <div className="border-t border-[#1a1a1a] pt-1 text-[11px] font-semibold">
            {data.patientAttenderName || "Patient / Attender"}
          </div>
          <div className="text-[9px] uppercase tracking-wide text-[#444444]">
            Patient / Attender Signature
          </div>
        </div>
      </div>

      <div className="mt-5 border border-[#1a1a1a] px-2.5 py-2">
        <div className="flex items-center justify-between gap-2">
          <div className="text-[11px] font-bold">
            PLEASE CARRY THIS CARD FOR EVERY HOSPITAL VISIT
          </div>
          <div className="text-[10px]">
            Emergency:{" "}
            <span className="font-bold">
              {patient.emergencyContact.phone || "108"}
            </span>{" "}
            | Hospital: 1800-123-4567
          </div>
        </div>
        <div className="mt-1 border-t border-dashed border-[#999999] pt-1 text-[9px] text-[#444444]">
          हिंदी: अस्पताल की प्रत्येक यात्रा के लिए यह कार्ड साथ रखें। |
          ಕನ್ನಡ: ಪ್ರತಿ ಆಸ್ಪತ್ರೆ ಭೇಟಿಗೂ ಈ ಕಾರ್ಡನ್ನು ಕೊಂಡೊಯ್ಯಿರಿ. | தமிழ்:
          மருத்துவமனை வருகை ஒவ்வொன்றிலும் இந்த அட்டையை எடுத்துச் செல்லுங்கள்.
        </div>
      </div>
    </div>
  );
}
