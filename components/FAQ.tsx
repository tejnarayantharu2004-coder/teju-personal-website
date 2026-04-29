const faqs = [
  {
    question: "Ads didn't work before. Why would this be different?",
    answer:
      "Most failed campaigns are not proof that ads cannot work. They usually show that the offer, tracking, funnel, creative, or testing system was incomplete. The first step is finding the real leak before spending harder.",
  },
  {
    question: "What if I lose money?",
    answer:
      "No serious advertiser can promise zero risk, but the system is designed to reduce blind spending. Budgets, tests, and expectations are set clearly so decisions are based on evidence instead of hope.",
  },
  {
    question: "Is it expensive?",
    answer:
      "The goal is not to spend more. The goal is to make your current and future spend more accountable. You will get clarity on what budget makes sense for your offer and growth stage.",
  },
  {
    question: "Will it work for me?",
    answer:
      "A free strategy call checks your offer, audience, current funnel, and numbers first. If Meta Ads is not the right next move, you will know before making a blind commitment.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            Objection handling
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Clear answers before you commit.
          </h2>
          <p className="mt-5 text-lg leading-8 text-stone-300">
            The goal is not pressure. The goal is to understand what is broken, what is possible,
            and what a realistic next step looks like.
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-lg border border-white/10 bg-white/[0.04] p-5 open:border-[#d4af37]/30 open:bg-[#d4af37]/8"
            >
              <summary className="cursor-pointer list-none text-lg font-semibold text-white">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="text-[#f0cf68] transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-4 text-sm leading-6 text-stone-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
