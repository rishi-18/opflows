import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  trend?: ReactNode;
}

export function KPICard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  iconColor = "from-primary to-accent",
  trend,
}: KPICardProps) {
  const changeColors = {
    positive: "text-primary",
    negative: "text-red-500",
    neutral: "text-muted-foreground",
  };

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg hover:shadow-primary/5 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-muted-foreground mb-1">{title}</p>
          <h3 className="text-foreground">{value}</h3>
        </div>
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${iconColor} flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-background" />
        </div>
      </div>
      
      {(change || trend) && (
        <div className="flex items-center justify-between">
          {change && (
            <span className={changeColors[changeType]}>{change}</span>
          )}
          {trend && <div className="flex-1">{trend}</div>}
        </div>
      )}
    </div>
  );
}