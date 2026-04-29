import { Eye, MessageCircle, ShieldCheck, Timer } from "lucide-react";
import ContactForm from "./ContactForm";

const trust = [
  {
    icon: Eye,
    title: "Transparency",
    body: "You see what is being tested, what changed, and why it matters.",
  },
  {
    icon: MessageCircle,
    title: "Clear communication",
    body: "Simple updates, plain language, and no confusing ad jargon.",
  },
  {
    icon: ShieldCheck,
    title: "Measurable results",
    body: "Decisions are tied to leads, costs, conversion quality, and profit signals.",
  },
];

export default function CTA() {
  return (
    <>
      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 md:grid-cols-3">
            {trust.map((item) => (
              <article key={item.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
                <item.icon className="h-8 w-8 text-[#f0cf68]" aria-hidden="true" />
                <h2 className="mt-5 text-xl font-semibold text-white">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-stone-300">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-[#d4af37]/20 bg-[#d4af37]/8 p-6 sm:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f0cf68]">
              Risk reversal
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-white">No blind commitments.</h2>
            <p className="mt-4 leading-7 text-stone-300">
              Start with a clear diagnosis. You get expectations, priorities, and a practical view
              of what needs to happen before any serious ad spend.
            </p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-6 sm:p-8">
            <div className="flex items-center gap-3 text-[#f0cf68]">
              <Timer className="h-7 w-7" aria-hidden="true" />
              <p className="text-sm font-semibold uppercase tracking-[0.2em]">Urgency</p>
            </div>
            <h2 className="mt-3 text-3xl font-semibold text-white">The cost of waiting compounds.</h2>
            <p className="mt-4 leading-7 text-stone-300">
              Competitors are testing offers, learning faster, and buying attention while ad costs
              keep moving. Every unclear campaign delays the data you need to scale.
            </p>
          </div>
        </div>
      </section>

      <section id="book-call" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-lg border border-[#d4af37]/25 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.20),rgba(255,255,255,0.04)_42%,rgba(255,255,255,0.02)_100%)] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.35)] sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#f0cf68]">
                Final CTA
              </p>
              <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
                Book Your Free Strategy Call Now
              </h2>
              <p className="mt-5 text-lg leading-8 text-stone-300">
                No pressure. Just clarity. Share where your business is stuck, and TPT will review
                the next best move for your Meta Ads.
              </p>
              <a
                href="https://wa.me/9779804424395?text=Hi%20TPT%2C%20I%20want%20to%20book%20a%20free%20strategy%20call."
                className="mt-8 inline-flex h-13 items-center justify-center rounded-full bg-[#25D366] px-7 font-semibold text-black shadow-[0_16px_40px_rgba(37,211,102,0.22)] transition hover:-translate-y-1 hover:bg-[#31e176]"
              >
                <MessageCircle className="mr-2 h-5 w-5" aria-hidden="true" />
                Chat on WhatsApp
              </a>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/25 p-5 sm:p-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
