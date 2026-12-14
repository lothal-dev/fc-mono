import { Link } from "@tanstack/react-router";
import { calculators } from "../calculators.ts";

export function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Financial calculators for India</h1>
        <p className="mt-1 text-zinc-600">
          Quick answers in rupees, with the working shown and the official source linked.
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {calculators.map((calculator) => (
          <li key={calculator.path}>
            <Link
              to={calculator.path}
              className="block rounded-xl border border-zinc-200 bg-white p-5 hover:border-emerald-600"
            >
              <span className="font-medium">{calculator.name}</span>
              <span className="mt-1 block text-sm text-zinc-600">{calculator.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
