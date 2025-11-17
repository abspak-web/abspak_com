import successMetrics from '../data/stats'

export default function SuccessMetrics() {
  return (
    <section className="py-16 bg-primary text-white">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-200">Impact in numbers</p>
          <h2 className="text-3xl font-semibold">Measurable outcomes for ABS students</h2>
          <p className="text-slate-100">
            Transparent metrics inspired by the best-performing landing pages—because
            consultants need more than promises.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {successMetrics.map((metric) => (
            <article
              key={metric.label}
              className="bg-white/10 border border-white/20 rounded-2xl p-6 space-y-3 backdrop-blur"
            >
              <p className="text-4xl font-semibold">{metric.value}</p>
              <p className="uppercase text-xs tracking-[0.3em] text-sky-200">{metric.label}</p>
              <p className="text-sm text-slate-100">{metric.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

