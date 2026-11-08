export type RevenueRange = "month" | "quarter" | "year";

export interface RevenuePoint {
  label: string;
  revenue: number;
  target: number;
}

export const revenueSeries: Record<RevenueRange, RevenuePoint[]> = {
  month: [
    { label: "Jan", revenue: 78, target: 82 },
    { label: "Feb", revenue: 84, target: 86 },
    { label: "Mar", revenue: 96, target: 90 },
    { label: "Apr", revenue: 92, target: 96 },
    { label: "May", revenue: 108, target: 100 },
    { label: "Jun", revenue: 116, target: 108 },
    { label: "Jul", revenue: 104, target: 112 },
    { label: "Aug", revenue: 122, target: 116 },
    { label: "Sep", revenue: 118, target: 120 },
    { label: "Oct", revenue: 132, target: 126 },
    { label: "Nov", revenue: 142, target: 132 },
    { label: "Dec", revenue: 92, target: 138 },
  ],
  quarter: [
    { label: "Q1", revenue: 268, target: 280 },
    { label: "Q2", revenue: 312, target: 300 },
    { label: "Q3", revenue: 338, target: 330 },
    { label: "Q4", revenue: 366, target: 360 },
  ],
  year: [
    { label: "2023", revenue: 780, target: 820 },
    { label: "2024", revenue: 1010, target: 980 },
    { label: "2025", revenue: 1195, target: 1150 },
    { label: "2026", revenue: 1284, target: 1250 },
  ],
};

export interface SalesKpi {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  spark: number[];
}

export const salesKpis: SalesKpi[] = [
  {
    label: "Closed revenue",
    value: "$1.28M",
    delta: "+12.8%",
    trend: "up",
    spark: [62, 68, 65, 74, 80, 86, 92, 105],
  },
  {
    label: "Pipeline coverage",
    value: "3.2×",
    delta: "+0.4×",
    trend: "up",
    spark: [2.4, 2.6, 2.5, 2.8, 2.9, 3.0, 3.1, 3.2],
  },
  {
    label: "Win rate",
    value: "28.4%",
    delta: "+2.1%",
    trend: "up",
    spark: [22, 23, 24, 23, 25, 26, 27, 28],
  },
  {
    label: "Avg deal size",
    value: "$18,420",
    delta: "-3.2%",
    trend: "down",
    spark: [20.0, 19.5, 19.2, 19.0, 18.8, 18.6, 18.5, 18.4],
  },
];

export interface PipelineStage {
  name: string;
  value: string;
  amount: number;
  deals: number;
  tone: "info" | "brand" | "warning" | "success";
}

export const pipelineStages: PipelineStage[] = [
  { name: "Prospecting", value: "$1.12M", amount: 1120, deals: 32, tone: "info" },
  { name: "Qualification", value: "$1.38M", amount: 1380, deals: 29, tone: "brand" },
  { name: "Proposal", value: "$1.55M", amount: 1550, deals: 24, tone: "warning" },
  { name: "Negotiation", value: "$1.23M", amount: 1230, deals: 18, tone: "success" },
];

export const quotaSegments: { label: string; value: number; tone: "brand" | "info" | "success" }[] = [
  { label: "New business", value: 82, tone: "brand" },
  { label: "Expansion", value: 71, tone: "info" },
  { label: "Renewals", value: 91, tone: "success" },
];

export interface Rep {
  id: string;
  name: string;
  revenue: string;
  attainment: number;
  winRate: number;
  deals: number;
}

export const leaderboard: Rep[] = [
  { id: "r1", name: "Aisha Khan", revenue: "$412K", attainment: 112, winRate: 34, deals: 18 },
  { id: "r2", name: "Diego Santos", revenue: "$356K", attainment: 96, winRate: 31, deals: 16 },
  { id: "r3", name: "Mei Lin", revenue: "$298K", attainment: 84, winRate: 28, deals: 14 },
  { id: "r4", name: "Tom Becker", revenue: "$241K", attainment: 72, winRate: 26, deals: 12 },
  { id: "r5", name: "Sara Ali", revenue: "$198K", attainment: 63, winRate: 22, deals: 10 },
];

export type DealStage = "Qualified" | "Proposal" | "Negotiation" | "Closed won" | "Closed lost";

export interface Deal {
  id: string;
  name: string;
  company: string;
  stage: DealStage;
  value: number;
  valueLabel: string;
  owner: string;
  closeDate: string;
  probability: number;
}

export const deals: Deal[] = [
  {
    id: "d1",
    name: "Enterprise rollout",
    company: "Northwind",
    stage: "Negotiation",
    value: 148000,
    valueLabel: "$148,000",
    owner: "Aisha Khan",
    closeDate: "Nov 18",
    probability: 82,
  },
  {
    id: "d2",
    name: "Analytics suite",
    company: "Acme Corp",
    stage: "Proposal",
    value: 96500,
    valueLabel: "$96,500",
    owner: "Diego Santos",
    closeDate: "Nov 24",
    probability: 64,
  },
  {
    id: "d3",
    name: "CRM migration",
    company: "Globex",
    stage: "Closed won",
    value: 72000,
    valueLabel: "$72,000",
    owner: "Mei Lin",
    closeDate: "Nov 12",
    probability: 100,
  },
  {
    id: "d4",
    name: "Support retainer",
    company: "Initech",
    stage: "Qualified",
    value: 38400,
    valueLabel: "$38,400",
    owner: "Tom Becker",
    closeDate: "Dec 02",
    probability: 35,
  },
  {
    id: "d5",
    name: "Data platform",
    company: "Umbrella",
    stage: "Proposal",
    value: 124000,
    valueLabel: "$124,000",
    owner: "Aisha Khan",
    closeDate: "Dec 09",
    probability: 58,
  },
  {
    id: "d6",
    name: "Security add-on",
    company: "Hooli",
    stage: "Negotiation",
    value: 66800,
    valueLabel: "$66,800",
    owner: "Diego Santos",
    closeDate: "Dec 15",
    probability: 71,
  },
  {
    id: "d7",
    name: "Annual renewal",
    company: "Soylent",
    stage: "Closed lost",
    value: 54000,
    valueLabel: "$54,000",
    owner: "Sara Ali",
    closeDate: "Nov 05",
    probability: 0,
  },
];

export interface StalledDeal {
  id: string;
  company: string;
  name: string;
  value: string;
  daysIdle: number;
  owner: string;
}

export const stalledDeals: StalledDeal[] = [
  { id: "s1", company: "Acme Corp", name: "Analytics suite", value: "$96,500", daysIdle: 21, owner: "Diego Santos" },
  { id: "s2", company: "Initech", name: "Support retainer", value: "$38,400", daysIdle: 16, owner: "Tom Becker" },
  { id: "s3", company: "Soylent", name: "Annual renewal", value: "$54,000", daysIdle: 34, owner: "Sara Ali" },
];

export type ActivityType = "goal" | "budget" | "email" | "lead" | "pause";

export interface Activity {
  id: string;
  type: ActivityType;
  title: string;
  detail: string;
  time: string;
}

export const activities: Activity[] = [
  {
    id: "a1",
    type: "goal",
    title: "Deal won",
    detail: "CRM migration closed by Mei Lin",
    time: "2m",
  },
  {
    id: "a2",
    type: "budget",
    title: "Pipeline increased",
    detail: "Northwind rollout moved to Negotiation",
    time: "1h",
  },
  {
    id: "a3",
    type: "email",
    title: "Proposal sent",
    detail: "Acme Corp received the revised quote",
    time: "3h",
  },
  {
    id: "a4",
    type: "lead",
    title: "New lead captured",
    detail: "Initech requested an inbound demo",
    time: "5h",
  },
  {
    id: "a5",
    type: "pause",
    title: "Deal stalled",
    detail: "Soylent renewal idle for 34 days",
    time: "1d",
  },
];
