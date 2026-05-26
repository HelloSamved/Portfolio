interface ChipProps {
  label: string;
  variant?: "default" | "primary" | "muted";
}

export default function Chip({ label, variant = "default" }: ChipProps) {
  const variants = {
    default: "border-outline text-text-muted",
    primary: "border-primary/40 text-primary",
    muted: "border-outline text-text-dim",
  };

  return (
    <span
      className={`inline-block font-mono text-xs px-2 py-1 border ${variants[variant]}`}
    >
      [ {label} ]
    </span>
  );
}
