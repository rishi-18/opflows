interface StatusBadgeProps {
  status: string;
  variant?: "default" | "primary" | "success" | "warning" | "error" | "info";
}

export function StatusBadge({ status, variant = "default" }: StatusBadgeProps) {
  const variants = {
    default: "bg-secondary text-secondary-foreground",
    primary: "bg-primary/10 text-primary border border-primary/20",
    success: "bg-green-500/10 text-green-500 border border-green-500/20",
    warning: "bg-yellow-500/10 text-yellow-500 border border-yellow-500/20",
    error: "bg-red-500/10 text-red-500 border border-red-500/20",
    info: "bg-blue-500/10 text-blue-500 border border-blue-500/20",
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md ${variants[variant]}`}>
      {status}
    </span>
  );
}
