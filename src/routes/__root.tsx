import {
  createRootRoute,
  Link,
  Outlet,
  useLocation,
} from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { cn } from "../lib/utils";

export const Route = createRootRoute({
  component: () => {
    const location = useLocation();
    const isProfilePage = location.pathname.startsWith("/profile");

    return (
      <div className="min-h-screen bg-background flex flex-col font-sans text-neutral-100 selection:bg-primary selection:text-white relative overflow-x-hidden">
        <nav className="z-50 px-6 py-4 bg-surface/80 backdrop-blur-md border-b border-neutral-800 sticky top-0">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <Link
              to="/"
              className="flex items-center gap-3 font-display font-bold text-2xl tracking-tight text-white hover:opacity-90 transition-opacity"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white shadow-glow">
                <Zap size={18} fill="currentColor" />
              </div>
              Yamanaka
            </Link>
          </div>
        </nav>
        <main className="flex-1 max-w-5xl w-full mx-auto p-6 relative z-10">
          <Outlet />
        </main>

        <img
          src="/hero.png"
          alt="Hero"
          className={cn(
            "fixed bottom-0 right-0 pointer-events-none transition-all duration-700 ease-in-out z-0",
            isProfilePage
              ? "w-[180px] md:w-[240px] opacity-100 translate-y-2 translate-x-4 grayscale-[0.5]"
              : "w-[300px] md:w-[500px] opacity-80 translate-y-0 translate-x-0",
          )}
        />
      </div>
    );
  },
});
