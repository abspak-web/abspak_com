import highlights from '../data/highlights'

export default function Highlights() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-primary">{item.stat}</p>
              <h3 className="text-xl font-semibold text-slate-900 mt-2">{item.title}</h3>
              <p className="text-slate-500 text-sm mt-2">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

