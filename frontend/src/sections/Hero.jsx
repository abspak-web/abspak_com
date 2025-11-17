export default function Hero() {
  return (
    <section className="bg-primary text-white py-16">
      <div className="max-w-6xl mx-auto px-4 grid gap-8 md:grid-cols-2 items-center">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.2em] text-sky-200">
            ABS Education Consultants
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
            Guiding ambitious students to top UK universities
          </h1>
          <p className="text-lg text-slate-100">
            Personalized counseling, visa support, and career guidance tailored to your
            dream study destination.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="/contact"
              className="bg-white text-primary font-semibold px-6 py-3 rounded-lg shadow-lg"
            >
              Talk to a counselor
            </a>
            <a
              href="https://wa.me/923001234567"
              className="border border-white text-white font-semibold px-6 py-3 rounded-lg"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
        <div className="bg-white/10 rounded-2xl p-6 space-y-4 backdrop-blur">
          <h2 className="text-xl font-semibold">Future expansion</h2>
          <p className="text-slate-100">
            UK focus today. US, Germany, and Europe pathways coming soon.
          </p>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {['United Kingdom', 'United States', 'Germany', 'Europe'].map((region) => (
              <div
                key={region}
                className="bg-white/5 rounded-lg px-4 py-3 border border-white/10"
              >
                <p className="font-semibold">{region}</p>
                <p className="text-slate-200 text-xs">
                  {region === 'United Kingdom' ? 'Open' : 'Coming soon'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

