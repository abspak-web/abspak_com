import ServicesOverview from '../sections/ServicesOverview'

export default function ServicesPage() {
  return (
    <div className="bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 pt-16 pb-10 text-center space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-primary">Services</p>
        <h1 className="text-4xl font-semibold text-slate-900">What we do</h1>
        <p className="text-slate-500">
          ABS Education Consultants offers end-to-end support for students targeting UK
          universities—with expansion plans for the US, Germany, and the wider EU.
        </p>
      </div>
      <ServicesOverview variant="list" />
    </div>
  )
}

