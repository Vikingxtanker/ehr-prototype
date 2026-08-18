"use client";

import type { ClinicalRecords } from "@/lib/patients/clinical-store";
import type { Patient } from "@/lib/types/patient";

import {
  sortVitalsByTime,
  type DischargeSummaryData,
  type DischargeTemplate,
} from "@/lib/patients/discharge-summary";

import { DischargeDispositionSection } from "@/components/patients/discharge-summary/discharge-disposition-section";
import { MLCDetailsSection } from "@/components/patients/discharge-summary/mlc-details-section";
import { DiagnosisSection } from "@/components/patients/discharge-summary/diagnosis-section";
import { AllergiesSection } from "@/components/patients/discharge-summary/allergies-section";
import { ChiefComplaintsSection } from "@/components/patients/discharge-summary/chief-complaints-section";
import { MedicalHistorySection } from "@/components/patients/discharge-summary/medical-history-section";
import { FamilyHistorySection } from "@/components/patients/discharge-summary/family-history-section";
import { SurgicalHistorySection } from "@/components/patients/discharge-summary/surgical-history-section";
import { SocialHistorySection } from "@/components/patients/discharge-summary/social-history-section";
import { VitalsSection } from "@/components/patients/discharge-summary/vitals-section";
import { HospitalCourseSection } from "@/components/patients/discharge-summary/hospital-course-section";
import { TreatmentCourseSection } from "@/components/patients/discharge-summary/treatment-course-section";
import { SurgeryDetailsSection } from "@/components/patients/discharge-summary/surgery-details-section";
import { LabResultsSection } from "@/components/patients/discharge-summary/lab-results-section";
import { RadiologyResultsSection } from "@/components/patients/discharge-summary/radiology-results-section";
import { DischargeConditionSection } from "@/components/patients/discharge-summary/discharge-condition-section";
import { DischargeMedicationsSection } from "@/components/patients/discharge-summary/discharge-medications-section";
import { FormsSection } from "@/components/patients/discharge-summary/forms-section";
import { ReferralsSection } from "@/components/patients/discharge-summary/referrals-section";
import { AdviceFollowupSection } from "@/components/patients/discharge-summary/advice-followup-section";
import { DoctorSignatureSection } from "@/components/patients/discharge-summary/doctor-signature-section";
import { EmergencyContactSection } from "@/components/patients/discharge-summary/emergency-contact-section";

export function DischargeSections({
  template,
  patient,
  records,
  data,
  onChange,
}: {
  template: DischargeTemplate;
  patient: Patient;
  records: ClinicalRecords;
  data: DischargeSummaryData;
  onChange: (patch: Partial<DischargeSummaryData>) => void;
}) {
  const vitals = sortVitalsByTime(records.vitals);
  const firstVital = vitals[0];
  const lastVital = vitals[vitals.length - 1];

  return (
    <div className="space-y-2">
      {template.sections.map((id) => {
        const props = { data, onChange };

        switch (id) {
          case "disposition":
            return <DischargeDispositionSection key={id} {...props} />;
          case "mlc":
            return <MLCDetailsSection key={id} {...props} />;
          case "diagnosis":
            return <DiagnosisSection key={id} {...props} />;
          case "allergies":
            return <AllergiesSection key={id} {...props} />;
          case "chiefComplaints":
            return <ChiefComplaintsSection key={id} {...props} />;
          case "existingConditions":
            return <MedicalHistorySection key={id} {...props} />;
          case "familyHistory":
            return <FamilyHistorySection key={id} {...props} />;
          case "surgicalHistory":
            return <SurgicalHistorySection key={id} {...props} />;
          case "socialHistory":
            return <SocialHistorySection key={id} {...props} />;
          case "firstVitals":
            return (
              <VitalsSection
                key={id}
                mode="first"
                vital={firstVital}
                recordedAt={firstVital?.createdAt}
              />
            );
          case "courseInHospital":
            return <HospitalCourseSection key={id} {...props} />;
          case "treatmentCourse":
            return <TreatmentCourseSection key={id} {...props} />;
          case "surgeryDetails":
            return <SurgeryDetailsSection key={id} {...props} />;
          case "labResults":
            return <LabResultsSection key={id} {...props} />;
          case "radiologyResults":
            return <RadiologyResultsSection key={id} {...props} />;
          case "conditionAtDischarge":
            return <DischargeConditionSection key={id} {...props} />;
          case "lastVitals":
            return (
              <VitalsSection
                key={id}
                mode="last"
                vital={lastVital}
                recordedAt={lastVital?.createdAt}
              />
            );
          case "dischargeMedications":
            return <DischargeMedicationsSection key={id} {...props} />;
          case "forms":
            return <FormsSection key={id} {...props} />;
          case "referrals":
            return <ReferralsSection key={id} {...props} />;
          case "adviceFollowups":
            return <AdviceFollowupSection key={id} {...props} />;
          case "doctorSignature":
            return <DoctorSignatureSection key={id} {...props} />;
          case "emergencyContact":
            return (
              <EmergencyContactSection
                key={id}
                {...props}
                contact={patient.emergencyContact}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
