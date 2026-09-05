import { cn } from "@/lib/cn";

type Rounded = "none" | "sm" | "md" | "lg" | "full";
type Fit = "none" | "cover" | "contain" | "fill";
type Ratio = "video" | "square" | "4/3" | "3/4";

const roundedMap: Record<Rounded, string> = {
  none: "",
  sm: "rounded",
  md: "rounded-lg",
  lg: "rounded-xl",
  full: "rounded-full",
};
const fitMap: Record<Fit, string> = {
  none: "",
  cover: "object-cover",
  contain: "object-contain",
  fill: "object-fill",
};
const ratioMap: Record<Ratio, string> = {
  video: "aspect-video",
  square: "aspect-square",
  "4/3": "aspect-[4/3]",
  "3/4": "aspect-[3/4]",
};

export interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  rounded?: Rounded;
  fit?: Fit;
  ratio?: Ratio;
}

export function Image({ src, alt, className, rounded = "md", fit = "cover", ratio, ...props }: ImageProps) {
  return (
    <img
      src={src}
      alt={alt}
      className={cn("block w-full", roundedMap[rounded], fitMap[fit], ratio && ratioMap[ratio], className)}
      {...props}
    />
  );
}