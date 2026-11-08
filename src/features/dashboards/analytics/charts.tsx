import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useDirection } from "@/contexts/DirectionContext";
import { deviceShare, trafficSeries } from "./data";

export function TrafficAreaChart() {
  const rtl = useDirection() === "rtl";
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={trafficSeries}>
        <defs>
          <linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} reversed={rtl} />
        <YAxis stroke="var(--color-muted-foreground)" fontSize={12} orientation={rtl ? "right" : "left"} />
        <Tooltip />
        <Area type="monotone" isAnimationActive={false} dataKey="visits" stroke="var(--color-chart-1)" fill="url(#vg)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const COLORS = ["var(--color-chart-1)", "var(--color-chart-3)", "var(--color-muted-foreground)"];

export function DeviceDonut() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Pie isAnimationActive={false} data={deviceShare} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
          {deviceShare.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function SessionsBar() {
  const rtl = useDirection() === "rtl";
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={trafficSeries}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
        <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} reversed={rtl} />
        <YAxis stroke="var(--color-muted-foreground)" fontSize={12} orientation={rtl ? "right" : "left"} />
        <Tooltip />
        <Bar isAnimationActive={false} dataKey="sessions" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
