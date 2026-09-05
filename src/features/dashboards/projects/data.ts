export interface Kpi {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  progress: number;
}

export interface MainTask {
  id: string;
  title: string;
  assignees: string[];
  status: "In progress" | "Completed" | "Pending";
}

export interface DailyTask {
  id: string;
  title: string;
  stack: string[];
  assignees: string[];
}

export interface Transaction {
  id: string;
  name: string;
  date: string;
  amount: string;
}

export interface ProjectSummary {
  id: string;
  no: number;
  title: string;
  assignees: string[];
  tasks: string;
  progress: number;
  status: "In Progress" | "Pending" | "Completed";
  dueDate: string;
}

export const kpis: Kpi[] = [
  { label: "Completed Projects", value: "109", delta: "1.5% this month", trend: "up" },
  { label: "Overdue Projects", value: "18", delta: "0.23% this month", trend: "up" },
  { label: "Total Projects", value: "389", delta: "0.67% this month", trend: "up" },
  { label: "Pending Projects", value: "227", delta: "0.53% this month", trend: "up" },
];

export const analysisSeries = [
  { week: "W1", completed: 12, pending: 8 },
  { week: "W2", completed: 18, pending: 6 },
  { week: "W3", completed: 14, pending: 10 },
  { week: "W4", completed: 24, pending: 5 },
  { week: "W5", completed: 19, pending: 9 },
  { week: "W6", completed: 31, pending: 4 },
];

export const teamMembers: TeamMember[] = [
  { id: "1", name: "Melissa Smith", role: "UI Developer", progress: 82 },
  { id: "2", name: "Jason Momoa", role: "React Developer", progress: 64 },
  { id: "3", name: "Kamala Hars", role: "Testing", progress: 48 },
  { id: "4", name: "Diego Sanch", role: "Angular Developer", progress: 90 },
  { id: "5", name: "Jake Sully", role: "Web Designer", progress: 57 },
];

export const mainTasks: MainTask[] = [
  { id: "1", title: "Designing a landing page", assignees: ["Melissa Smith", "Jason Momoa"], status: "In progress" },
  { id: "2", title: "Testing of new project ui", assignees: ["Kamala Hars", "Jake Sully"], status: "Completed" },
  { id: "3", title: "Fixing bugs in registration page", assignees: ["Diego Sanch", "Melissa Smith", "Jason Momoa"], status: "Pending" },
  { id: "4", title: "Designing new dashboard", assignees: ["Jake Sully", "Kamala Hars"], status: "In progress" },
];

export const dailyTasks: DailyTask[] = [
  { id: "1", title: "Home Page Design", stack: ["Angular", "Php"], assignees: ["Melissa Smith", "Jason Momoa", "Kamala Hars"] },
  { id: "2", title: "About Us Page redesign", stack: ["Html", "Php"], assignees: ["Diego Sanch", "Jake Sully"] },
  { id: "3", title: "New Project Discussion", stack: ["React", "Typescript"], assignees: ["Kamala Hars", "Jake Sully", "Melissa Smith"] },
];

export const transactions: Transaction[] = [
  { id: "1", name: "Simon Cowall", date: "Feb 28, 2023 - 12:54PM", amount: "$21,442" },
  { id: "2", name: "Melissa Blue", date: "Mar 28, 2023 - 10:14AM", amount: "$8,789" },
  { id: "3", name: "Gabriel Shin", date: "Mar 16, 2023 - 05:27PM", amount: "$13,677" },
  { id: "4", name: "Yohasimi Nakiyaro", date: "Mar 19, 2023 - 04:45PM", amount: "$3,543" },
  { id: "5", name: "Brenda Lynn", date: "Mar 10, 2023 - 05:25PM", amount: "$7,890" },
];

export const projectsSummary: ProjectSummary[] = [
  { id: "p1", no: 1, title: "Home Page", assignees: ["Melissa Smith", "Jason Momoa", "Kamala Hars"], tasks: "110/180", progress: 61, status: "In Progress", dueDate: "14-04-2023" },
  { id: "p2", no: 2, title: "Landing Design", assignees: ["Diego Sanch", "Jake Sully", "Melissa Smith"], tasks: "95/100", progress: 95, status: "In Progress", dueDate: "20-04-2023" },
  { id: "p3", no: 3, title: "New Template Design", assignees: ["Kamala Hars", "Jason Momoa", "Diego Sanch"], tasks: "90/100", progress: 0, status: "Pending", dueDate: "29-05-2023" },
  { id: "p4", no: 4, title: "HR Management Template Design", assignees: ["Jake Sully", "Melissa Smith", "Kamala Hars"], tasks: "26/71", progress: 35, status: "In Progress", dueDate: "18-04-2023" },
  { id: "p5", no: 5, title: "Designing New Template", assignees: ["Jason Momoa", "Diego Sanch", "Melissa Smith"], tasks: "26/71", progress: 100, status: "Completed", dueDate: "11-04-2023" },
  { id: "p6", no: 6, title: "Documentation Project", assignees: ["Kamala Hars", "Jake Sully", "Jason Momoa"], tasks: "45/90", progress: 50, status: "In Progress", dueDate: "18-04-2023" },
];