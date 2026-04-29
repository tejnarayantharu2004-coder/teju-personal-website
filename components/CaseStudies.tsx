const cases = [
  {
    title: "Local service business",
    problem: "Leads were coming randomly and the owner did not know which ads were working.",
    solution: "Rebuilt campaign structure, cleaned tracking, and tested clearer service offers.",
    result: "More predictable daily inquiries with cleaner cost-per-lead visibility.",
  },
  {
    title: "Ecommerce brand",
    problem: "Spend was increasing but profitable purchases were not scaling with it.",
    solution: "Separated testing and scaling campaigns, improved creatives, and tracked profit signals.",
    result: "Budget moved toward winning products and weak creative spend was reduced.",
  },
  {
    title: "Coaching offer",
    problem: "Traffic clicked, but very few people booked calls or started WhatsApp conversations.",
    solution: "Aligned ad copy, landing message, and follow-up flow around one conversion action.",
    result: "Higher-quality conversations and a simpler path from click to booked call.",
  },
];

export default function CaseStudies() {
  return (
    <section id="cases" className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            Case studies
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Practical fixes for real ad problems.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {cases.map((study) => (
            <article key={study.title} className="rounded-lg border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-xl font-semibold text-white">{study.title}</h3>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-red-200">Problem</p>
                  <p className="mt-2 text-sm leading-6 text-stone-300">{study.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f0cf68]">Solution</p>
                  <p className="mt-2 text-sm leading-6 text-stone-300">{study.solution}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">Result</p>
                  <p className="mt-2 text-sm leading-6 text-stone-300">{study.result}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
