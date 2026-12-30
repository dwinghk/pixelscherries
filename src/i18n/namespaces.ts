export const namespaces = [
  "common",
  "nav",
  "crm",
  "projects",
  "chat",
  "email",
  "dashboards",
  "auth",
  "today",
  "errors",
] as const;
export type Namespace = (typeof namespaces)[number];
