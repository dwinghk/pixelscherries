export type ControlTone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";
export type ControlSize = "sm" | "md" | "lg";

// Full class strings (not concatenated) so Tailwind's scanner can see every
// variant token and generate the rules.
export const controlChecked: Record<ControlTone, string> = {
  brand: "data-[state=checked]:bg-primary data-[state=checked]:border-transparent",
  success: "data-[state=checked]:bg-success data-[state=checked]:border-transparent",
  warning: "data-[state=checked]:bg-warning data-[state=checked]:border-transparent",
  danger: "data-[state=checked]:bg-danger data-[state=checked]:border-transparent",
  info: "data-[state=checked]:bg-info data-[state=checked]:border-transparent",
  neutral: "data-[state=checked]:bg-secondary data-[state=checked]:border-transparent",
};

export const controlIndeterminate: Record<ControlTone, string> = {
  brand: "data-[state=indeterminate]:bg-primary data-[state=indeterminate]:border-transparent",
  success: "data-[state=indeterminate]:bg-success data-[state=indeterminate]:border-transparent",
  warning: "data-[state=indeterminate]:bg-warning data-[state=indeterminate]:border-transparent",
  danger: "data-[state=indeterminate]:bg-danger data-[state=indeterminate]:border-transparent",
  info: "data-[state=indeterminate]:bg-info data-[state=indeterminate]:border-transparent",
  neutral: "data-[state=indeterminate]:bg-secondary data-[state=indeterminate]:border-transparent",
};
