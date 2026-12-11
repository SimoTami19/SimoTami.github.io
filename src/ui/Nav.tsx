import type { Lang } from '../i18n'

const LINKS: { href: string; en: string; it: string }[] = [
  { href: '#story', en: 'Story', it: 'Storia' },
  { href: '#work', en: 'Projects', it: 'Progetti' },
  { href: '#lift', en: 'Sport', it: 'Sport' },
  { href: '#kit', en: 'Skills', it: 'Competenze' },
]

export default function Nav({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) {
  return (
    <nav className="nav" aria-label="Main">
      <a className="mark glass" href="#top" aria-label="Simone Tami, back to top">
        st
      </a>
      <div className="nav-links glass">
        {LINKS.map((l) => (
          <a key={l.href} href={l.href}>
            {l[lang]}
          </a>
        ))}
        <a className="btn-white" href="#contact">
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
    </nav>
  )
}
