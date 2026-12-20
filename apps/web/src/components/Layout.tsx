import { useEffect, useState } from "react";
import { Link, Outlet } from "@tanstack/react-router";
import { groupedCalculators } from "../calculators.ts";

const SITE_NAME = "Financial calculators";

function CalculatorNav({ onPick }: { onPick?: () => void }) {
  return (
    <nav aria-label="Calculators" className="flex flex-col gap-5 text-sm">
      {groupedCalculators().map(({ group, calculators }) => (
        <div key={group}>
          <h2 className="mb-1 px-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {group}
          </h2>
          <ul className="flex flex-col gap-0.5">
            {calculators.map((calculator) => (
              <li key={calculator.path}>
                <Link
                  to={calculator.path}
                  onClick={onPick}
                  className="block rounded-md px-2 py-2 text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  activeProps={{
                    className: "bg-accent font-medium text-primary",
                    "aria-current": "page",
                  }}
                >
                  {calculator.name.replace(" calculator", "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function Layout() {
  const [open, setOpen] = useState(false);

  // Close the menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="min-h-screen lg:pl-64">
      <aside className="fixed inset-y-0 left-0 hidden w-64 overflow-y-auto border-r bg-background p-4 lg:block">
        <Link to="/" className="mb-6 block px-2 text-lg font-semibold">
          {SITE_NAME}
        </Link>
        <CalculatorNav />
      </aside>

      <header className="sticky top-0 z-10 border-b bg-background lg:hidden">
        <div className="flex items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-semibold">
            {SITE_NAME}
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="h-11 rounded-md border px-4 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {open ? "Close menu" : "Menu"}
          </button>
        </div>
        {open && (
          <div id="mobile-menu" className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t p-4">
            <CalculatorNav onPick={() => setOpen(false)} />
          </div>
        )}
      </header>

      <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-4 lg:px-8">
        <main className="flex-1 py-6 lg:py-10">
          <Outlet />
        </main>
        <footer className="border-t py-5 text-xs text-muted-foreground">
          Estimates for planning, not financial advice. Open source under the AGPL.
        </footer>
      </div>
    </div>
  );
}
