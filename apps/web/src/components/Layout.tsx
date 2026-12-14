import { Link, Outlet } from "@tanstack/react-router";
import { calculators } from "../calculators.ts";

export function Layout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col px-4">
      <header className="flex flex-wrap items-baseline justify-between gap-2 py-5">
        <Link to="/" className="text-lg font-semibold">
          Financial calculators
        </Link>
        <nav className="flex flex-wrap gap-3 text-sm text-zinc-600">
          {calculators.map((calculator) => (
            <Link
              key={calculator.path}
              to={calculator.path}
              className="hover:text-emerald-700"
              activeProps={{ className: "text-emerald-700 font-medium" }}
            >
              {calculator.name.replace(" calculator", "")}
            </Link>
          ))}
        </nav>
      </header>
      <main className="flex-1 pb-10">
        <Outlet />
      </main>
      <footer className="border-t border-zinc-200 py-5 text-xs text-zinc-500">
        Estimates for planning, not financial advice. Open source under the AGPL.
      </footer>
    </div>
  );
}
