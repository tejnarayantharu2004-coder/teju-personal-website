import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";

const metrics = [
  { value: "3X", label: "ROI focus" },
  { value: "24/7", label: "tracking clarity" },
  { value: "4-step", label: "growth system" },
];

export default function Hero() {
  return (
    <section id="top" className="relative px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24">
      <div className="mx-auto max-w-7xl">
        <div className="section-fade mx-auto flex max-w-5xl flex-col items-center text-center">
          <div className="mb-6 inline-flex items-center rounded-full border border-[#d4af37]/20 bg-[#d4af37]/8 px-4 py-2 text-sm font-medium text-[#f0cf68]">
            <ShieldCheck className="mr-2 h-4 w-4" aria-hidden="true" />
            System-driven Meta Ads for lead and sales growth
          </div>
          <h1 className="mx-auto max-w-5xl text-balance text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
            Turn Your Ads Into a <span className="gold-text">Predictable Sales Machine</span>{" "}
            &mdash; Without Guessing or Wasting Money
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-stone-300 sm:text-xl">
            Stop boosting posts and hoping for results. Get a simple, proven system that brings
            consistent leads and sales into your business.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href="#book-call"
              className="inline-flex h-13 items-center justify-center rounded-full bg-gradient-to-r from-[#c9a44c] via-[#d4af37] to-[#b8962e] px-6 text-base font-bold text-black shadow-[0_20px_55px_rgba(212,175,55,0.28)] transition hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(212,175,55,0.36)]"
            >
              Book a Free Strategy Call
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href="https://wa.me/9779804424395?text=Hi%20TPT%2C%20I%20want%20to%20discuss%20Meta%20Ads."
              className="inline-flex h-13 items-center justify-center rounded-full bg-[#25D366] px-6 text-base font-semibold text-black shadow-[0_16px_40px_rgba(37,211,102,0.22)] transition hover:-translate-y-1 hover:bg-[#31e176]"
            >
              <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
          <dl className="mx-auto mt-10 grid w-full max-w-xl grid-cols-3 gap-3 text-left">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
                <dt className="text-2xl font-bold text-[#f0cf68]">{metric.value}</dt>
                <dd className="mt-1 text-xs leading-5 text-stone-400">{metric.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
