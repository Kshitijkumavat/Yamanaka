import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Zap } from "lucide-react";

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans">
      <nav className="z-50 px-6 py-4 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-black text-2xl tracking-tighter text-slate-900"
          >
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <Zap size={18} fill="currentColor" />
            </div>
            persona.ai
          </Link>
        </div>
      </nav>
      <main className="flex-1 max-w-5xl w-full mx-auto p-6">
        <Outlet />
      </main>
    </div>
  ),
});
