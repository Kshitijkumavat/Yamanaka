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
      "bg-accent text-white hover:bg-[#E64600] shadow-lg shadow-accent/20",
    secondary: "bg-forest text-white hover:opacity-90",
    outline:
      "border-2 border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white",
    ghost: "text-gray-400 hover:text-accent",
  };

  return (
    <button
      className={cn(
        "px-4 py-2.5 md:px-6 md:py-3 rounded-xl md:rounded-2xl font-bold text-sm md:text-base transition-all btn-tactile disabled:opacity-50 flex items-center justify-center gap-2",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
