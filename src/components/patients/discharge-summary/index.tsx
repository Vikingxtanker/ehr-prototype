"use client";

import * as React from "react";
import { CheckCircle2, Eye, Loader2, Printer, Save } from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { useClinicalLoaded, useClinicalRecords } from "@/hooks/use-clinical-records";

import { DischargeSummaryHeader } from "@/components/patients/discharge-summary/discharge-summary-header";
import { DischargeSections } from "@/components/patients/discharge-summary/sections-registry";
import { DischargeSummaryDocument } from "@/components/patients/discharge-summary/print-document";
import { KeyFindingsDialog } from "@/components/patients/discharge-summary/key-findings-dialog";

import { saveDischargeSummary } from "@/lib/patients/clinical-store";
import {
  getDischargeTemplate,
  seedDischargeSummary,
  type DischargeSummaryData,
} from "@/lib/patients/discharge-summary";
import { getSession } from "@/lib/auth/demo-auth";
import { formatIST } from "@/lib/patients/audit";
import type { Patient } from "@/lib/types/patient";

function DischargeSummaryPreview({
  open,
  onOpenChange,
  onPrint,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onPrint: () => void;
  children: React.ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-[#4c1711]">
            Preview Discharge Summary
          </DialogTitle>
        </DialogHeader>

        <div className="max-h-[65vh] overflow-y-auto rounded-[6px] border border-[#e5c5c5]">
          {children}
        </div>

        <div className="mt-2 flex justify-end gap-2">
          <Button
            variant="outline"
            onClick={onPrint}
            className="gap-1.5 border-[#e5c5c5] text-[#4c1711]"
          >
            <Printer className="size-3.5" />
            Print
          </Button>
          <DialogClose asChild>
            <Button variant="anexra">Close</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function DischargeSummary({ patient }: { patient: Patient }) {
  const records = useClinicalRecords(patient.id);
  const loaded = useClinicalLoaded(patient.id);

  const [summary, setSummary] = React.useState<DischargeSummaryData | null>(
    null,
  );
  const [previewOpen, setPreviewOpen] = React.useState(false);
  const [keyFindingsOpen, setKeyFindingsOpen] = React.useState(false);
  const [savedAt, setSavedAt] = React.useState<string | null>(null);
  const [initialized, setInitialized] = React.useState(false);

  if (!initialized && loaded) {
    const saved = records.dischargeSummaries[0];

    if (saved) {
      setSummary(saved.data);
    } else {
      const doctorName = getSession()?.name ?? "";

      setSummary(seedDischargeSummary(patient, records, { doctorName }));
    }

    setInitialized(true);
  }

  const template = summary
    ? getDischargeTemplate(summary.templateId)
    : getDischargeTemplate("rhc");

  const patch = React.useCallback(
    (next: Partial<DischargeSummaryData>) => {
      setSummary((previous) =>
        previous ? { ...previous, ...next } : previous,
      );
    },
    [],
  );

  const handleSaveDraft = () => {
    if (!summary) return;

    const actor = getSession()?.name ?? "Unknown";

    saveDischargeSummary(patient.id, { ...summary, status: "Draft" }, actor);
    setSavedAt(new Date().toISOString());
    toast.success("Discharge summary saved as draft");
  };

  const handlePrint = () => {
    window.print();
  };

  if (!summary) {
    return (
      <div className="flex h-48 items-center justify-center gap-2 text-[12px] text-[#87565b]">
        <Loader2 className="size-4 animate-spin" />
        Loading discharge summary...
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-28">
      <DischargeSummaryHeader
        templateId={summary.templateId}
        onTemplateChange={(templateId) => patch({ templateId })}
        onPrint={handlePrint}
        onPreview={() => setPreviewOpen(true)}
        onKeyFindings={() => setKeyFindingsOpen(true)}
      />

      <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#87565b]">
        <Badge
          variant="outline"
          className="rounded-[4px] border-[#e5c5c5] px-1.5 py-0 text-[9px] font-semibold uppercase tracking-wide text-[#4c1711]"
        >
          {summary.status}
        </Badge>

        {savedAt ? (
          <span className="flex items-center gap-1">
            <CheckCircle2 className="size-3.5 text-[#2e7d32]" />
            Last saved {formatIST(savedAt)}
          </span>
        ) : (
          <span>Auto-populated from patient and clinical records.</span>
        )}
      </div>

      <DischargeSections
        template={template}
        patient={patient}
        records={records}
        data={summary}
        onChange={patch}
      />

      <KeyFindingsDialog
        data={keyFindingsOpen ? summary : null}
        onOpenChange={setKeyFindingsOpen}
      />

      <DischargeSummaryPreview
        open={previewOpen}
        onOpenChange={setPreviewOpen}
        onPrint={handlePrint}
      >
        <DischargeSummaryDocument
          patient={patient}
          data={summary}
          records={records}
        />
      </DischargeSummaryPreview>

      <div className="print-only">
        <div id="print-area">
          <DischargeSummaryDocument
            patient={patient}
            data={summary}
            records={records}
          />
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#e5c5c5] bg-[#fdfaf8]/95 px-4 py-2.5 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
          <span className="text-[10px] text-[#b8acac] sm:mr-auto">
            Fields auto-suggested from patient records — editable before print.
          </span>

          <div className="flex flex-wrap items-center justify-end gap-2">
            <Button
              variant="outline"
              onClick={() => setPreviewOpen(true)}
              className="h-8 gap-1.5 rounded-[6px] border-[#e5c5c5] text-[11px] font-semibold text-[#4c1711] shadow-none"
            >
              <Eye className="size-3.5" />
              PREVIEW
            </Button>

            <Button
              variant="anexra"
              onClick={handleSaveDraft}
              className="h-8 gap-1.5 rounded-[6px] text-[11px] font-semibold"
            >
              <Save className="size-3.5" />
              SAVE AS DRAFT
            </Button>

            <Button
              onClick={handlePrint}
              className="h-8 gap-1.5 rounded-[6px] bg-[#d9534f] text-[11px] font-semibold text-white shadow-none hover:bg-[#c94440]"
            >
              <Printer className="size-3.5" />
              PRINT DISCHARGE SUMMARY
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
