import { motion } from 'framer-motion'
import { fadeInUp, scaleIn } from '../../../components/motionConfig'

const MotionDiv = motion.div
const MotionAnchor = motion.a

const stats = [
  { label: 'Visa approvals', value: '98%' },
  { label: 'Students guided', value: '450+' },
  { label: 'UK partners', value: '10+' },
]

const intakes = [
  { label: 'Autumn 2025', detail: 'Priority CAS slots – applications closing soon', tag: 'Open' },
  { label: 'Spring 2026', detail: 'Interview coaching + offer fast-tracks', tag: 'Hot' },
  { label: 'Fast-track', detail: 'Same-year transfers & pre-masters pathways', tag: 'Limited' },
]

const ctaLinks = [
  {
    label: 'Book UK counseling',
    href: '/contact',
    variant: 'solid',
  },
  {
    label: 'WhatsApp hotline',
    href: 'https://wa.me/923001234567',
    variant: 'ghost',
    external: true,
  },
]

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary to-slate-900 text-white">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle,_#3AB9CE_1px,_transparent_1px)] bg-[size:22px_22px]" />
      <div className="absolute -top-10 right-10 h-64 w-64 bg-sky-300/40 blur-[140px]" />
      <div className="absolute -bottom-10 left-0 h-56 w-56 bg-slate-900/50 blur-[160px]" />

      <div className="relative max-w-6xl mx-auto px-4 py-20 grid gap-12 lg:grid-cols-2 items-center">
        <MotionDiv
          className="space-y-8"
          variants={fadeInUp()}
          initial="hidden"
          animate="visible"
        >
          <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-full px-4 py-2 text-xs uppercase tracking-[0.4em]">
            <span className="text-sky-200">ABS Education</span>
            <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
            <span className="text-white">UK only</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight">
            The UK study-abroad partner that obsesses over every milestone.
          </h1>
          <p className="text-lg text-slate-100">
            We live inside UK admissions—CAS statements, credibility interviews, PSW plans, and
            every tiny compliance detail that keeps offers and visas on track.
          </p>

          <div className="flex flex-wrap gap-4">
            {ctaLinks.map((link, index) => (
              <MotionAnchor
                key={link.label}
                href={link.href}
                className={`font-semibold px-6 py-3 rounded-xl shadow-lg transition ${
                  link.variant === 'solid'
                    ? 'bg-white text-primary hover:-translate-y-0.5'
                    : 'border border-white text-white hover:bg-white/10'
                }`}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                variants={fadeInUp(0.1 * (index + 1))}
                initial="hidden"
                animate="visible"
              >
                {link.label}
              </MotionAnchor>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 pt-6">
            {stats.map((stat, index) => (
              <MotionDiv
                key={stat.label}
                className="bg-white/10 border border-white/10 rounded-2xl px-4 py-5 text-center"
                variants={scaleIn(0.1 * index)}
                initial="hidden"
                animate="visible"
              >
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-sky-200">{stat.label}</p>
              </MotionDiv>
            ))}
          </div>
        </MotionDiv>

        <MotionDiv
          className="bg-white/10 rounded-3xl p-8 backdrop-blur space-y-6 border border-white/20 shadow-2xl"
          variants={fadeInUp(0.2)}
          initial="hidden"
          animate="visible"
        >
          <div className="space-y-2">
            <p className="text-sm uppercase tracking-[0.4em] text-sky-200">UK intake radar</p>
            <h2 className="text-2xl font-semibold">Where we’re placing students right now</h2>
            <p className="text-slate-100 text-sm">
              Pick your intake—our counselors run the CAS timelines, visa prep, and arrival playbooks
              with you.
            </p>
          </div>
          <div className="space-y-3">
            {intakes.map((item) => (
              <div
                key={item.label}
                className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">{item.label}</p>
                  <p className="text-sm text-slate-200">{item.detail}</p>
                </div>
                <span className="text-xs uppercase tracking-wide px-3 py-1 rounded-full bg-white/10">
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 px-4 py-4 text-sm text-slate-200">
            <p className="font-semibold text-white">Need an instant callback?</p>
            <p>Drop “UK intake radar” on WhatsApp and we’ll send the exact next steps + checklist.</p>
          </div>
        </MotionDiv>
      </div>
    </section>
  )
}

