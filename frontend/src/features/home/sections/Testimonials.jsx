import testimonials from '../data/testimonials'

export default function Testimonials() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center space-y-3 mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">Student stories</p>
          <h2 className="text-3xl font-semibold text-slate-900">
            Proof from students who trusted ABS
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="border border-slate-200 rounded-2xl p-6 shadow-sm bg-gradient-to-br from-white to-slate-50"
            >
              <p className="text-slate-700 italic">“{testimonial.quote}”</p>
              <div className="mt-4">
                <p className="font-semibold text-slate-900">{testimonial.name}</p>
                <p className="text-sm text-slate-500">{testimonial.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

