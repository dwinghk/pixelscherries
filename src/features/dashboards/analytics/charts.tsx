import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { deviceShare, trafficSeries } from "./data";

export function TrafficAreaChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={trafficSeries}>
        <defs>
          <linearGradient id="vg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--acc-1)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="var(--acc-1)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--sm-200)" />
        <XAxis dataKey="day" stroke="var(--sm-400)" fontSize={12} />
        <YAxis stroke="var(--sm-400)" fontSize={12} />
        <Tooltip />
        <Area type="monotone" dataKey="visits" stroke="var(--acc-1)" fill="url(#vg)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

const COLORS = ["var(--acc-1)", "#3b82f6", "#94a3b8"];

export function DeviceDonut() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <PieChart>
        <Pie data={deviceShare} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={2}>
          {deviceShare.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function SessionsBar() {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={trafficSeries}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--sm-200)" />
        <XAxis dataKey="day" stroke="var(--sm-400)" fontSize={12} />
        <YAxis stroke="var(--sm-400)" fontSize={12} />
        <Tooltip />
        <Bar dataKey="sessions" fill="var(--acc-2)" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
