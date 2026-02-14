import { createFileRoute, useParams } from "@tanstack/react-router";
import { useTripStore } from "../../../lib/store";
import { calculateBalances } from "../../../lib/logic";
import { formatCurrency, cn } from "../../../lib/utils";
import { useRef, useMemo } from "react";

export const Route = createFileRoute("/trip/$tripId/balances")({
  component: Balances,
});

function Balances() {
  const { tripId } = useParams({ from: "/trip/$tripId/balances" });
  const trip = useTripStore((state) =>
    state.trips.find((t) => t.id === tripId),
  )!;
  const balances = useMemo(() => calculateBalances(trip), [trip]);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="space-y-3 md:space-y-4">
      {balances.map((b) => {
        const name =
          trip.members.find((m) => m.id === b.memberId)?.name || "Unknown";
        const isPositive = b.net > 0.01;
        const isNegative = b.net < -0.01;

        return (
          <div key={b.memberId} className="balance-card bento-card p-4 md:p-6">
            <div className="flex justify-between items-end mb-3 md:mb-4">
              <div>
                <h4 className="text-xl md:text-2xl font-black tracking-tighter">
                  {name}
                </h4>
                <p className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-widest">
                  Paid {formatCurrency(b.paid, trip.currency)}
                </p>
              </div>
              <div
                className={cn(
                  "text-lg md:text-2xl font-black mono",
                  isPositive
                    ? "text-forest"
                    : isNegative
                      ? "text-accent"
                      : "text-gray-300",
                )}
              >
                {isPositive && "+"}
                {formatCurrency(b.net, trip.currency)}
              </div>
            </div>
            <div className="h-2 md:h-3 bg-paper rounded-full overflow-hidden flex justify-center">
              <div
                id={`bar-${b.memberId}`}
                className={cn(
                  "h-full rounded-full",
                  isPositive
                    ? "bg-forest"
                    : isNegative
                      ? "bg-accent"
                      : "bg-gray-200",
                )}
                style={{ width: `${Math.min(Math.abs(b.net) / 10, 100)}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
