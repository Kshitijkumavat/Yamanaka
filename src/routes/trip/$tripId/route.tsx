import {
  createFileRoute,
  Outlet,
  Link,
  useParams,
  useLocation,
} from "@tanstack/react-router";
import { useTripStore } from "../../../lib/store";
import { Users, Receipt, Scale, HandCoins } from "lucide-react";
import { cn } from "../../../lib/utils";

export const Route = createFileRoute("/trip/$tripId")({
  component: TripLayout,
});

function TripLayout() {
  const { tripId } = useParams({ from: "/trip/$tripId" });
  const trip = useTripStore((state) =>
    state.trips.find((t) => t.id === tripId),
  );
  const location = useLocation();

  if (!trip)
    return (
      <div className="p-20 text-center font-black tracking-tighter text-2xl md:text-3xl">
        TRIP NOT FOUND
      </div>
    );

  const tabs = [
    { name: "Expenses", path: `/trip/${tripId}/expenses`, icon: Receipt },
    { name: "People", path: `/trip/${tripId}/people`, icon: Users },
    { name: "Balances", path: `/trip/${tripId}/balances`, icon: Scale },
    { name: "Settle", path: `/trip/${tripId}/settle`, icon: HandCoins },
  ];

  return (
    <div className="space-y-6 md:space-y-8">
      <header className="flex flex-col gap-1 md:gap-2">
        <h1 className="text-2xl md:text-5xl font-black tracking-tighter leading-tight">
          {trip.name}
        </h1>
        <div className="flex gap-2">
          <div className="px-2 py-0.5 md:px-3 md:py-1 bg-black/5 rounded-full text-[8px] md:text-[10px] font-black uppercase tracking-widest text-gray-500">
            {trip.members.length} Members
          </div>
        </div>
      </header>

      <nav className="flex p-1 bg-white/50 backdrop-blur-md rounded-xl md:rounded-2xl border border-black/5 z-40 overflow-x-auto no-scrollbar">
        {tabs.map((tab) => {
          const isActive = location.pathname.includes(tab.path);
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={cn(
                "flex items-center gap-1.5 md:gap-2 px-3 py-2 md:px-6 md:py-3 rounded-lg md:rounded-xl font-bold text-[10px] md:text-xs uppercase tracking-widest transition-all whitespace-nowrap",
                isActive
                  ? "bg-white shadow-sm text-accent"
                  : "text-gray-400 hover:text-gray-600",
              )}
            >
              <tab.icon
                size={14}
                className="md:w-4 md:h-4"
                strokeWidth={isActive ? 3 : 2}
              />
              {tab.name}
            </Link>
          );
        })}
      </nav>

      <div className="pb-8 md:pb-12">
        <Outlet />
      </div>
    </div>
  );
}
