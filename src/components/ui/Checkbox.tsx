import { cn } from "../../lib/utils";
import { Check } from "lucide-react";

export function Checkbox({
  checked,
  onChange,
  className,
}: {
  checked: boolean;
  onChange: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={cn(
        "w-6 h-6 rounded-full border-2 transition-all flex items-center justify-center shrink-0",
        checked
          ? "bg-blue-600 border-blue-600 text-white"
          : "border-gray-300 bg-white",
        className,
      )}
    >
      {checked && <Check size={14} strokeWidth={4} />}
    </button>
  );
}
