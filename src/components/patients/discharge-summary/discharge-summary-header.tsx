"use client";

import { Eye, FileKey2, Printer, Stethoscope } from "lucide-react";

import { Button } from "@/components/ui/button";

import { DischargeSummaryFormSelector } from "@/components/patients/discharge-summary/discharge-summary-form-selector";

import { getDischargeTemplate } from "@/lib/patients/discharge-summary";

export function DischargeSummaryHeader({
  templateId,
  onTemplateChange,
  onPrint,
  onPreview,
  onKeyFindings,
}: {
  templateId: string;
  onTemplateChange: (templateId: string) => void;
  onPrint: () => void;
  onPreview: () => void;
  onKeyFindings: () => void;
}) {
  const template = getDischargeTemplate(templateId);

  return (
    <div className="space-y-3">
      <div>
        <div className="flex items-center gap-2">
          <Stethoscope className="size-4 text-[#87565b]" />
          <h2 className="text-[14px] font-bold tracking-wide text-[#4c1711]">
            DISCHARGE SUMMARY
          </h2>
        </div>
        <p className="mt-0.5 text-[11px] text-[#87565b]">
          {template.description}
        </p>
      </div>

      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <div className="flex-1">
          <DischargeSummaryFormSelector
            value={templateId}
            onChange={onTemplateChange}
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={onKeyFindings}
            className="h-8 gap-1 rounded-[6px] text-[11px] font-semibold text-[#4c1711] hover:bg-[#f4efee]"
          >
            <FileKey2 className="size-3.5" />
            KEY FINDINGS
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={onPreview}
            className="h-8 gap-1 rounded-[6px] border-[#e5c5c5] text-[11px] font-semibold text-[#4c1711] shadow-none hover:bg-[#fdfaf8]"
          >
            <Eye className="size-3.5" />
            PREVIEW
          </Button>

          <Button
            size="sm"
            onClick={onPrint}
            className="h-8 gap-1 rounded-[6px] bg-[#d9534f] text-[11px] font-semibold text-white shadow-none hover:bg-[#c94440]"
          >
            <Printer className="size-3.5" />
            PRINT
          </Button>
        </div>
      </div>
    </div>
  );
}
