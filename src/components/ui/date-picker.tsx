import { useState, type ReactNode } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { fmtDate } from "@/lib/date";
import { Calendar } from "./calendar";

export type DatePickerSize = "sm" | "md" | "lg";

const sizeClasses: Record<DatePickerSize, { trigger: string; icon: string }> = {
  sm: { trigger: "h-9 px-2.5 text-xs", icon: "h-3.5 w-3.5" },
  md: { trigger: "h-10 px-3 text-sm", icon: "h-4 w-4" },
  lg: { trigger: "h-12 px-4 text-base", icon: "h-5 w-5" },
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
            "flex w-full items-center gap-2 rounded-lg border border-sm-200 bg-white text-left disabled:opacity-50 dark:border-sm-700 dark:bg-sm-950",
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc-1)]",
            sizeClasses[size].trigger,
            className
          )}
        >
          {inputPrefix}
          <CalendarIcon className={cn("shrink-0 text-sm-400", sizeClasses[size].icon)} />
          <span className={cn("flex-1 truncate", value ? "text-sm-900 dark:text-sm-100" : "text-sm-400")}>
            {value ? fmtDate(value, inputFormat) : placeholder}
          </span>
          {inputSuffix}
        </button>
      </PopoverPrimitive.Trigger>

      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          align="start"
          sideOffset={6}
          className="z-50 rounded-lg border border-sm-200 bg-white p-3 shadow-card-lg focus:outline-none dark:border-sm-800 dark:bg-sm-900"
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
            <div className="mt-2 flex justify-end border-t border-sm-200 pt-2 dark:border-sm-800">
              <button
                type="button"
                onClick={() => {
                  onChange(null);
                  setOpen(false);
                }}
                className="text-xs font-medium text-sm-500 hover:text-sm-700 dark:text-sm-400 dark:hover:text-sm-200"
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
