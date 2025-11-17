const regions = [
  {
    name: 'United Kingdom',
    status: 'Live',
    description: 'Primary focus with in-country reps and on-campus collaborations.',
    badge: 'Open now',
  },
  {
    name: 'United States',
    status: 'Pilot',
    description: 'Partner onboarding underway. STEM and Business programs prioritized.',
    badge: 'Coming soon',
  },
  {
    name: 'Germany & Europe',
    status: 'Discovery',
    description: 'DAAD, public universities, and pathway partners in evaluation.',
    badge: 'Coming soon',
  },
]

export default function GlobalExpansion() {
  return (
    <section className="py-16 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header className="space-y-3 text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-200">Future regions</p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            Built for UK dominance, engineered for global rollout
          </h2>
          <p className="text-slate-200">
            Consultants can already hint at upcoming destinations. This section mirrors
            the “blink options” you mentioned for US/Germany/Europe.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {regions.map((region) => (
            <article
              key={region.name}
              className="bg-slate-800/80 border border-white/10 rounded-2xl p-6 space-y-4 backdrop-blur"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-sky-200">{region.status}</p>
                  <h3 className="text-xl font-semibold">{region.name}</h3>
                </div>
                <span className="px-3 py-1 text-xs uppercase tracking-wide rounded-full bg-white/10">
                  {region.badge}
                </span>
              </div>
              <p className="text-slate-200 text-sm">{region.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

