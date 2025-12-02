import { ReactNode } from "react";

interface DataCardProps {
  title?: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function DataCard({ title, description, children, action, className = "" }: DataCardProps) {
  return (
    <div className={`bg-card border border-border rounded-xl overflow-hidden ${className}`}>
      {(title || description || action) && (
        <div className="p-6 border-b border-border flex items-start justify-between">
          <div>
            {title && <h3 className="text-foreground mb-1">{title}</h3>}
            {description && <p className="text-muted-foreground">{description}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6">{children}</div>
    </div>
  );
}
