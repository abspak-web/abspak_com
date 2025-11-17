import services from '../../../data/services'

export default function ServicesStrip() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header className="text-center space-y-3">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Our Services</p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Built for every milestone in your study abroad plan
          </h2>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition duration-300"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">
                {service.title}
              </p>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

