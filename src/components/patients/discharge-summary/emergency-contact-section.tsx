"use client";

import { PhoneCall } from "lucide-react";

import { SectionCard, type DischargeSectionProps } from "@/components/patients/discharge-summary/section";

import type { EmergencyContact } from "@/lib/types/patient";

const MULTILINGUAL_ALERTS = [
  { lang: "हिंदी", text: "अस्पताल की प्रत्येक यात्रा के लिए यह कार्ड साथ रखें।" },
  { lang: "ಕನ್ನಡ", text: "ಪ್ರತಿ ಆಸ್ಪತ್ರೆ ಭೇಟಿಗೂ ಈ ಕಾರ್ಡನ್ನು ಕೊಂಡೊಯ್ಯಿರಿ." },
  { lang: "தமிழ்", text: "மருத்துவமனை வருகை ஒவ்வொன்றிலும் இந்த அட்டையை எடுத்துச் செல்லுங்கள்." },
  { lang: "English", text: "Carry this card for every hospital visit." },
];

export function EmergencyContactSection({
  contact,
}: DischargeSectionProps & { contact?: EmergencyContact }) {
  return (
    <SectionCard id="emergencyContact" label="Emergency Contact" required>
      <div className="grid gap-2.5 sm:grid-cols-3">
        <div className="rounded-[4px] border border-[#e5c5c5] bg-white px-2.5 py-2">
          <div className="text-[9px] font-semibold uppercase tracking-wider text-[#87565b]">
            Emergency Contact
          </div>
          <div className="text-[12px] font-semibold text-[#2b0b08]">
            {contact?.name || "—"}
          </div>
          <div className="text-[11px] text-[#87565b]">
            {contact?.relationship || "—"}
          </div>
        </div>

        <div className="rounded-[4px] border border-[#e5c5c5] bg-white px-2.5 py-2">
          <div className="text-[9px] font-semibold uppercase tracking-wider text-[#87565b]">
            Contact Number
          </div>
          <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#2b0b08]">
            <PhoneCall className="size-3 text-[#d9534f]" />
            {contact?.phone || "—"}
          </div>
        </div>

        <div className="rounded-[4px] border border-[#e5c5c5] bg-white px-2.5 py-2">
          <div className="text-[9px] font-semibold uppercase tracking-wider text-[#87565b]">
            Hospital Emergency
          </div>
          <div className="text-[12px] font-semibold text-[#2b0b08]">
            Call 108 / 112
          </div>
          <div className="text-[11px] text-[#87565b]">
            Emergency &amp; Ambulance
          </div>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <div className="flex items-center gap-2 rounded-[4px] border border-[#d9534f]/40 bg-[#d9534f]/5 px-2.5 py-2">
          <span className="text-[11px] font-bold tracking-wide text-[#d9534f]">
            PLEASE CARRY THIS CARD FOR EVERY HOSPITAL VISIT
          </span>
        </div>

        <div className="grid grid-cols-1 gap-1 rounded-[4px] border border-dashed border-[#e5c5c5] px-2.5 py-2 sm:grid-cols-2">
          {MULTILINGUAL_ALERTS.map((alert) => (
            <div key={alert.lang} className="flex items-baseline gap-1.5">
              <span className="w-12 shrink-0 text-[9px] font-semibold uppercase tracking-wide text-[#87565b]">
                {alert.lang}
              </span>
              <span className="text-[10px] text-[#4c1711]">
                {alert.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
