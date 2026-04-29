const testimonials = [
  {
    quote:
      "We finally understood where our ad money was going. The system made the leads more consistent and the decisions easier.",
    name: "Business Owner",
    role: "Service brand",
  },
  {
    quote:
      "The biggest change was clarity. Instead of boosting posts, we started testing properly and following the numbers.",
    name: "Founder",
    role: "Local business",
  },
  {
    quote:
      "Our campaign structure became cleaner, reporting became simple, and the team knew what to improve next.",
    name: "Marketing Lead",
    role: "Growth team",
  },
];

const stats = ["3X ROI", "Consistent daily leads", "Lower wasted spend"];

export default function Testimonials() {
  return (
    <section id="proof" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
              Social proof
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
              Built to make growth feel measurable, not mysterious.
            </h2>
            <div className="mt-8 grid gap-3">
              {stats.map((stat) => (
                <div key={stat} className="rounded-lg border border-[#d4af37]/18 bg-[#d4af37]/8 p-5">
                  <p className="text-2xl font-bold text-[#f0cf68]">{stat}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <article key={item.name} className="glass-panel rounded-lg p-6">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#f4dd83] to-[#b8962e] text-sm font-black text-black">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{item.name}</h3>
                    <p className="text-sm text-stone-400">{item.role}</p>
                  </div>
                </div>
                <p className="text-sm leading-6 text-stone-300">&ldquo;{item.quote}&rdquo;</p>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 text-center text-sm font-semibold text-stone-400 sm:grid-cols-4">
          {["Client Logo", "Client Logo", "Client Logo", "Client Logo"].map((logo, index) => (
            <div key={`${logo}-${index}`} className="rounded-lg border border-white/10 bg-white/[0.03] p-4">
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
