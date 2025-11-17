import services from '../data/services'

export default function ServicesOverview({ variant = 'grid' }) {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 space-y-10">
        <header className="space-y-3 text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.2em] text-primary">Our Services</p>
          <h2 className="text-3xl md:text-4xl font-semibold text-slate-900">
            Complete support across your study abroad journey
          </h2>
          <p className="text-slate-500">
            ABS Education provides high-touch guidance from university selection through
            visa approvals and post-study plans.
          </p>
        </header>
        <div
          className={
            variant === 'grid'
              ? 'grid gap-6 md:grid-cols-3'
              : 'flex flex-col gap-6 max-w-3xl mx-auto'
          }
        >
          {services.map((service) => (
            <article
              key={service.title}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition duration-300"
            >
              <h3 className="text-xl font-semibold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

