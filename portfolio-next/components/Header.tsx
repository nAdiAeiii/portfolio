'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { site, sections } from '@/content/site'
import { BrandMark, MenuCloseIcon, MenuOpenIcon, MoonIcon, SunIcon } from './icons'

type Theme = 'light' | 'dark'
const store = {
  get: (): string | null => { try { return localStorage.getItem('theme') } catch { return null } },
  set: (v: Theme) => { try { localStorage.setItem('theme', v) } catch {} },
}
const ids = sections.map((s) => s.id)

export default function Header() {
  const [theme, setTheme] = useState<Theme>('light')
  const [mounted, setMounted] = useState(false)
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState(-1)
  const routeRef = useRef<HTMLOListElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)

  /* ---------- Theme: system default, user choice persisted ---------- */
  useEffect(() => {
    const root = document.documentElement
    setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light')
    setMounted(true)
    const sys = window.matchMedia('(prefers-color-scheme: dark)')
    const onSys = (e: MediaQueryListEvent) => {
      if (store.get()) return
      const t: Theme = e.matches ? 'dark' : 'light'
      root.dataset.theme = t
      setTheme(t)
    }
    sys.addEventListener('change', onSys)
    return () => sys.removeEventListener('change', onSys)
  }, [])

  const toggleTheme = () => {
    const next: Theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    store.set(next)
    setTheme(next)
  }

  /* ---------- Mobile menu ---------- */
  const focusBtnOnClose = useRef(false)
  const setMenu = useCallback((next: boolean, focusBtn = false) => {
    focusBtnOnClose.current = !next && focusBtn
    setOpen(next)
  }, [])

  // Move focus once the sheet is actually shown (or back to the button after Escape).
  useLayoutEffect(() => {
    if (open) sheetRef.current?.querySelector('a')?.focus()
    else if (focusBtnOnClose.current) { focusBtnOnClose.current = false; menuBtnRef.current?.focus() }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && open) setMenu(false, true) }
    const wide = window.matchMedia('(min-width: 1000px)')
    const onWide = (e: MediaQueryListEvent) => { if (e.matches) setMenu(false) }
    document.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => { document.removeEventListener('keydown', onKey); wide.removeEventListener('change', onWide) }
  }, [open, setMenu])

  /* ---------- Active section, route progress, scroll progress ---------- */
  useEffect(() => {
    const secs = ids.map((id) => document.getElementById(id))
    let ticking = false
    const update = () => {
      ticking = false
      const y = window.scrollY, vh = window.innerHeight
      const max = document.documentElement.scrollHeight - vh
      const probe = y + vh * 0.4
      let ix = 0
      secs.forEach((s, i) => { if (s && s.offsetTop <= probe) ix = i })
      if (y >= max - 2) ix = ids.length - 1 // bottom of page: last section
      setCurrent(ix)
      // Route line: continuous between the five route nodes (about..contact)
      let f = 0
      if (ix >= 1) {
        const a = secs[ix], b = secs[ix + 1]
        const frac = a && b ? Math.min(1, Math.max(0, (probe - a.offsetTop) / (b.offsetTop - a.offsetTop))) : 0
        f = Math.min(1, (ix - 1 + frac) / 4)
      }
      routeRef.current?.style.setProperty('--f', f.toFixed(4))
      barRef.current?.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : '0')
    }
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll) }
  }, [])

  const linkState = (id: string) => {
    const j = ids.indexOf(id as (typeof ids)[number])
    return {
      'aria-current': j === current ? ('true' as const) : undefined,
      className: current >= 0 && j < current ? 'is-done' : undefined,
    }
  }

  return (
    <header className="nav" id="top">
      <div className="wrap nav__bar">
        <a className="brand" href="#intro" aria-label={`${site.name}, back to introduction`}>
          <BrandMark />
          {site.name}
        </a>
        <nav aria-label="Primary">
          <ol className="route" ref={routeRef}>
            {sections.slice(1).map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} {...linkState(s.id)}>
                  <i aria-hidden="true" />
                  {s.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="tools">
          <button
            className="icon-btn"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            <SunIcon />
            <MoonIcon />
          </button>
          <button
            ref={menuBtnRef}
            className="icon-btn menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="sheet"
            aria-label={open ? 'Close sections menu' : 'Open sections menu'}
            onClick={() => setMenu(!open)}
          >
            <MenuOpenIcon />
            <MenuCloseIcon />
          </button>
        </div>
      </div>
      {/* Without JavaScript the sheet stays visible on mobile; with it, it is a toggled menu. */}
      <nav
        ref={sheetRef}
        className="sheet"
        id="sheet"
        aria-label="Sections"
        hidden={mounted ? !open : undefined}
        data-pending={mounted ? undefined : ''}
        onClick={(e) => { if ((e.target as Element).closest('a')) setMenu(false) }}
      >
        <ol>
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} {...linkState(s.id)}>
                {s.label}
                <span>/{s.id}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div className="progress" ref={barRef} aria-hidden="true" />
    </header>
  )
}
