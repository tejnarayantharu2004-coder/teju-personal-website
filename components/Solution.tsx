import { Gauge, LineChart, Target } from "lucide-react";

const items = [
  {
    icon: Target,
    title: "No guessing",
    body: "Each campaign starts from offer, audience, funnel, and tracking clarity.",
  },
  {
    icon: Gauge,
    title: "No random campaigns",
    body: "Testing is structured so every result teaches the next profitable move.",
  },
  {
    icon: LineChart,
    title: "Predictable growth",
    body: "Scale what works, cut what drains budget, and keep decisions simple.",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            The solution
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            A Simple Meta Ads System That Actually Works
          </h2>
          <p className="mt-5 text-lg leading-8 text-stone-300">
            TPT helps you move from scattered ad activity to a conversion system built for clarity,
            testing, and profitable scaling.
          </p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="glass-panel rounded-lg p-6 transition hover:-translate-y-1">
              <item.icon className="h-8 w-8 text-[#f0cf68]" aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 leading-7 text-stone-300">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
