export type ControlTone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";
export type ControlSize = "sm" | "md" | "lg";

// Full class strings (not concatenated) so Tailwind's scanner can see every
// variant token and generate the rules.
export const controlChecked: Record<ControlTone, string> = {
  brand: "data-[state=checked]:bg-[var(--acc-1)] data-[state=checked]:border-transparent",
  success:
    "data-[state=checked]:bg-green-500 dark:data-[state=checked]:bg-green-400 data-[state=checked]:border-transparent",
  warning:
    "data-[state=checked]:bg-amber-500 dark:data-[state=checked]:bg-amber-400 data-[state=checked]:border-transparent",
  danger:
    "data-[state=checked]:bg-red-500 dark:data-[state=checked]:bg-red-400 data-[state=checked]:border-transparent",
  info: "data-[state=checked]:bg-sky-500 dark:data-[state=checked]:bg-sky-400 data-[state=checked]:border-transparent",
  neutral:
    "data-[state=checked]:bg-sm-600 dark:data-[state=checked]:bg-sm-500 data-[state=checked]:border-transparent",
};

export const controlIndeterminate: Record<ControlTone, string> = {
  brand: "data-[state=indeterminate]:bg-[var(--acc-1)] data-[state=indeterminate]:border-transparent",
  success:
    "data-[state=indeterminate]:bg-green-500 dark:data-[state=indeterminate]:bg-green-400 data-[state=indeterminate]:border-transparent",
  warning:
    "data-[state=indeterminate]:bg-amber-500 dark:data-[state=indeterminate]:bg-amber-400 data-[state=indeterminate]:border-transparent",
  danger:
    "data-[state=indeterminate]:bg-red-500 dark:data-[state=indeterminate]:bg-red-400 data-[state=indeterminate]:border-transparent",
  info: "data-[state=indeterminate]:bg-sky-500 dark:data-[state=indeterminate]:bg-sky-400 data-[state=indeterminate]:border-transparent",
  neutral:
    "data-[state=indeterminate]:bg-sm-600 dark:data-[state=indeterminate]:bg-sm-500 data-[state=indeterminate]:border-transparent",
};
