"use client";

import type {
  ClinicalRecords,
  Diagnosis,
  Medication,
  VitalReading,
} from "@/lib/patients/clinical-store";
import type { Patient } from "@/lib/types/patient";

export type DischargeSummaryStatus = "Draft" | "Final";

export type DischargeSectionId =
  | "disposition"
  | "mlc"
  | "diagnosis"
  | "allergies"
  | "chiefComplaints"
  | "existingConditions"
  | "familyHistory"
  | "surgicalHistory"
  | "socialHistory"
  | "firstVitals"
  | "courseInHospital"
  | "treatmentCourse"
  | "surgeryDetails"
  | "labResults"
  | "radiologyResults"
  | "conditionAtDischarge"
  | "lastVitals"
  | "dischargeMedications"
  | "forms"
  | "referrals"
  | "adviceFollowups"
  | "doctorSignature"
  | "emergencyContact";

export interface DischargeTemplate {
  id: string;
  name: string;
  description: string;
  sections: DischargeSectionId[];
}

export interface DischargeRecord {
  id: string;
  text: string;
}

export interface DiagnosisRecord extends DischargeRecord {
  icdCode?: string;
}

export interface TreatmentCourseRecord extends DischargeRecord {
  date?: string;
}

export interface DischargeMedicationRecord {
  id: string;
  name: string;
  strength: string;
  dose: string;
  route: string;
  frequency: string;
  duration: string;
  instructions: string;
}

export interface LabResultRecord {
  id: string;
  name: string;
  value: string;
  date: string;
}

export interface RadiologyResultRecord {
  id: string;
  name: string;
  findings: string;
  date: string;
}

export interface FormRecord {
  id: string;
  name: string;
}

export interface DischargeSummaryData {
  templateId: string;
  status: DischargeSummaryStatus;
  updatedAt: string;
  dischargeType: string;
  dischargeOtherDetails: string;
  mlcPoliceNo: string;
  mlcOtherDetails: string;
  mlcAdditionalRemarks: string;
  diagnoses: DiagnosisRecord[];
  noKnownAllergies: boolean;
  allergies: DischargeRecord[];
  chiefComplaints: string;
  noKnownExistingConditions: boolean;
  existingConditions: DischargeRecord[];
  noKnownFamilyHistory: boolean;
  familyHistory: DischargeRecord[];
  noKnownSurgicalHistory: boolean;
  surgicalHistory: DischargeRecord[];
  noKnownSocialHistory: boolean;
  socialHistory: DischargeRecord[];
  courseInHospital: string;
  treatmentCourse: TreatmentCourseRecord[];
  surgeryDetails: DischargeRecord[];
  surgeryRemarks: string;
  labResults: LabResultRecord[];
  radiologyResults: RadiologyResultRecord[];
  conditionAtDischarge: string;
  dischargeMedications: DischargeMedicationRecord[];
  forms: FormRecord[];
  formsRemarks: string;
  referrals: string;
  adviceFollowups: string;
  preparedByDoctor: string;
  patientAttenderName: string;
}

export interface DischargeSummary {
  id: string;
  templateId: string;
  data: DischargeSummaryData;
  createdAt: string;
  createdBy: string;
  updatedAt?: string;
  updatedBy?: string;
}

export const DISCHARGE_TEMPLATE_ID = "rhc";

export const DISCHARGE_TEMPLATES: DischargeTemplate[] = [
  {
    id: DISCHARGE_TEMPLATE_ID,
    name: "Discharge Summary - RHC",
    description: "Standard discharge summary for routine hospital care.",
    sections: [
      "disposition",
      "mlc",
      "diagnosis",
      "allergies",
      "chiefComplaints",
      "existingConditions",
      "familyHistory",
      "surgicalHistory",
      "socialHistory",
      "firstVitals",
      "courseInHospital",
      "treatmentCourse",
      "surgeryDetails",
      "labResults",
      "radiologyResults",
      "conditionAtDischarge",
      "lastVitals",
      "dischargeMedications",
      "forms",
      "referrals",
      "adviceFollowups",
      "doctorSignature",
      "emergencyContact",
    ],
  },
  {
    id: "hemodialysis",
    name: "Hemodialysis Discharge Summary",
    description: "Discharge summary for patients on hemodialysis.",
    sections: [
      "disposition",
      "diagnosis",
      "allergies",
      "chiefComplaints",
      "existingConditions",
      "familyHistory",
      "socialHistory",
      "firstVitals",
      "courseInHospital",
      "treatmentCourse",
      "labResults",
      "radiologyResults",
      "conditionAtDischarge",
      "lastVitals",
      "dischargeMedications",
      "forms",
      "referrals",
      "adviceFollowups",
      "doctorSignature",
      "emergencyContact",
    ],
  },
  {
    id: "death",
    name: "Death Summary - RHC",
    description: "Summary of events leading to death.",
    sections: [
      "disposition",
      "mlc",
      "diagnosis",
      "allergies",
      "chiefComplaints",
      "existingConditions",
      "familyHistory",
      "surgicalHistory",
      "socialHistory",
      "firstVitals",
      "courseInHospital",
      "treatmentCourse",
      "surgeryDetails",
      "labResults",
      "radiologyResults",
      "lastVitals",
      "forms",
      "doctorSignature",
      "emergencyContact",
    ],
  },
  {
    id: "neonatal",
    name: "Neonatal and Pediatric Discharge Summary",
    description: "Discharge summary for neonatal and pediatric patients.",
    sections: [
      "disposition",
      "diagnosis",
      "allergies",
      "chiefComplaints",
      "existingConditions",
      "familyHistory",
      "firstVitals",
      "courseInHospital",
      "treatmentCourse",
      "labResults",
      "radiologyResults",
      "conditionAtDischarge",
      "lastVitals",
      "dischargeMedications",
      "forms",
      "referrals",
      "adviceFollowups",
      "doctorSignature",
      "emergencyContact",
    ],
  },
  {
    id: "oncology",
    name: "Oncology Discharge Summary",
    description: "Discharge summary for patients under oncology care.",
    sections: [
      "disposition",
      "diagnosis",
      "allergies",
      "chiefComplaints",
      "existingConditions",
      "familyHistory",
      "surgicalHistory",
      "socialHistory",
      "firstVitals",
      "courseInHospital",
      "treatmentCourse",
      "surgeryDetails",
      "labResults",
      "radiologyResults",
      "conditionAtDischarge",
      "lastVitals",
      "dischargeMedications",
      "forms",
      "referrals",
      "adviceFollowups",
      "doctorSignature",
      "emergencyContact",
    ],
  },
];

export const DISCHARGE_TYPES = [
  "Home",
  "Routine Discharge",
  "LAMA",
  "DAMA",
  "Transferred",
  "Death",
] as const;

export function getDischargeTemplate(
  templateId: string,
): DischargeTemplate {
  return (
    DISCHARGE_TEMPLATES.find((template) => template.id === templateId) ??
    DISCHARGE_TEMPLATES[0]
  );
}

function uid(): string {
  return crypto.randomUUID();
}

function recordsToDischargeMedications(
  medications: Medication[],
): DischargeMedicationRecord[] {
  return medications
    .filter((medication) => medication.status !== "Stopped")
    .map((medication) => ({
      id: medication.id,
      name: medication.drug,
      strength: medication.strength ?? "",
      dose: medication.dose,
      route: medication.route,
      frequency: medication.frequency,
      duration: [medication.duration, medication.durationUnit]
        .filter(Boolean)
        .join(" "),
      instructions: medication.instructions ?? "",
    }));
}

function diagnosesToRecords(
  diagnoses: Diagnosis[],
): DiagnosisRecord[] {
  return diagnoses.map((diagnosis) => ({
    id: diagnosis.id,
    text: diagnosis.text,
    icdCode: diagnosis.icdCode ?? "",
  }));
}

export function seedDischargeSummary(
  patient: Patient,
  records: Pick<
    ClinicalRecords,
    "diagnoses" | "medications" | "complaints"
  >,
  options: { templateId?: string; doctorName?: string } = {},
): DischargeSummaryData {
  const templateId = options.templateId ?? DISCHARGE_TEMPLATE_ID;
  const activeComplaints = records.complaints
    .filter((complaint) => !complaint.resolved)
    .map((complaint) => complaint.text)
    .join("; ");

  const chiefComplaints = patient.chiefComplaint || activeComplaints;

  return {
    templateId,
    status: "Draft",
    updatedAt: "",
    dischargeType: DISCHARGE_TYPES[0],
    dischargeOtherDetails: "",
    mlcPoliceNo: "",
    mlcOtherDetails: "",
    mlcAdditionalRemarks: "",
    diagnoses: diagnosesToRecords(records.diagnoses),
    noKnownAllergies: patient.allergies.length === 0,
    allergies: patient.allergies.map((allergy) => ({
      id: uid(),
      text: allergy,
    })),
    chiefComplaints,
    noKnownExistingConditions: patient.chronicConditions.length === 0,
    existingConditions: patient.chronicConditions.map((condition) => ({
      id: uid(),
      text: condition,
    })),
    noKnownFamilyHistory: true,
    familyHistory: [],
    noKnownSurgicalHistory: true,
    surgicalHistory: [],
    noKnownSocialHistory: true,
    socialHistory: [],
    courseInHospital: "",
    treatmentCourse: [],
    surgeryDetails: [],
    surgeryRemarks: "",
    labResults: [],
    radiologyResults: [],
    conditionAtDischarge: "",
    dischargeMedications: recordsToDischargeMedications(
      records.medications,
    ),
    forms: [],
    formsRemarks: "",
    referrals: "",
    adviceFollowups: "",
    preparedByDoctor: options.doctorName ?? "",
    patientAttenderName: patient.emergencyContact.name ?? "",
  };
}

export function sortVitalsByTime(
  vitals: VitalReading[],
): VitalReading[] {
  return [...vitals].sort((a, b) =>
    (a.createdAt ?? "").localeCompare(b.createdAt ?? ""),
  );
}

export function formatVitalDate(value: string): string {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}
