import { createFileRoute, Link } from "@tanstack/react-router";
import { useTripStore } from "../lib/store";
import { Plus, ArrowUpRight, Trash2 } from "lucide-react";
import { useRef } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const trips = useTripStore((state) => state.trips);
  const deleteTrip = useTripStore((state) => state.deleteTrip);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={containerRef} className="space-y-6 md:space-y-10">
      <div className="flex justify-between items-end border-b border-black pb-6 md:pb-10">
        <div>
          <h1 className="text-3xl md:text-6xl font-black tracking-tighter leading-none">
            Your Trips
          </h1>
        </div>
        <Link
          to="/create"
          className="md:w-16 md:h-16 w-12 h-12 bg-accent text-white rounded-2xl md:rounded-3xl flex items-center justify-center shadow-2xl shadow-accent/40 btn-tactile"
        >
          <Plus size={24} className="md:w-8 md:h-8" strokeWidth={3} />
        </Link>
      </div>

      {trips.length === 0 ? (
        <div className="bento-card p-12 md:p-20 text-center border-dashed border-2 border-black/10 bg-transparent">
          <p className="text-lg md:text-xl font-medium text-gray-400">
            No trips yet. Start planning!
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:gap-6 sm:grid-cols-2">
          {trips.map((trip) => (
            <div
              key={trip.id}
              className="trip-card bento-card p-5 md:p-8 relative group overflow-hidden"
            >
              <Link
                to="/trip/$tripId"
                params={{ tripId: trip.id }}
                className="block"
              >
                <div className="flex justify-between items-start mb-8 md:mb-12">
                  <div className="space-y-1">
                    <h3 className="text-xl md:text-3xl font-bold tracking-tighter leading-tight">
                      {trip.name}
                    </h3>
                    <p className="text-[10px] md:text-sm font-bold text-gray-400 uppercase tracking-widest">
                      {trip.members.length} Members
                    </p>
                  </div>
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-paper flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors">
                    <ArrowUpRight size={20} className="md:w-6 md:h-6" />
                  </div>
                </div>
                <div className="flex items-end justify-between">
                  <div className="mono text-2xl md:text-4xl font-black">
                    {trip.currency}
                    {trip.expenses
                      .reduce((sum, e) => sum + e.amount, 0)
                      .toLocaleString()}
                  </div>
                </div>
              </Link>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  if (confirm("Delete this trip?")) deleteTrip(trip.id);
                }}
                className="absolute bottom-3 right-3 md:bottom-4 md:right-4 text-gray-300 hover:text-red-500 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity p-2"
              >
                <Trash2 size={16} className="md:w-[18px] md:h-[18px]" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
