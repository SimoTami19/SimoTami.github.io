import { Suspense, lazy, useMemo, useRef, useState } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import Resume from './ui/Resume'
import Works from './ui/Works'
import Extras from './ui/Extras'
import Nav from './ui/Nav'
import CvPicker from './ui/CvPicker'
import ErrorBoundary from './ui/ErrorBoundary'
import { ContactIcon, DocIcon, InstagramIcon, LinkedInIcon, MailIcon, PhoneIcon } from './ui/Icons'
import { HERO, PROFILE } from './data/profile'
import { useLang, type Lang } from './i18n'
import { isPhone, set3D, shouldUse3D } from './lite'

const liteBackdrop = (
  <div className="scene-lite" aria-hidden="true">
    <img src="img/portrait.jpg" alt="" />
  </div>
)

// The WebGL stack (three, r3f, postprocessing) is only downloaded when the 3D scene is used.
const Stage3D = lazy(() => import('./scene/Stage3D'))

function Hero({
  lang,
  cueOpacity,
  onOpenCv,
  use3D,
}: {
  lang: Lang
  cueOpacity: MotionValue<number>
  onOpenCv: () => void
  use3D: boolean
}) {
  const it = lang === 'it'
  // Blur/fade the hero out over the first ~60% of a screen of scroll
  const { scrollY } = useScroll()
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const scrollYProgress = useTransform(scrollY, [0, vh * 0.6], [0, 1])
  const blur = useTransform(scrollYProgress, [0, 0.5], ['blur(0px)', 'blur(16px)'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -96])
  const bodyY = useTransform(scrollYProgress, [0, 1], [0, -52])
  const titleSpacing = useTransform(scrollYProgress, [0, 1], ['-0.02em', '0.2em'])

  const quick = [
    { href: PROFILE.phoneHref, label: it ? 'Chiama' : 'Call', Icon: PhoneIcon },
    { href: `mailto:${PROFILE.email}`, label: 'Email', Icon: MailIcon },
    { href: PROFILE.vcard, label: it ? 'Salva contatto' : 'Save contact', Icon: ContactIcon },
    { href: PROFILE.linkedin, label: 'LinkedIn', Icon: LinkedInIcon, ext: true },
    { href: PROFILE.instagram, label: 'Instagram', Icon: InstagramIcon, ext: true },
  ]

  return (
    <section className="hero" id="top">
      <motion.div className="about" style={{ filter: blur, opacity }}>
        <div className="about-intro">
          <a className="id-pill glass" href="#story">
            <img src={PROFILE.avatar} alt="" />
            <span>{HERO.intro[lang]}</span>
          </a>
          <motion.h1 className="about-title" style={{ y: titleY, letterSpacing: titleSpacing }}>
            {PROFILE.name}
          </motion.h1>
          <motion.p className="about-body" style={{ y: bodyY }}>
            {HERO.body[lang]}
          </motion.p>
          <motion.div className="hero-actions" style={{ y: bodyY }}>
            <button className="cv-banner" type="button" onClick={onOpenCv} aria-haspopup="dialog">
              <span className="cv-text">
                <span className="cv-title">{it ? 'Apri il mio CV' : 'Open my CV'}</span>
                <span className="cv-sub mono">{it ? 'Creativo o formale · PDF' : 'Creative or formal · PDF'}</span>
              </span>
              <span className="cv-ico" aria-hidden="true">
                <DocIcon />
              </span>
            </button>
            <div className="quick">
              {quick.map(({ href, label, Icon, ext }) => (
                <a
                  key={label}
                  className="q"
                  href={href}
                  {...(ext ? { target: '_blank', rel: 'noopener' } : {})}
                >
                  <span className="qi glass">
                    <Icon />
                  </span>
                  <span>{label}</span>
                </a>
              ))}
            </div>
            {!use3D && (
              <button className="mode-toggle glass mono" type="button" onClick={() => set3D(true)}>
                {it ? 'Attiva la scena 3D' : 'Turn on the 3D scene'}
              </button>
            )}
          </motion.div>
        </div>
      </motion.div>
      <motion.div className="scroll-cue" style={{ opacity: cueOpacity }} aria-hidden="true">
        <span className="scroll-cue-label">{it ? 'SCORRI' : 'SCROLL'}</span>
        <span className="scroll-cue-track">
          <span className="scroll-cue-dot" />
        </span>
      </motion.div>
    </section>
  )
}

export default function App() {
  const [lang, setLang] = useLang()
  const [cvOpen, setCvOpen] = useState(false)
  const use3D = useMemo(shouldUse3D, [])
  const phone = useMemo(isPhone, [])
  const it = lang === 'it'

  const { scrollY } = useScroll()
  // Works overlay: darkens the stage as the gallery enters the viewport
  const worksRef = useRef(null)
  const { scrollYProgress: worksProgress } = useScroll({ target: worksRef, offset: ['start end', 'start center'] })
  const fogBg = useTransform(worksProgress, [0, 1], ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.55)'])
  const scrimOpacity = useTransform(scrollY, [0, 520], [0, 0.45])
  const cueOpacity = useTransform(scrollY, [0, 160], [1, 0])
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  const railOpacity = useTransform(scrollY, [vh * 0.5, vh * 1.1], [0, 1])
  const heroChromeOpacity = useTransform(scrollY, [0, 280], [1, 0])

  return (
    <div className={use3D ? 'is-3d' : 'is-lite'}>
      {use3D ? (
        <ErrorBoundary fallback={liteBackdrop}>
          <Suspense fallback={<div className="loading-screen" aria-hidden="true" />}>
            <Stage3D phone={phone} />
          </Suspense>
        </ErrorBoundary>
      ) : (
        liteBackdrop
      )}

      <motion.div className="scrim" style={{ opacity: scrimOpacity }} aria-hidden="true" />
      <motion.div className="stage-fog" style={{ background: fogBg }} aria-hidden="true" />
      <motion.div className="glass-rail" style={{ opacity: railOpacity }} aria-hidden="true" />

      <motion.div className="hero-chrome" style={{ opacity: heroChromeOpacity }} aria-hidden="true">
        <div className="hero-frame" />
        <span className="hero-mark tl">+</span>
        <span className="hero-mark tr">+</span>
        <span className="hero-mark bl">+</span>
        <span className="hero-mark br">+</span>
        <div className="hero-meta hm-bl mono">Code · Camera · Business</div>
        <div className="hero-meta hm-right mono">{it ? 'Base a' : 'Based in'} {PROFILE.place}</div>
      </motion.div>

      <Nav lang={lang} setLang={setLang} />

      <main className="content">
        <Hero lang={lang} cueOpacity={cueOpacity} onOpenCv={() => setCvOpen(true)} use3D={use3D} />
        <Resume lang={lang} />
        <Works lang={lang} innerRef={worksRef} />
        <Extras lang={lang} />
        <div className="mode-foot">
          <button className="mode-toggle glass mono" type="button" onClick={() => set3D(!use3D)}>
            {use3D ? (it ? 'Versione leggera (senza 3D)' : 'Light version (no 3D)') : it ? 'Attiva la scena 3D' : 'Turn on the 3D scene'}
          </button>
        </div>
      </main>

      <CvPicker lang={lang} open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  )
}
