export interface Task {
  id: string;
  title: string;
  tag: string;
  progress: number;
  assignees: string[];
  due: string;
}

export interface ColumnData {
  id: string;
  title: string;
  tasks: Task[];
}

export const initialColumns: ColumnData[] = [
  {
    id: "todo",
    title: "To-Do List",
    tasks: [
      { id: "t1", title: "Create wireframe for landing page phase 1", tag: "Designer", progress: 45, assignees: ["Melissa Smith", "Jason Momoa", "Kamala Hars"], due: "4 days" },
      { id: "t2", title: "Setup database for create API connection", tag: "Database", progress: 45, assignees: ["Diego Sanch", "Jake Sully"], due: "4 days" },
      { id: "t3", title: "Build responsive navbar component", tag: "HTML", progress: 30, assignees: ["Melissa Smith", "Jake Sully"], due: "3 days" },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    tasks: [
      { id: "t4", title: "Update information in footer section", tag: "UPDATE", progress: 45, assignees: ["Melissa Smith", "Jason Momoa", "Kamala Hars"], due: "4 days" },
      { id: "t5", title: "Record product demo video", tag: "Video", progress: 60, assignees: ["Diego Sanch", "Jake Sully"], due: "5 days" },
    ],
  },
  {
    id: "done",
    title: "Done",
    tasks: [
      { id: "t6", title: "Fix registration page bugs", tag: "BUGS FIXING", progress: 100, assignees: ["Kamala Hars", "Jason Momoa"], due: "2 days" },
      { id: "t7", title: "Fix checkout flow issue", tag: "BUGS FIXING", progress: 100, assignees: ["Diego Sanch", "Jake Sully"], due: "1 day" },
      { id: "t8", title: "Create wireframe for landing page phase 1", tag: "HTML", progress: 100, assignees: ["Melissa Smith", "Kamala Hars"], due: "4 days" },
    ],
  },
];

export const tagVariant: Record<string, "brand" | "info" | "warning" | "success" | "danger" | "neutral"> = {
  Designer: "brand",
  Database: "info",
  HTML: "warning",
  UPDATE: "danger",
  Video: "success",
  "BUGS FIXING": "neutral",
};