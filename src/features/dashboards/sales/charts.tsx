import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useDirection } from "@/contexts/DirectionContext";
import type { RevenuePoint } from "./data";

export function RevenueTargetChart({ data }: { data: RevenuePoint[] }) {
  const rtl = useDirection() === "rtl";
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
        <XAxis
          dataKey="label"
          stroke="var(--color-muted-foreground)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          reversed={rtl}
        />
        <YAxis
          stroke="var(--color-muted-foreground)"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value: number) => `$${value}k`}
          width={56}
          orientation={rtl ? "right" : "left"}
        />
        <Tooltip cursor={{ fill: "var(--color-surface-muted)", opacity: 0.4 }} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
        <Bar isAnimationActive={false} dataKey="revenue" name="Revenue" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} barSize={14} />
        <Bar isAnimationActive={false} dataKey="target" name="Target" fill="var(--color-muted-foreground)" radius={[4, 4, 0, 0]} barSize={14} />
      </BarChart>
    </ResponsiveContainer>
  );
}
