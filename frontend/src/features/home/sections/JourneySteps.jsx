import journeySteps from '../data/steps'

export default function JourneySteps() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header className="text-center space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Student journey</p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Every phase mapped with clarity and accountability
          </h2>
          <p className="text-slate-500">
            Students see exactly what’s next—mirroring the structured experience of the
            inspiration site while staying true to ABS.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-2">
          {journeySteps.map((step, index) => (
            <article
              key={step.title}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm relative"
            >
              <span className="absolute -top-4 -left-4 bg-primary text-white text-sm font-semibold w-10 h-10 rounded-full grid place-items-center">
                {index + 1}
              </span>
              <h3 className="text-xl font-semibold text-slate-900">{step.title}</h3>
              <p className="text-slate-500 text-sm mt-2">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

