import ukUniversities from '../data/universities'

export default function UniversityPartners() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header className="space-y-3 text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-primary">Partner Network</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">
            Trusted pathways to leading UK universities
          </h2>
          <p className="text-slate-500">
            ABS maintains close collaboration with universities across the United Kingdom.
            We are actively expanding to the US, Germany, and Europe.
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
          <div className="bg-primary text-white rounded-xl px-5 py-4 text-sm font-semibold shadow-lg">
            + Future partners in the US, Germany, and Europe
          </div>
        </div>
      </div>
    </section>
  )
}

