export type IssueType = "bug" | "task" | "story";
export type IssuePriority = "high" | "medium" | "low";

export interface Comment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}

export interface Attachment {
  id: string;
  name: string;
  size: number;
}

export interface Issue {
  id: string;
  key: string;
  title: string;
  description?: string;
  type: IssueType;
  priority: IssuePriority;
  owner: string;
  attachments?: Attachment[];
  comments?: Comment[];
}

export type ColumnId = "todo" | "progress" | "dev" | "done";

export interface ColumnData {
  id: ColumnId;
  title: string;
  issues: Issue[];
}

export function moveIssue(columns: ColumnData[], activeId: string, overId: string): ColumnData[] {
  const source = columns.find((column) => column.issues.some((issue) => issue.id === activeId));
  const dest = columns.find((column) => column.issues.some((issue) => issue.id === overId) || column.id === overId);
  if (!source || !dest) return columns;

  const issue = source.issues.find((item) => item.id === activeId)!;

  if (source.id === dest.id) {
    const oldIndex = source.issues.findIndex((item) => item.id === activeId);
    const overIndex = source.issues.findIndex((item) => item.id === overId);
    const issues = [...source.issues];
    issues.splice(oldIndex, 1);
    issues.splice(overIndex < 0 ? issues.length : overIndex, 0, issue);
    return columns.map((column) => (column.id === source.id ? { ...column, issues } : column));
  }

  const sourceIssues = source.issues.filter((item) => item.id !== activeId);
  const destIssues = [...dest.issues];
  const overIndex = destIssues.findIndex((item) => item.id === overId);
  destIssues.splice(overIndex < 0 ? destIssues.length : overIndex, 0, issue);
  return columns.map((column) => {
    if (column.id === source.id) return { ...column, issues: sourceIssues };
    if (column.id === dest.id) return { ...column, issues: destIssues };
    return column;
  });
}

export const members = [
  "Melissa Smith",
  "Jason Momoa",
  "Kamala Hars",
  "Diego Sanch",
  "Jake Sully",
  "asi Leo Lam",
];

export const initialColumns: ColumnData[] = [
  {
    id: "todo",
    title: "To Do",
    issues: [
      {
        id: "i1",
        key: "EAPP-18",
        title: "Build issue filters for the board",
        description: "Add search, type and priority filters above the issue board.",
        type: "task",
        priority: "medium",
        owner: "Melissa Smith",
        comments: [
          {
            id: "c1",
            author: "asi Leo Lam",
            text: "local test problem, have to check",
            createdAt: "1 month ago",
          },
        ],
      },
      {
        id: "i2",
        key: "EAPP-12",
        title: "Audit notification email templates",
        type: "story",
        priority: "low",
        owner: "Kamala Hars",
      },
    ],
  },
  {
    id: "progress",
    title: "In Progress",
    issues: [
      {
        id: "i3",
        key: "EAPP-31",
        title: "Add retry to the email webhook",
        type: "bug",
        priority: "high",
        owner: "Diego Sanch",
      },
      {
        id: "i4",
        key: "EAPP-27",
        title: "Refactor the notification service",
        type: "task",
        priority: "medium",
        owner: "Jason Momoa",
      },
    ],
  },
  { id: "dev", title: "In Dev", issues: [] },
  {
    id: "done",
    title: "Done",
    issues: [
      {
        id: "i5",
        key: "EAPP-59",
        title: "[DEV] Update the email prefix from TRN to DEV",
        type: "bug",
        priority: "medium",
        owner: "Melissa Smith",
      },
      {
        id: "i6",
        key: "EAPP-40",
        title: "Can't cancel announcement Email Issue",
        type: "task",
        priority: "high",
        owner: "Jason Momoa",
      },
      {
        id: "i7",
        key: "EAPP-45",
        title: "E-APP - Email notification error",
        type: "bug",
        priority: "medium",
        owner: "Kamala Hars",
      },
      {
        id: "i8",
        key: "EAPP-10",
        title: "[PRD][COMMON] 20261008 Trigger validation",
        type: "story",
        priority: "medium",
        owner: "Alex Morgan",
      },
    ],
  },
];
