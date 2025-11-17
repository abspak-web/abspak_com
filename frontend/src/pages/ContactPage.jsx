export default function ContactPage() {
  const contactMethods = [
    {
      label: 'WhatsApp',
      value: '+92 300 1234567',
      href: 'https://wa.me/923001234567',
      description: 'Instant responses during business hours.',
    },
    {
      label: 'Email',
      value: 'hello@abseducation.com',
      href: 'mailto:hello@abseducation.com',
      description: 'Detailed queries, application documents, and follow-ups.',
    },
  ]

  return (
    <div className="bg-white">
      <div className="max-w-3xl mx-auto px-4 py-16 space-y-10">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-primary">Contact</p>
          <h1 className="text-4xl font-semibold text-slate-900">
            Connect with ABS Education Consultants
          </h1>
          <p className="text-slate-500">
            Whether you have a quick question or need full application support, our team
            is available via WhatsApp and email.
          </p>
        </header>
        <div className="grid gap-6">
          {contactMethods.map((method) => (
            <a
              key={method.label}
              href={method.href}
              className="border border-slate-200 rounded-2xl px-6 py-5 hover:border-primary hover:shadow-md transition"
              target={method.label === 'WhatsApp' ? '_blank' : undefined}
              rel={method.label === 'WhatsApp' ? 'noreferrer' : undefined}
            >
              <p className="text-sm font-semibold text-primary uppercase tracking-wide">
                {method.label}
              </p>
              <p className="text-2xl font-semibold text-slate-900">{method.value}</p>
              <p className="text-slate-500 text-sm mt-2">{method.description}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

