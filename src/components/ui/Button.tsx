import { ComponentProps } from "react";
import { cn } from "../../lib/utils";

interface ButtonProps extends ComponentProps<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
}

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-primary text-white hover:bg-primary-700 shadow-level1 hover:shadow-glow border border-transparent",
    secondary:
      "bg-transparent border border-secondary text-secondary hover:bg-secondary/10",
    outline:
      "border border-neutral-700 text-neutral-300 hover:bg-neutral-800 hover:text-white",
    ghost: "text-neutral-400 hover:text-secondary hover:bg-white/5",
  };

  return (
    <button
      className={cn(
        "px-4 py-2.5 md:px-6 md:py-3 rounded-lg font-bold text-sm md:text-base transition-all btn-tactile disabled:opacity-50 flex items-center justify-center gap-2 font-display tracking-wide uppercase",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
