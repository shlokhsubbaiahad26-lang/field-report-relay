import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BANGALORE_PINCODES, pincodeLocation } from "@/lib/bangalore-pincodes";
import { cn } from "@/lib/utils";

export const OTHER_LOCATION = "__other__";

interface LocationPickerProps {
  id: string;
  /** A pincode location, OTHER_LOCATION, or "" when nothing is chosen. */
  value: string;
  invalid: boolean;
  describedBy: string | undefined;
  onChange: (value: string) => void;
}

function triggerText(value: string): string {
  if (value === "") return "Search pincode or area…";
  if (value === OTHER_LOCATION) return "Other — type a location";
  return value;
}

/** Plain "contains" matching, so "kora" lists only areas with that text. */
function matchesSearch(value: string, search: string): number {
  return value.toLowerCase().includes(search.trim().toLowerCase()) ? 1 : 0;
}

export function LocationPicker({ id, value, invalid, describedBy, onChange }: LocationPickerProps) {
  const [open, setOpen] = useState(false);

  const choose = (next: string) => {
    onChange(next);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-haspopup="listbox"
          aria-invalid={invalid ? "true" : "false"}
          aria-describedby={describedBy}
          className={cn(
            "field mt-1.5 flex items-center justify-between gap-2 text-left",
            value === "" && "text-muted-foreground",
          )}
        >
          <span className="min-w-0 truncate">{triggerText(value)}</span>
          <ChevronsUpDown className="size-4 shrink-0 opacity-60" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-(--radix-popover-trigger-width) min-w-72 p-0">
        <Command filter={matchesSearch}>
          <CommandInput placeholder="Type a pincode or area name…" />
          <CommandList id={`${id}-list`}>
            <CommandEmpty>No Bangalore pincode matches. Choose “Other” below.</CommandEmpty>
            <CommandGroup heading="Bangalore pincodes">
              {BANGALORE_PINCODES.map((entry) => {
                const location = pincodeLocation(entry);
                return (
                  <CommandItem
                    key={entry.pincode}
                    value={`${entry.pincode} ${entry.areas.join(" ")}`}
                    onSelect={() => choose(location)}
                  >
                    <Check
                      className={cn(value === location ? "opacity-100" : "opacity-0")}
                      aria-hidden="true"
                    />
                    <span className="font-mono">{entry.pincode}</span>
                    <span className="min-w-0 truncate">{entry.areas.join(", ")}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
            <CommandGroup forceMount>
              <CommandItem
                forceMount
                value="other type a location"
                onSelect={() => choose(OTHER_LOCATION)}
              >
                <Check
                  className={cn(value === OTHER_LOCATION ? "opacity-100" : "opacity-0")}
                  aria-hidden="true"
                />
                Other — type a location
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
