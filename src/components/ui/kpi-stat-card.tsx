import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "./card";
import { cn } from "@/lib/cn";

export function KpiStatCard({ label, value, delta, trend = "up" }: { label: string; value: string; delta?: string; trend?: "up" | "down" }) {
  return (
    <Card>
      <CardContent className="flex flex-col gap-1">
        <span className="text-xs uppercase tracking-wide text-sm-400">{label}</span>
        <span className="text-2xl font-bold text-sm-900 dark:text-sm-100">{value}</span>
        {delta && (
          <span className={cn("inline-flex items-center gap-1 text-xs font-medium", trend === "up" ? "text-green-600" : "text-red-600")}>
            {trend === "up" ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
            {delta}
          </span>
        )}
      </CardContent>
    </Card>
  );
}
