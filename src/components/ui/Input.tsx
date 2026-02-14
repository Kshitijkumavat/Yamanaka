import { ComponentProps, forwardRef } from "react";
import { cn } from "../../lib/utils";

export const Input = forwardRef<HTMLInputElement, ComponentProps<"input">>(
  ({ className, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full px-0 py-2 md:py-3 bg-transparent border-b-2 border-black/10 focus:border-accent outline-none transition-all mono text-base md:text-lg placeholder:text-gray-300 disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
