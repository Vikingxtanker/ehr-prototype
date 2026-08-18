"use client";

import { AlertCircle, HeartPulse } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import type { DischargeSummaryData } from "@/lib/patients/discharge-summary";

function FindingsBlock({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="text-[10px] font-bold uppercase tracking-wider text-[#87565b]">
        {title}
      </div>
      <div className="mt-0.5 text-[12px] text-[#2b0b08]">{children}</div>
    </div>
  );
}

export function KeyFindingsDialog({
  data,
  onOpenChange,
}: {
  data: DischargeSummaryData | null;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Dialog open={data !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-[#4c1711]">
            <HeartPulse className="size-4" />
            Key Findings
          </DialogTitle>
        </DialogHeader>

        {data && (
          <div className="max-h-[55vh] space-y-3 overflow-y-auto">
            <div className="flex items-start gap-2 rounded-[6px] border border-[#e5bcbc] bg-[#fff7f7] px-3 py-2 text-[11px] text-[#a05050]">
              <AlertCircle className="mt-0.5 size-3.5 shrink-0" />
              <span>
                Snapshot of the most relevant findings from the active
                discharge summary.
              </span>
            </div>

            <FindingsBlock title="Diagnosis">
              {data.diagnoses.length === 0 ? (
                "—"
              ) : (
                <ul className="ml-4 list-disc space-y-0.5">
                  {data.diagnoses.map((diagnosis) => (
                    <li key={diagnosis.id}>{diagnosis.text || "—"}</li>
                  ))}
                </ul>
              )}
            </FindingsBlock>

            <FindingsBlock title="Allergies">
              {data.noKnownAllergies
                ? "None known"
                : data.allergies.length === 0
                  ? "—"
                  : data.allergies.map((allergy) => allergy.text).join(", ")}
            </FindingsBlock>

            <FindingsBlock title="Existing Conditions">
              {data.noKnownExistingConditions
                ? "None known"
                : data.existingConditions.length === 0
                  ? "—"
                  : data.existingConditions
                      .map((condition) => condition.text)
                      .join(", ")}
            </FindingsBlock>

            <FindingsBlock title="Discharge Medications">
              {data.dischargeMedications.length === 0 ? (
                "—"
              ) : (
                <ul className="ml-4 list-disc space-y-0.5">
                  {data.dischargeMedications.map((medication) => (
                    <li key={medication.id}>
                      {medication.name || "—"}
                      {medication.strength
                        ? ` ${medication.strength}`
                        : ""}{" "}
                      — {medication.dose || "—"} {medication.route || ""}{" "}
                      {medication.frequency ? `, ${medication.frequency}` : ""}
                    </li>
                  ))}
                </ul>
              )}
            </FindingsBlock>

            <FindingsBlock title="Condition at Discharge">
              {data.conditionAtDischarge || "—"}
            </FindingsBlock>

            <FindingsBlock title="Advice and Follow-up">
              {data.adviceFollowups || "—"}
            </FindingsBlock>
          </div>
        )}

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
