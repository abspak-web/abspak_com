export default function HomeHero() {
  const stats = [
    { label: 'Visa approvals', value: '98%' },
    { label: 'Students guided', value: '450+' },
    { label: 'UK partners', value: '10+' },
  ]

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-slate-900 text-white">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_#3AB9CE_1px,_transparent_1px)] bg-[size:24px_24px]" />
      <div className="relative max-w-6xl mx-auto px-4 py-20 grid gap-12 lg:grid-cols-2 items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-200">ABS Education</p>
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            Trusted consultants for ambitious students targeting the UK—and beyond.
          </h1>
          <p className="text-lg text-slate-100">
            Inspired by Paragon’s clarity, built for ABS vision. We craft launchpads for
            students seeking UK universities now, with US/Germany/Europe pathways
            launching soon.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              className="bg-white text-primary font-semibold px-6 py-3 rounded-lg shadow-lg hover:-translate-y-0.5 transition"
            >
              Start your journey
            </a>
            <a
              href="https://wa.me/923001234567"
              className="border border-white text-white font-semibold px-6 py-3 rounded-lg hover:bg-white/10 transition"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp counselor
            </a>
          </div>
          <div className="flex flex-wrap gap-6 pt-4 text-sky-100 text-sm">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-white">{stat.value}</p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="bg-white/10 rounded-3xl p-8 backdrop-blur space-y-6">
          <h2 className="text-2xl font-semibold">Regions in focus</h2>
          <p className="text-slate-100">
            UK applications are open now. Tap into upcoming intakes for other destinations.
          </p>
          <div className="space-y-3">
            {[
              { region: 'United Kingdom', status: 'Open for Fall & Spring', tag: 'Live' },
              { region: 'United States', status: 'Launching Q1 2026', tag: 'Coming soon' },
              { region: 'Germany & Europe', status: 'Launching Q2 2026', tag: 'Coming soon' },
            ].map((item) => (
              <div
                key={item.region}
                className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{item.region}</p>
                  <p className="text-sm text-slate-200">{item.status}</p>
                </div>
                <span className="text-xs uppercase tracking-wide px-3 py-1 rounded-full bg-white/10">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

