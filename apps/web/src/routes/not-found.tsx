import { Link } from "@tanstack/react-router";
import { CalculatorGroups } from "./home.tsx";

export function NotFoundPage() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="mt-1 text-zinc-600">This address doesn't match a calculator.</p>
        <Link to="/" className="mt-2 inline-block text-emerald-700 underline">
          Go to the home page
        </Link>
      </div>
      <CalculatorGroups />
    </div>
  );
}
