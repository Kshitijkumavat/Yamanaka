import { createFileRoute, useParams } from "@tanstack/react-router";
import { useTripStore } from "../../../lib/store";
import { calculateBalances, calculateSettlements } from "../../../lib/logic";
import { formatCurrency, cn } from "../../../lib/utils";
import { useState, useRef, useMemo } from "react";
import { ArrowRight, CheckCircle2, Circle } from "lucide-react";

export const Route = createFileRoute("/trip/$tripId/settle")({
  component: Settle,
});

function Settle() {
  const { tripId } = useParams({ from: "/trip/$tripId/settle" });
  const trip = useTripStore((state) =>
    state.trips.find((t) => t.id === tripId),
  )!;
  const settlements = useMemo(
    () => calculateSettlements(calculateBalances(trip)),
    [trip],
  );
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  if (settlements.length === 0) {
    return (
      <div className="bento-card p-12 md:p-20 text-center">
        <div className="w-16 h-16 md:w-20 md:h-20 bg-forest/10 text-forest rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={32} className="md:w-10 md:h-10" />
        </div>
        <h3 className="text-2xl md:text-3xl font-black tracking-tighter">
          All Settled Up
        </h3>
        <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] md:text-xs mt-2">
          No outstanding debts
        </p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="space-y-3 md:space-y-4">
      {settlements.map((s, idx) => {
        const from = trip.members.find((m) => m.id === s.from)?.name || "??";
        const to = trip.members.find((m) => m.id === s.to)?.name || "??";
        const isPaid = checked[idx];

        return (
          <div
            key={idx}
            onClick={() => setChecked({ ...checked, [idx]: !isPaid })}
            className={cn(
              "settle-card bento-card p-5 md:p-8 flex items-center justify-between cursor-pointer group",
              isPaid && "opacity-40 grayscale",
            )}
          >
            <div className="flex items-center gap-4 md:gap-6">
              <div
                className={cn(
                  "transition-colors",
                  isPaid
                    ? "text-forest"
                    : "text-gray-200 group-hover:text-accent",
                )}
              >
                {isPaid ? (
                  <CheckCircle2
                    size={24}
                    className="md:w-8 md:h-8"
                    strokeWidth={3}
                  />
                ) : (
                  <Circle size={24} className="md:w-8 md:h-8" strokeWidth={3} />
                )}
              </div>
              <div className="flex items-center gap-2 md:gap-4">
                <span className="text-base md:text-2xl font-black tracking-tighter">
                  {from}
                </span>
                <ArrowRight
                  className="text-gray-300"
                  size={16}
                  strokeWidth={3}
                />
                <span className="text-base md:text-2xl font-black tracking-tighter">
                  {to}
                </span>
              </div>
            </div>
            <div className="text-lg md:text-3xl font-black mono text-accent">
              {formatCurrency(s.amount, trip.currency)}
            </div>
          </div>
        );
      })}
    </div>
  );
}
