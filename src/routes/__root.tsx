import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { AppLogo } from "../components/ui/Logo";

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-paper flex flex-col">
      <nav className="z-50 px-4 py-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 font-black text-3xl tracking-tighter text-[#1A1A1A]"
          >
            <div className="w-10 h-10 flex items-center justify-center text-white">
              <AppLogo />
            </div>
            split
          </Link>
        </div>
      </nav>
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 pb-24">
        <Outlet />
      </main>
    </div>
  ),
});
