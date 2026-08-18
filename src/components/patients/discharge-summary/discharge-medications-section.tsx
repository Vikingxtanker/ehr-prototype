"use client";

import { Plus, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

import {
  SectionCard,
  fieldCls,
  type DischargeSectionProps,
} from "@/components/patients/discharge-summary/section";

const COLUMNS = [
  "Drug",
  "Strength",
  "Dose",
  "Route",
  "Frequency",
  "Duration",
  "Instructions",
] as const;

export function DischargeMedicationsSection({
  data,
  onChange,
}: DischargeSectionProps) {
  const update = (
    id: string,
    patch: Partial<
      (typeof data.dischargeMedications)[number]
    >,
  ) =>
    onChange({
      dischargeMedications: data.dischargeMedications.map((medication) =>
        medication.id === id
          ? { ...medication, ...patch }
          : medication,
      ),
    });

  const remove = (id: string) =>
    onChange({
      dischargeMedications: data.dischargeMedications.filter(
        (medication) => medication.id !== id,
      ),
    });

  const add = () =>
    onChange({
      dischargeMedications: [
        ...data.dischargeMedications,
        {
          id: crypto.randomUUID(),
          name: "",
          strength: "",
          dose: "",
          route: "",
          frequency: "",
          duration: "",
          instructions: "",
        },
      ],
    });

  return (
    <SectionCard
      id="dischargeMedications"
      label="Discharge Medications"
      required
      action={
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={add}
          className="h-6 gap-1 rounded-[4px] px-1.5 text-[10px] font-semibold text-[#d9534f] hover:bg-[#f4efee]"
        >
          <Plus className="size-3" />
          MEDICATION
        </Button>
      }
    >
      {data.dischargeMedications.length === 0 ? (
        <p className="rounded-[4px] border border-dashed border-[#e5c5c5] px-2 py-2 text-[12px] italic text-[#b8acac]">
          No discharge medications prescribed.
        </p>
      ) : null}

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse">
          <thead>
            <tr>
              {COLUMNS.map((column) => (
                <th
                  key={column}
                  className="px-1.5 pb-1 text-left text-[9px] font-semibold uppercase tracking-wider text-[#87565b]"
                >
                  {column}
                </th>
              ))}
              <th className="w-6" />
            </tr>
          </thead>
          <tbody>
            {data.dischargeMedications.map((medication) => (
              <tr key={medication.id}>
                <td className="px-1.5 py-0.5">
                  <Input
                    value={medication.name}
                    onChange={(event) =>
                      update(medication.id, { name: event.target.value })
                    }
                    placeholder="Drug"
                    className={fieldCls}
                  />
                </td>
                <td className="px-1.5 py-0.5">
                  <Input
                    value={medication.strength}
                    onChange={(event) =>
                      update(medication.id, {
                        strength: event.target.value,
                      })
                    }
                    placeholder="Strength"
                    className={cn(fieldCls, "w-[90px]")}
                  />
                </td>
                <td className="px-1.5 py-0.5">
                  <Input
                    value={medication.dose}
                    onChange={(event) =>
                      update(medication.id, { dose: event.target.value })
                    }
                    placeholder="Dose"
                    className={cn(fieldCls, "w-[90px]")}
                  />
                </td>
                <td className="px-1.5 py-0.5">
                  <Input
                    value={medication.route}
                    onChange={(event) =>
                      update(medication.id, { route: event.target.value })
                    }
                    placeholder="Route"
                    className={cn(fieldCls, "w-[90px]")}
                  />
                </td>
                <td className="px-1.5 py-0.5">
                  <Input
                    value={medication.frequency}
                    onChange={(event) =>
                      update(medication.id, {
                        frequency: event.target.value,
                      })
                    }
                    placeholder="Frequency"
                    className={cn(fieldCls, "w-[100px]")}
                  />
                </td>
                <td className="px-1.5 py-0.5">
                  <Input
                    value={medication.duration}
                    onChange={(event) =>
                      update(medication.id, {
                        duration: event.target.value,
                      })
                    }
                    placeholder="Duration"
                    className={cn(fieldCls, "w-[90px]")}
                  />
                </td>
                <td className="px-1.5 py-0.5">
                  <Input
                    value={medication.instructions}
                    onChange={(event) =>
                      update(medication.id, {
                        instructions: event.target.value,
                      })
                    }
                    placeholder="Instructions"
                    className={fieldCls}
                  />
                </td>
                <td className="px-1 py-0.5">
                  <button
                    type="button"
                    onClick={() => remove(medication.id)}
                    aria-label="Remove medication"
                    className="text-[#b8acac] transition-colors hover:text-[#d9534f]"
                  >
                    <X className="size-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionCard>
  );
}
