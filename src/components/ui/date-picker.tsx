import { useState, type ReactNode } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { fmtDate } from "@/lib/date";
import { Calendar } from "./calendar";

export type DatePickerSize = "sm" | "md" | "lg";

const sizeClasses: Record<DatePickerSize, { trigger: string; icon: string }> = {
  sm: { trigger: "h-9 px-2.5 text-xs", icon: "size-3.5" },
  md: { trigger: "h-10 px-3 text-sm", icon: "size-4" },
  lg: { trigger: "h-12 px-4 text-base", icon: "size-5" },
};

export interface DatePickerProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
  placeholder?: string;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  disabledDate?: (date: Date) => boolean;
  /** Display pattern for the selected date, e.g. `dd/MM/yyyy`. */
  inputFormat?: string;
  /** Show the Clear action in the popover. Defaults to `true`. */
  clearable?: boolean;
  size?: DatePickerSize;
  inputPrefix?: ReactNode;
  inputSuffix?: ReactNode;
  className?: string;
  id?: string;
}

export function DatePicker({
  value,
  onChange,
  placeholder = "Pick a date",
  disabled,
  minDate,
  maxDate,
  disabledDate,
  inputFormat,
  clearable = true,
  size = "md",
  inputPrefix,
  inputSuffix,
  className,
  id,
}: DatePickerProps) {
  const [open, setOpen] = useState(false);

  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Trigger asChild>
        <button
          type="button"
          id={id}
          disabled={disabled}
          className={cn(
            "flex w-full items-center gap-2 rounded-lg border border-border bg-surface text-start disabled:opacity-50",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
            sizeClasses[size].trigger,
            className
          )}
        >
          {inputPrefix}
          <CalendarIcon className={cn("shrink-0 text-subtle-foreground", sizeClasses[size].icon)} />
          <span className={cn("flex-1 truncate", value ? "text-foreground" : "text-subtle-foreground")}>
            {value ? fmtDate(value, inputFormat) : placeholder}
          </span>
          {inputSuffix}
        </button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          className="z-50 rounded-lg border border-border bg-surface p-3 shadow-card-lg focus:outline-none"
        >
          <Calendar
            selected={value}
            onSelect={(date) => {
              onChange(date);
              setOpen(false);
            }}
            minDate={minDate}
            maxDate={maxDate}
            disabledDate={disabledDate}
          />
          {clearable && value && (
            <div className="mt-2 flex justify-end border-t border-border pt-2">
              <button
                type="button"
                onClick={() => {
                  onChange(null);
                  setOpen(false);
                }}
                className="text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                Clear
              </button>
            </div>
          )}
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}
