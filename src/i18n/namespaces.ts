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
  "inbox",
  "errors",
  "admin",
] as const;
export type Namespace = (typeof namespaces)[number];
