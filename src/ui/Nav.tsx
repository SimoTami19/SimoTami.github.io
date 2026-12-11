import { useEffect, useRef, useState } from 'react'
import type { Lang } from '../i18n'

const LINKS: { href: string; en: string; it: string }[] = [
  { href: '#story', en: 'Story', it: 'Storia' },
  { href: '#work', en: 'Projects', it: 'Progetti' },
  { href: '#lift', en: 'Sport', it: 'Sport' },
  { href: '#kit', en: 'Skills', it: 'Competenze' },
]

export default function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  const [open, setOpen] = useState(false)
  const linksRef = useRef<HTMLDivElement>(null)
  const menuBtnRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    // The links come before the toggle in the DOM, so move focus into the opened menu.
    linksRef.current?.querySelector('a')?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuBtnRef.current?.focus({ preventScroll: true })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  return (
    <nav className={`nav${open ? ' is-open' : ''}`} aria-label="Main">
      <a className="mark glass" href="#top" aria-label="Simone Tami, back to top" onClick={close}>
        st
      </a>
      <div className="nav-links glass" id="nav-links" ref={linksRef}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>
            {l[lang]}
          </a>
        ))}
        <a className="btn-white" href="#contact" onClick={close}>
          {lang === 'it' ? 'Parliamone' : "Let's talk"}
        </a>
      </div>
      <div className="lang glass" role="group" aria-label="Language">
        {(['en', 'it'] as const).map((l) => (
          <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        className="menu-btn glass"
        ref={menuBtnRef}
        type="button"
        aria-expanded={open}
        aria-controls="nav-links"
        aria-label={lang === 'it' ? 'Menu' : 'Menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
    </nav>
  )
}
