export const namespaces = ["common", "nav", "crm", "projects", "chat", "email", "dashboards", "auth", "errors"] as const;
export type Namespace = (typeof namespaces)[number];
