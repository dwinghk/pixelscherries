import { Breadcrumb, type Crumb } from "@/components/ui/breadcrumb";

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return <Breadcrumb items={trail} />;
}
