import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useDirection } from "@/contexts/DirectionContext";
import { analysisSeries } from "./data";

export function ProjectAnalysisChart() {
  const rtl = useDirection() === "rtl";
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={analysisSeries}>
        <defs>
          <linearGradient id="pa-completed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="pa-pending" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-2)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--color-chart-2)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="week" stroke="var(--color-muted-foreground)" fontSize={12} reversed={rtl} />
        <YAxis stroke="var(--color-muted-foreground)" fontSize={12} orientation={rtl ? "right" : "left"} />
        <Tooltip />
        <Area type="monotone" isAnimationActive={false} dataKey="completed" name="Completed" stroke="var(--color-chart-1)" fill="url(#pa-completed)" />
        <Area type="monotone" isAnimationActive={false} dataKey="pending" name="Pending" stroke="var(--color-chart-2)" fill="url(#pa-pending)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}