import resources from '../data/resources'

export default function ResourceShowcase() {
  return (
    <section className="py-16 bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 space-y-8">
        <header className="space-y-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Resources</p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Tools counselors can hand to students instantly
          </h2>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {resources.map((resource) => (
            <article
              key={resource.title}
              className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-slate-900">{resource.title}</h3>
              <p className="text-sm text-slate-500 mt-2">{resource.description}</p>
              <button className="mt-4 text-primary font-semibold text-sm underline underline-offset-4">
                {resource.action}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

