import { ComponentProps, forwardRef } from "react";
import { cn } from "../../lib/utils";

export const Input = forwardRef<HTMLInputElement, ComponentProps<"input">>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full px-4 py-3 bg-surface border border-neutral-700 rounded-lg focus:border-secondary focus:ring-1 focus:ring-secondary/50 outline-none transition-all font-sans text-base text-white placeholder:text-neutral-500 disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
