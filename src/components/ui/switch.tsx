import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/cn";
import { controlChecked, type ControlSize, type ControlTone } from "./tone";

const trackSize: Record<ControlSize, string> = {
  sm: "h-5 w-9",
  md: "h-6 w-10",
  lg: "h-7 w-12",
};

const thumbSize: Record<ControlSize, string> = {
  sm: "size-4",
  md: "size-5",
  lg: "size-6",
};

const thumbShift: Record<ControlSize, string> = {
  sm: "ltr:data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4",
  md: "ltr:data-[state=checked]:translate-x-4 rtl:data-[state=checked]:-translate-x-4",
  lg: "ltr:data-[state=checked]:translate-x-5 rtl:data-[state=checked]:-translate-x-5",
};

export interface SwitchProps extends React.ComponentProps<typeof SwitchPrimitive.Root> {
  /** Track colour while on. Defaults to `brand`. */
  color?: ControlTone;
  size?: ControlSize;
}

export const Switch = ({ className, color = "brand", size = "md", ...props }: SwitchProps) => (
  <SwitchPrimitive.Root
    className={cn(
      "relative inline-flex shrink-0 items-center rounded-full border border-transparent bg-border-strong",
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
      "disabled:cursor-not-allowed disabled:opacity-50",
      trackSize[size],
      controlChecked[color],
      className
    )}
    {...props}
  >
    <SwitchPrimitive.Thumb
      className={cn("block rounded-full bg-surface shadow transition-transform", thumbSize[size], thumbShift[size])}
    />
  </SwitchPrimitive.Root>
);
