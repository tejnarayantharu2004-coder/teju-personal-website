import { Check } from "lucide-react";

const included = ["Ad strategy", "Creatives & copy", "Targeting", "Funnel setup", "Tracking", "Optimization"];
const bonuses = ["Simple reporting", "Guidance", "Continuous improvement"];

export default function Includes() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            What&apos;s included
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Everything needed to turn attention into action.
            </h2>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {included.map((item) => (
                <div key={item} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] p-4">
                  <Check className="h-5 w-5 text-[#f0cf68]" aria-hidden="true" />
                  <span className="font-medium text-stone-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass-panel rounded-lg p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
              Bonuses
            </p>
            <h3 className="mt-3 text-2xl font-semibold text-white">Extra clarity while you grow.</h3>
            <div className="mt-7 space-y-3">
              {bonuses.map((bonus) => (
                <div key={bonus} className="flex items-center gap-3 rounded-lg bg-black/30 p-4">
                  <Check className="h-5 w-5 text-[#f0cf68]" aria-hidden="true" />
                  <span className="font-medium text-stone-100">{bonus}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-6 text-stone-300">
              You always know what is happening, what changed, and what the next test is meant to
              prove.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
