import type { ReactNode } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "./card";

export function ChartCard({
  title,
  subtitle,
  children,
  action,
  headerClassName,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
  headerClassName?: string;
}) {
  return (
    <Card>
      <CardHeader className={headerClassName}>
        <div>
          <CardTitle>{title}</CardTitle>
          {subtitle && <p className="mt-0.5 text-xs text-subtle-foreground">{subtitle}</p>}
        </div>
        {action}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
