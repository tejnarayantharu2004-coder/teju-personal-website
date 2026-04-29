import { TrendingDown, TrendingUp } from "lucide-react";

export default function Problem() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            Why it feels stuck
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Inconsistent ads create inconsistent confidence.
          </h2>
          <p className="mt-5 text-lg leading-8 text-stone-300">
            One week the campaign looks promising. The next week, leads slow down, costs rise, and
            every decision starts feeling like a guess.
          </p>
          <p className="mt-4 text-lg leading-8 text-stone-300">
            The issue is rarely one button, one audience, or one creative. It is usually a missing
            growth system: weak offer clarity, unclear funnel steps, poor tracking, and random
            testing.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-red-400/15 bg-red-500/8 p-6">
            <TrendingDown className="h-8 w-8 text-red-300" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold text-white">Bad weeks</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-stone-300">
              <li>High spend with low-quality leads</li>
              <li>Confusing numbers and unclear next steps</li>
              <li>Campaign changes made from panic</li>
            </ul>
          </div>
          <div className="rounded-lg border border-[#d4af37]/25 bg-[#d4af37]/8 p-6">
            <TrendingUp className="h-8 w-8 text-[#f0cf68]" aria-hidden="true" />
            <h3 className="mt-5 text-xl font-semibold text-white">Good weeks</h3>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-stone-300">
              <li>Clear targeting and conversion path</li>
              <li>Tests that explain what to improve</li>
              <li>Decisions guided by profit signals</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
