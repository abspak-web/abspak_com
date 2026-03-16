const alignments = {
  center: 'text-center mx-auto',
  left: 'text-left',
}

const themes = {
  light: {
    eyebrow: 'text-primary',
    title: 'text-slate-900',
    subtitle: 'text-slate-500',
  },
  dark: {
    eyebrow: 'text-sky-200',
    title: 'text-white',
    subtitle: 'text-slate-200',
  },
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  alignment = 'center',
  theme = 'light',
  className = '',
}) {
  const alignClass = alignments[alignment] ?? alignments.center
  const palette = themes[theme] ?? themes.light

  return (
    <header className={`space-y-3 max-w-3xl ${alignClass} ${className}`}>
      {eyebrow && (
        <p className={`text-sm uppercase tracking-[0.35em] font-semibold ${palette.eyebrow}`}>
          {eyebrow}
        </p>
      )}
      {title && <h2 className={`text-3xl md:text-4xl font-semibold ${palette.title}`}>{title}</h2>}
      {subtitle && (
        <p className={`leading-relaxed ${palette.subtitle}`}>{subtitle}</p>
      )}
    </header>
  )
}

