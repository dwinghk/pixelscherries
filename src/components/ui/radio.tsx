import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/cn";
import { controlChecked, type ControlSize, type ControlTone } from "./tone";

const itemSize: Record<ControlSize, string> = {
  sm: "h-3.5 w-3.5",
  md: "h-4 w-4",
  lg: "h-5 w-5",
};

const dotSize: Record<ControlSize, string> = {
  sm: "h-1 w-1",
  md: "h-1.5 w-1.5",
  lg: "h-2 w-2",
};

export const RadioGroup = ({ className, ...props }: React.ComponentProps<typeof RadioGroupPrimitive.Root>) => (
  <RadioGroupPrimitive.Root className={cn("flex gap-3", className)} {...props} />
);

export interface RadioGroupItemProps extends React.ComponentProps<typeof RadioGroupPrimitive.Item> {
  /** Fill colour while selected. Defaults to `brand`. */
  color?: ControlTone;
  size?: ControlSize;
}

export const RadioGroupItem = ({ className, color = "brand", size = "md", ...props }: RadioGroupItemProps) => (
  <RadioGroupPrimitive.Item
    className={cn(
      "shrink-0 rounded-full border border-sm-300 bg-white shadow-sm dark:border-sm-600 dark:bg-sm-800",
      "disabled:cursor-not-allowed disabled:opacity-50",
      itemSize[size],
      controlChecked[color],
      className
    )}
    {...props}
  >
    <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
      <span className={cn("rounded-full bg-white", dotSize[size])} />
    </RadioGroupPrimitive.Indicator>
  </RadioGroupPrimitive.Item>
);
