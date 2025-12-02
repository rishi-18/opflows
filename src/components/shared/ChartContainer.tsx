import { ReactNode } from "react";

interface ChartContainerProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}

export function ChartContainer({ title, children, action }: ChartContainerProps) {
  return (
    <div className="bg-card border border-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-foreground">{title}</h3>
        {action && <div>{action}</div>}
      </div>
      <div>{children}</div>
    </div>
  );
}
