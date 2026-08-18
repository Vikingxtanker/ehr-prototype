"use client";

import * as React from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";

import { cn } from "@/lib/utils";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";

import { DISCHARGE_TEMPLATES } from "@/lib/patients/discharge-summary";

export function DischargeSummaryFormSelector({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = React.useState(false);

  const selected = DISCHARGE_TEMPLATES.find(
    (template) => template.id === value,
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="h-8 w-full justify-between gap-2 rounded-[6px] border-[#e5c5c5] bg-white text-left text-[12px] font-medium text-[#4c1711] shadow-none hover:bg-[#fdfaf8] md:w-[340px]"
        >
          <span className="flex min-w-0 items-center gap-2">
            <Search className="size-3.5 shrink-0 text-[#87565b]" />
            <span className="truncate">
              {selected?.name ?? "Select form template..."}
            </span>
          </span>

          <ChevronsUpDown className="size-3.5 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        data-lenis-prevent
        align="start"
        className="w-[var(--radix-popover-trigger-width)] p-0"
      >
        <Command>
          <CommandInput placeholder="Search form template..." />

          <CommandList
            data-lenis-prevent
            onWheel={(event) => event.stopPropagation()}
            className="max-h-64 overflow-y-auto"
          >
            <CommandEmpty>No templates found.</CommandEmpty>

            <ScrollArea
              data-lenis-prevent
              className="h-auto"
              onTouchMove={(event) => event.stopPropagation()}
            >
              <CommandGroup>
                {DISCHARGE_TEMPLATES.map((template) => (
                  <CommandItem
                    key={template.id}
                    value={template.name}
                    onSelect={() => {
                      onChange(template.id);
                      setOpen(false);
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === template.id
                          ? "opacity-100"
                          : "opacity-0",
                      )}
                    />

                    <div className="flex flex-col">
                      <span className="text-[13px] text-[#2b0b08]">
                        {template.name}
                      </span>
                      <span className="text-[11px] text-[#b8acac]">
                        {template.description}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            </ScrollArea>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
