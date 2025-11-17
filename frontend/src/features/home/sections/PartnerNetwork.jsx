import ukUniversities from '../../../data/universities'

const regions = [
  { label: 'United Kingdom', status: 'Active', detail: 'Intakes open' },
  { label: 'United States', status: 'In pipeline', detail: 'Launching soon' },
  { label: 'Germany & Europe', status: 'In pipeline', detail: 'Launching soon' },
]

export default function PartnerNetwork() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header className="space-y-3 text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Partner network</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">
            Preferred pathways to leading universities
          </h2>
          <p className="text-slate-500">
            ABS is rooted in UK expertise and expanding fast. We model the inspiration
            site’s credibility section with clarity on what’s live and what’s next.
          </p>
        </header>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {ukUniversities.map((university) => (
            <div
              key={university}
              className="bg-white border border-slate-200 rounded-xl px-5 py-4 text-sm font-medium text-slate-700 shadow-sm"
            >
              {university}
            </div>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {regions.map((region) => (
            <div
              key={region.label}
              className="border border-dashed border-primary/40 rounded-2xl px-5 py-4 bg-white text-sm"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-primary">{region.status}</p>
              <p className="text-lg font-semibold text-slate-900">{region.label}</p>
              <p className="text-slate-500 text-sm">{region.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

