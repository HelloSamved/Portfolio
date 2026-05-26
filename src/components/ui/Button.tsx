import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  icon?: ReactNode;
  download?: boolean | string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className = "",
  icon,
  download,
}: ButtonProps) {
  const baseStyles = "inline-flex items-center gap-2 font-mono font-medium transition-all duration-200 border";
  
  const variants = {
    primary:
      "bg-primary text-on-primary border-primary hover:bg-transparent hover:text-primary",
    secondary:
      "bg-transparent text-text border-outline hover:bg-text hover:text-background hover:border-text",
    ghost:
      "bg-transparent text-text-muted border-transparent hover:text-primary hover:border-primary/30",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noopener noreferrer"}
        download={download}
        className={classes}
      >
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {icon}
      {children}
    </button>
  );
}
