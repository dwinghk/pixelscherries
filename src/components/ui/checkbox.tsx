import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/cn";
import { controlChecked, controlIndeterminate, type ControlSize, type ControlTone } from "./tone";

const boxSize: Record<ControlSize, string> = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

const glyphSize: Record<ControlSize, string> = {
  sm: "h-3 w-3",
  md: "h-3.5 w-3.5",
  lg: "h-4 w-4",
};

export interface CheckboxProps extends React.ComponentProps<typeof CheckboxPrimitive.Root> {
  /** Fill colour while checked/indeterminate. Defaults to `brand`. */
  color?: ControlTone;
  size?: ControlSize;
}

export const Checkbox = ({ className, color = "brand", size = "md", ...props }: CheckboxProps) => (
  <CheckboxPrimitive.Root
    className={cn(
      "peer shrink-0 rounded border border-sm-300 bg-white dark:border-sm-600 dark:bg-sm-800",
      "disabled:cursor-not-allowed disabled:opacity-50",
      boxSize[size],
      controlChecked[color],
      controlIndeterminate[color],
      className
    )}
    {...props}
  >
    <CheckboxPrimitive.Indicator className="group flex items-center justify-center text-white">
      <Check className={cn(glyphSize[size], "group-data-[state=indeterminate]:hidden")} />
      <Minus className={cn(glyphSize[size], "hidden group-data-[state=indeterminate]:block")} />
    </CheckboxPrimitive.Indicator>
  </CheckboxPrimitive.Root>
);
