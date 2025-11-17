export const contactChannels = [
  {
    label: 'WhatsApp Hotline',
    value: '+92 300 1234567',
    href: 'https://wa.me/923001234567',
    description: 'Instant responses during business hours (9 AM – 9 PM PKT). Perfect for quick questions, intake deadlines, and urgent visa updates.',
    icon: '💬',
    badge: 'Fastest response',
    color: 'from-green-500 to-green-600',
  },
  {
    label: 'Email Desk',
    value: 'hello@abseducation.com',
    href: 'mailto:hello@abseducation.com',
    description: 'Detailed queries, application documents, and follow-ups. Same-day responses guaranteed.',
    icon: '✉️',
    badge: 'Same-day reply',
    color: 'from-primary to-slate-700',
  },
  {
    label: 'Discovery Call',
    value: '15-min consultation',
    href: '/contact#form',
    description: 'Book a free 15-minute call to discuss your UK study goals, timeline, and how ABS can help.',
    icon: '📞',
    badge: 'Free consultation',
    color: 'from-secondary to-sky-600',
  },
]

export const officeHours = {
  weekdays: 'Monday – Friday: 9 AM – 6 PM PKT',
  weekends: 'Saturday: 10 AM – 2 PM PKT',
  closed: 'Sunday: Closed',
  timezone: 'Pakistan Standard Time (PKT)',
}

export default { contactChannels, officeHours }

