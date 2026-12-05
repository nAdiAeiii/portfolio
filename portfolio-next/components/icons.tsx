/* Inline SVG icons, copied from the original page. All decorative (aria-hidden). */

export function BrandMark() {
  return (
    <svg viewBox="0 0 26 26" aria-hidden="true">
      <path d="M6 19L13 7l7 12z" fill="none" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="13" cy="7" r="3" fill="var(--acc)" />
      <circle cx="6" cy="19" r="3" fill="var(--bg)" stroke="currentColor" strokeWidth="1.3" />
      <circle cx="20" cy="19" r="3" fill="var(--bg)" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  )
}

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, 'aria-hidden': true } as const

export function SunIcon() {
  return (
    <svg className="i-sun" viewBox="0 0 24 24" {...line}>
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}

export function MoonIcon() {
  return (
    <svg className="i-moon" viewBox="0 0 24 24" {...line}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  )
}

export function MenuOpenIcon() {
  return (
    <svg className="i-open" viewBox="0 0 24 24" {...line}>
      <path d="M4 7h16M4 12h16M4 17h10" />
    </svg>
  )
}

export function MenuCloseIcon() {
  return (
    <svg className="i-close" viewBox="0 0 24 24" {...line}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

export function ArrowDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  )
}

export function PrincipleIcon({ name }: { name: 'search' | 'build' }) {
  return name === 'search' ? (
    <svg viewBox="0 0 24 24" {...line}>
      <circle cx="11" cy="11" r="6" />
      <path d="M20 20l-4.5-4.5" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" {...line}>
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="6" r="2.5" />
      <path d="M8 16l8-8" />
    </svg>
  )
}

export function LineSample({ dashed }: { dashed?: boolean }) {
  return (
    <svg viewBox="0 0 22 6" aria-hidden="true">
      <path d="M0 3h22" stroke="currentColor" strokeWidth="1.2" strokeDasharray={dashed ? '3 3' : undefined} />
    </svg>
  )
}
