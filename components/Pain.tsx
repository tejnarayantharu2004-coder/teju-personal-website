const pains = [
  "Ads just don't work for me.",
  "I keep spending money but not seeing results.",
  "I don't know what I'm doing wrong.",
];

export default function Pain() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d4af37]">
            The real problem
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            If these thoughts sound familiar, your ads need a system.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {pains.map((pain) => (
            <blockquote
              key={pain}
              className="glass-panel rounded-lg p-6 text-xl font-semibold leading-8 text-stone-100 transition hover:-translate-y-1 hover:border-[#d4af37]/40"
            >
              &ldquo;{pain}&rdquo;
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
