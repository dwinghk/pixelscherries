import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import { cn } from "@/lib/cn";
import { controlChecked, type ControlSize, type ControlTone } from "./tone";

const itemSize: Record<ControlSize, string> = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
};

const dotSize: Record<ControlSize, string> = {
  sm: "size-1",
  md: "size-1.5",
  lg: "size-2",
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
      "shrink-0 rounded-full border border-border-strong bg-surface shadow-sm",
      "disabled:cursor-not-allowed disabled:opacity-50",
      itemSize[size],
      controlChecked[color],
      className
    )}
    {...props}
  >
    <RadioGroupPrimitive.Indicator className="flex items-center justify-center">
      <span className={cn("rounded-full bg-surface", dotSize[size])} />
    </RadioGroupPrimitive.Indicator>
  </RadioGroupPrimitive.Item>
);
