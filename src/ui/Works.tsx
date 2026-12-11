import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type Ref } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { WORKS, type WorkListItem, type WorkSection, type WorksLang } from '../data/works'
import type { Lang } from '../i18n'
import { ArrowIcon, CloseIcon } from './Icons'

const EASE = [0.22, 1, 0.36, 1]

// One row: name on the left, meta/tags on the right; the whole row opens the detail.
function WorkLine({ item, onOpen }: { item: WorkListItem; onOpen: (item: WorkListItem) => void }) {
  return (
    <li className="wk-line">
      <button className="wk-line-btn" onClick={() => onOpen(item)}>
        <span className="wk-line-name">{item.name}</span>
        {item.meta && (
          <span className="wk-line-meta">
            <span className="wk-line-num">{item.meta}</span>
          </span>
        )}
      </button>
    </li>
  )
}

function SectionCard({ section, onOpen }: { section: WorkSection; onOpen: (item: WorkListItem) => void }) {
  return (
    <div className="wk-card">
      <div className="wk-card-head">
        <span className="wk-card-no">{section.no}</span>
        <h3 className="wk-card-title">{section.title}</h3>
        <span className="wk-card-tagline">{section.tagline}</span>
      </div>
      <div className="wk-card-cover">
        <img src={section.cover} alt="" loading="lazy" />
      </div>
      <div className="wk-card-body">
        <ul className="wk-list">
          {section.items.map((it) => (
            <WorkLine key={it.name} item={it} onOpen={onOpen} />
          ))}
        </ul>
        {section.footer && <p className="wk-foot-line">{section.footer}</p>}
      </div>
    </div>
  )
}

function WorkDetail({ item, data, onClose }: { item: WorkListItem; data: WorksLang; onClose: () => void }) {
  const [banner, ...rest] = item.images ?? []
  const isLogo = banner?.src.endsWith('.svg')

  // Move focus into the dialog, keep Tab inside it, and give focus back on close.
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    // preventScroll: focusing a row in the pinned gallery must not scroll it sideways
    return () => opener?.focus({ preventScroll: true })
  }, [])
  const trapTab = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !dialogRef.current) return
    const els = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href]')
    const first = els[0]
    const last = els[els.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
  return (
    <>
      <motion.div
        className="wk-detail-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <motion.div
        className="wk-detail"
        role="dialog"
        aria-modal="true"
        aria-label={item.name}
        ref={dialogRef}
        onKeyDown={trapTab}
        initial={{ opacity: 0, scale: 0.985, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.99, y: 6 }}
        transition={{ duration: 0.42, ease: EASE }}
      >
        <button className="wk-detail-close" ref={closeRef} onClick={onClose} aria-label={data.closeLabel}>
          <CloseIcon />
        </button>

        {banner ? (
          <div className={`wk-detail-banner${isLogo ? ' is-logo' : ''}`}>
            <img src={banner.src} alt={banner.alt} style={{ objectPosition: banner.position }} />
          </div>
        ) : (
          <div className="wk-detail-banner is-ph" aria-hidden="true">
            <span className="wk-detail-ph-text">{item.name}</span>
          </div>
        )}

        <article className="wk-detail-article">
          <header className="wk-detail-head">
            <h3 className="wk-detail-title">{item.name}</h3>
            {item.role && <div className="wk-detail-sub mono">{item.role}</div>}
            {item.tags && item.tags.length > 0 && (
              <div className="wk-detail-tags">
                {item.tags.map((t) => (
                  <span key={t} className="wk-badge">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </header>

          {item.body && <p className="wk-detail-desc">{item.body}</p>}

          {item.stats && (
            <div className="wk-stats">
              {item.stats.map((s) => (
                <div key={s.n} className="glass">
                  <span className="n">{s.n}</span>
                  <span className="l">{s.l}</span>
                </div>
              ))}
            </div>
          )}

          {rest.length > 0 && (
            <div className="wk-detail-gallery">
              {rest.map((im) => (
                <img key={im.src} src={im.src} alt={im.alt} loading="lazy" style={{ objectPosition: im.position }} />
              ))}
            </div>
          )}

          {item.link && (
            <a className="wk-detail-link" href={item.link.href} target="_blank" rel="noopener noreferrer">
              {item.link.label} <ArrowIcon />
            </a>
          )}
        </article>
      </motion.div>
    </>
  )
}

export default function Works({ lang, innerRef }: { lang: Lang; innerRef: Ref<HTMLElement> }) {
  const data = WORKS[lang]
  const sections = data.sections
  const count = sections.length

  const [active, setActive] = useState<WorkListItem | null>(null)

  // Vertical scroll pinned → horizontal track movement (1:1 in px)
  const galleryRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: galleryRef,
    offset: ['start start', 'end end'],
  })

  const [scrollRange, setScrollRange] = useState(0)
  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const measure = () => setScrollRange(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [count, lang])

  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange])
  const hintOpacity = useTransform(scrollYProgress, [0.85, 1], [1, 0])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0])

  // Lock page scroll while the detail is open; ESC closes it.
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [active])

  return (
    <section className="works" id="work" ref={innerRef}>
      <div className="wk-gallery" ref={galleryRef} style={{ height: `calc(100vh + ${scrollRange}px)` }}>
        <div className="wk-gallery-sticky">
          <motion.div className="wk-gallery-title" style={{ opacity: titleOpacity }}>
            <span className="eyebrow mono">// {data.eyebrow}</span>
            <span>{data.title}</span>
          </motion.div>

          <motion.div className="wk-track" ref={trackRef} style={{ x }}>
            {sections.map((s) => (
              <SectionCard key={s.id} section={s} onOpen={setActive} />
            ))}
          </motion.div>

          <div className="wk-progress" aria-hidden="true">
            <motion.div className="wk-progress-fill" style={{ scaleX: scrollYProgress }} />
          </div>
          <motion.span className="wk-hint" style={{ opacity: hintOpacity }} aria-hidden="true">
            {data.hint}
          </motion.span>
        </div>
      </div>

      <AnimatePresence>
        {active && <WorkDetail key={active.name} item={active} data={data} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  )
}
