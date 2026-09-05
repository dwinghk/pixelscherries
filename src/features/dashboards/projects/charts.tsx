import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { analysisSeries } from "./data";

export function ProjectAnalysisChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={analysisSeries}>
        <defs>
          <linearGradient id="pa-completed" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--acc-1)" stopOpacity={0.5} />
            <stop offset="100%" stopColor="var(--acc-1)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="pa-pending" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--acc-2)" stopOpacity={0.35} />
            <stop offset="100%" stopColor="var(--acc-2)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--sm-200)" />
        <XAxis dataKey="week" stroke="var(--sm-400)" fontSize={12} />
        <YAxis stroke="var(--sm-400)" fontSize={12} />
        <Tooltip />
        <Area type="monotone" dataKey="completed" name="Completed" stroke="var(--acc-1)" fill="url(#pa-completed)" />
        <Area type="monotone" dataKey="pending" name="Pending" stroke="var(--acc-2)" fill="url(#pa-pending)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}