import { CheckCircle2 } from "lucide-react";

const benefits = [
  "Consistent leads",
  "Clear strategy",
  "Scalable growth",
  "Confidence in decisions",
];

export default function Benefits() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-lg border border-[#d4af37]/20 bg-[#d4af37]/8 p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f0cf68]">
              Benefits
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Better decisions. Better leads. Better use of every ad rupee.
            </h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-3 rounded-lg bg-black/30 p-4 text-stone-100">
                <CheckCircle2 className="h-5 w-5 flex-none text-[#f0cf68]" aria-hidden="true" />
                <span className="font-semibold">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
