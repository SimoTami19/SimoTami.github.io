import { useState } from 'react'
import { motion } from 'framer-motion'
import type { Lang, T } from '../i18n'
import { PROFILE } from '../data/profile'
import { ArrowIcon, InstagramIcon, LinkedInIcon } from './Icons'

const EASE = [0.22, 1, 0.36, 1]
const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-8% 0px' },
  transition: { duration: 0.7, ease: EASE },
}

const SPORTS: { name: T; when: T; text?: T; tone: string; r: number }[] = [
  {
    name: { en: 'Powerlifting', it: 'Powerlifting' },
    when: { en: '2023 – now', it: '2023 – oggi' },
    text: { en: 'Six meets so far, with Fitness University Udine.', it: 'Sei gare finora, con Fitness University Udine.' },
    tone: 's-red',
    r: -2,
  },
  {
    name: { en: 'Water polo', it: 'Pallanuoto' },
    when: { en: 'age 9 – 16', it: '9 – 16 anni' },
    text: {
      en: 'Goalkeeper. Best goalkeeper in the Triveneto four years in a row.',
      it: 'Portiere. Miglior portiere del Triveneto per quattro anni di fila.',
    },
    tone: 's-blue',
    r: 1.5,
  },
  { name: { en: 'Karate', it: 'Karate' }, when: { en: 'age 6 – 9', it: '6 – 9 anni' }, tone: 's-white', r: -1 },
]

const FOLLOW: { t: T; tone: string; r: number }[] = [
  { t: { en: 'Fashion', it: 'Moda' }, tone: 's-red', r: -4 },
  { t: { en: 'Cinema', it: 'Cinema' }, tone: 's-white', r: 3 },
  { t: { en: 'Video games', it: 'Videogiochi' }, tone: 's-blue', r: -2 },
  { t: { en: 'Tech', it: 'Tech' }, tone: 's-pink', r: 5 },
  { t: { en: 'AI', it: 'AI' }, tone: 's-red', r: 2 },
  { t: { en: 'Geopolitics', it: 'Geopolitica' }, tone: 's-white', r: -5 },
  { t: { en: 'Psychology', it: 'Psicologia' }, tone: 's-pink', r: -3 },
  { t: { en: 'Art', it: 'Arte' }, tone: 's-blue', r: 4 },
  { t: { en: 'Music', it: 'Musica' }, tone: 's-white', r: -1 },
]

const KIT: { label: T; chips: (string | T)[] }[] = [
  {
    label: { en: 'Video & design', it: 'Video e grafica' },
    chips: ['Premiere Pro', 'DaVinci Resolve', 'After Effects', 'Photoshop', 'Canva'],
  },
  { label: { en: 'Web & automation', it: 'Web e automazioni' }, chips: ['HTML / CSS / JS', 'Node.js · Express', 'n8n', 'Hostinger'] },
  { label: { en: 'Code & data', it: 'Codice e dati' }, chips: ['C', 'Java', 'SQL', 'Excel'] },
  {
    label: { en: 'Business', it: 'Business' },
    chips: ['Customer discovery', 'Market sizing', 'Lean Canvas', { en: 'Sales to local businesses', it: 'Vendita ad attività locali' }],
  },
  {
    label: { en: 'AI as a working tool', it: "L'AI come strumento di lavoro" },
    chips: ['Claude', 'ChatGPT', 'Gemini', 'Obsidian', 'n8n'],
  },
]

const LANGS: { l: T; v: T }[] = [
  { l: { en: 'Italian', it: 'Italiano' }, v: { en: 'Native', it: 'Madrelingua' } },
  { l: { en: 'English', it: 'Inglese' }, v: { en: 'C1', it: 'C1' } },
  { l: { en: 'Chinese', it: 'Cinese' }, v: { en: 'Just started', it: 'Agli inizi' } },
]

function CopyRow({ lang, label, value, href }: { lang: Lang; label: string; value: string; href?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard?.writeText(value).then(() => setCopied(true), () => {})
  }
  return (
    <div className="row-copy glass">
      <div>
        <span className="lbl mono">{label}</span>
        {href ? (
          <a className="val" href={href}>
            {value}
          </a>
        ) : (
          <span className="val">{value}</span>
        )}
      </div>
      <button className="copy" type="button" onClick={copy}>
        {copied ? (lang === 'it' ? 'Copiato' : 'Copied') : lang === 'it' ? 'Copia' : 'Copy'}
      </button>
    </div>
  )
}

export default function Extras({ lang }: { lang: Lang }) {
  const it = lang === 'it'
  return (
    <div className="extras">
      <section className="sec" id="lift">
        <div className="wrap">
          <motion.div className="sec-head" {...reveal}>
            <div>
              <p className="eyebrow mono">// Sport</p>
              <h2 className="h2">{it ? 'Mentalità da atleta.' : "An athlete's mindset."}</h2>
            </div>
            <p>
              {it
                ? 'Faccio sport da quando avevo sei anni. Le abitudini si portano in tutto il resto.'
                : 'Sport since I was six. The habits carry over to everything else.'}
            </p>
          </motion.div>
          <div className="lift">
            <motion.figure className="frame" {...reveal}>
              <img src="img/squat.jpg" alt="Simone squatting at a FIPL powerlifting meet" loading="lazy" />
              <figcaption className="glass mono">FIPL · Junior</figcaption>
            </motion.figure>
            <div className="sports">
              {SPORTS.map((s) => (
                <motion.div key={s.name.en} className="sport glass" {...reveal}>
                  <h3 className={`stk ${s.tone}`} style={{ ['--r' as string]: `${s.r}deg` }}>
                    {s.name[lang]}
                  </h3>
                  <span className="when mono">{s.when[lang]}</span>
                  {s.text && <p>{s.text[lang]}</p>}
                </motion.div>
              ))}
              <motion.figure className="frame" {...reveal}>
                <img src="img/deadlift.jpg" alt="Simone lying on the gym floor next to a loaded trap bar" loading="lazy" />
                <figcaption className="glass mono">{it ? "Dopo l'ultima serie" : 'After the last set'}</figcaption>
              </motion.figure>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="kit">
        <div className="wrap">
          <motion.div {...reveal}>
            <p className="eyebrow mono">// {it ? 'Fuori orario' : 'Off the clock'}</p>
            <h2 className="h2">{it ? 'Cosa seguo e studio.' : 'What I follow and study.'}</h2>
          </motion.div>
          <motion.ul className="stickers" {...reveal}>
            {FOLLOW.map((f) => (
              <li key={f.t.en} className={f.tone} style={{ ['--r' as string]: `${f.r}deg` }}>
                {f.t[lang]}
              </li>
            ))}
          </motion.ul>
          <div className="kit">
            <motion.div className="panel glass" {...reveal}>
              <h3 className="stk s-pink" style={{ ['--r' as string]: '-2deg' }}>
                {it ? 'Strumenti' : 'Toolkit'}
              </h3>
              <div className="kit-rows">
                {KIT.map((row) => (
                  <div key={row.label.en} className="kit-row">
                    <span className="mono">{row.label[lang]}</span>
                    <ul className="chips">
                      {row.chips.map((c) => {
                        const t = typeof c === 'string' ? c : c[lang]
                        return (
                          <li key={t} className="glass">
                            {t}
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div className="panel glass" {...reveal}>
              <h3 className="stk s-white" style={{ ['--r' as string]: '2deg' }}>
                {it ? 'Lingue' : 'Languages'}
              </h3>
              <dl className="langs">
                {LANGS.map((x) => (
                  <div key={x.l.en}>
                    <dt>{x.l[lang]}</dt>
                    <dd className="mono">{x.v[lang]}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="sec contact" id="contact">
        <div className="wrap">
          <motion.div {...reveal}>
            <p className="eyebrow mono">// {it ? 'Contatti' : 'Contact'}</p>
            <h2 className="h2">{it ? 'Parliamone.' : "Let's talk."}</h2>
          </motion.div>
          <motion.div className="contact-list" {...reveal}>
            <CopyRow lang={lang} label="Email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} />
            <CopyRow lang={lang} label={it ? 'Telefono' : 'Phone'} value={PROFILE.phone} href={PROFILE.phoneHref} />
          </motion.div>
          <motion.div className="soc-grid" {...reveal}>
            <a className="soc glass" href={PROFILE.linkedin} target="_blank" rel="noopener">
              <LinkedInIcon className="soc-ic" />
              <span>
                <strong>LinkedIn</strong>
                <small>H-FARM College · Marketing &amp; Global Commerce</small>
              </span>
              <ArrowIcon className="soc-arrow" />
            </a>
            <a className="soc glass" href={PROFILE.instagram} target="_blank" rel="noopener">
              <InstagramIcon className="soc-ic" />
              <span>
                <strong>Instagram</strong>
                <small>@{PROFILE.instagramHandle}</small>
              </span>
              <ArrowIcon className="soc-arrow" />
            </a>
            <a className="soc glass" href={PROFILE.vcard}>
              <img className="soc-av" src={PROFILE.avatar} alt="" />
              <span>
                <strong>{it ? 'Salva contatto' : 'Save contact'}</strong>
                <small>vCard · simone-tami.vcf</small>
              </span>
              <ArrowIcon className="soc-arrow" />
            </a>
          </motion.div>
        </div>
      </section>

      <footer className="footer">
        <div className="wrap mono">
          <span>Simone Tami · 2026</span>
          <span className="credit">
            3D template:{' '}
            <a href="https://github.com/dayinji/sen-3d-resume" target="_blank" rel="noopener">
              sen-3d-resume
            </a>{' '}
            (MIT)
          </span>
          <a href="#top">{it ? 'Torna su ↑' : 'Back to top ↑'}</a>
        </div>
      </footer>
    </div>
  )
}
