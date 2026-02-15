import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Zap } from "lucide-react";

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-background flex flex-col font-sans text-neutral-100 selection:bg-primary selection:text-white">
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
      <main className="flex-1 max-w-5xl w-full mx-auto p-6">
        <Outlet />
      </main>
    </div>
  ),
});
