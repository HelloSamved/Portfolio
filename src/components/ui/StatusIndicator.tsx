interface StatusIndicatorProps {
  status: "online" | "active" | "idle";
  label: string;
}

export default function StatusIndicator({ status, label }: StatusIndicatorProps) {
  const colors = {
    online: "bg-primary",
    active: "bg-warning",
    idle: "bg-text-dim",
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`w-2 h-2 ${colors[status]} animate-pulse`} />
      <span className="font-mono text-xs text-text-muted uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}
