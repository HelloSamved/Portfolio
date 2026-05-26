import { ReactNode } from "react";

interface TerminalLineProps {
  prefix?: string;
  children: ReactNode;
  className?: string;
}

export default function TerminalLine({ prefix = ">", children, className = "" }: TerminalLineProps) {
  return (
    <div className={`flex items-start gap-2 font-mono text-sm ${className}`}>
      <span className="text-primary shrink-0">{prefix}</span>
      <span className="text-text-muted">{children}</span>
    </div>
  );
}
