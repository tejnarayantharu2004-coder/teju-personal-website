const steps = [
  {
    title: "Fix the Foundation",
    body: "Clarify offer, audience, positioning, funnel path, and tracking gaps before budget scales.",
  },
  {
    title: "Build Conversion System",
    body: "Map ads, landing journey, WhatsApp flow, follow-up, and reporting around one clear goal.",
  },
  {
    title: "Launch & Test",
    body: "Run structured creative, copy, targeting, and offer tests with defined success metrics.",
  },
  {
    title: "Optimize for Profit",
    body: "Move budget toward winners, improve weak points, and make scaling decisions from data.",
  },
];

export default function Steps() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            How it works
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Four steps from confusion to controlled growth.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article key={step.title} className="relative rounded-lg border border-white/10 bg-white/[0.04] p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#d4af37] text-sm font-black text-black">
                {index + 1}
              </span>
              <h3 className="mt-6 text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-stone-300">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
