import { motion } from 'framer-motion'
import { FOCUS_POINTS } from '../data/focusPoints'
import type { Lang } from '../i18n'

// Timeline data (bilingual). Each entry is one camera stop in the 3D scene:
// entry i ↔ FOCUS_POINTS[i] (see data/focusPoints.ts) — keep the counts equal.
interface ResumeEntry {
  scene: string
  period: string
  place?: string
  title: string
  note: string
  text: string
  chips?: string[]
  image?: { src: string; alt: string; caption: string; position?: string }
  link?: { href: string; label: string }
}

const RESUME: Record<Lang, { eyebrow: string; title: string; entries: ResumeEntry[] }> = {
  en: {
    eyebrow: 'The story',
    title: 'Story',
    entries: [
      {
        scene: 'SC 01',
        period: '2018 – 2025',
        place: 'Istituto Bearzi, Udine',
        title: 'High school.',
        note: 'var(--yellow)',
        text: 'I chose computer science because I was a huge video game fan. At Istituto Bearzi in Udine I learned C, Java, SQL and networking, and earned the MikroTik MTCNA certification.',
        chips: ['C', 'Java', 'SQL', 'Networking', 'MikroTik MTCNA'],
        image: { src: 'img/class-2025.jpg', alt: "Simone's graduating class at the end-of-school dinner", caption: 'Class of 2025 · photo Giulia Borghi' },
      },
      {
        scene: 'SC 02',
        period: 'Photo · video · cinema',
        title: 'Real work, still in high school.',
        note: 'var(--pink)',
        text: "While studying computer science I started shooting photos and videos for companies. With my class I made a short film on men's mental health that won three awards in Gorizia and went on to Venice. Before my diploma I was also admitted to NABA Rome for Cinema with a scholarship offer, spent a month on a Rai Cinema set as assistant director, and edited short videos for a coach who works with Serie A players.",
        image: { src: 'img/product-shoot.jpg', alt: 'A product shoot set up with a light dome, a glass on a plinth and the camera on a tripod', caption: 'Still life' },
        link: { href: '#work', label: 'See the projects' },
      },
      {
        scene: 'SC 03',
        period: '2025',
        place: 'H-FARM College',
        title: 'After the diploma.',
        note: 'var(--mint)',
        text: "I realised I didn't want to edit videos for the rest of my life. So I moved to the business side: Marketing & Global Commerce at H-FARM College, graduating in 2028.",
        image: { src: 'img/hfarm.jpg', alt: 'Simone on the H-FARM campus, photographed from above', caption: 'H-FARM campus' },
      },
      {
        scene: 'SC 04',
        period: '2025 – now',
        title: 'Building while studying.',
        note: 'var(--yellow)',
        text: 'I put what I know to work, for money and for experience: a web studio for local businesses, a food-tech startup in the H-FARM Pre-Accelerator, and two second places at H-FARM hackathons.',
        image: { src: 'img/hackathon-desk.jpg', alt: 'Simone working next to a teammate during a hackathon at H-FARM', caption: 'Hackathon' },
        link: { href: '#work', label: 'See the projects' },
      },
      {
        scene: 'SC 05',
        period: 'Next',
        title: 'Next steps.',
        note: 'var(--pink)',
        text: "Exploring new fields, and getting to know the Western and Asian markets up close. I've already started learning Chinese.",
      },
    ],
  },
  it: {
    eyebrow: 'La storia',
    title: 'Storia',
    entries: [
      {
        scene: 'SC 01',
        period: '2018 – 2025',
        place: 'Istituto Bearzi, Udine',
        title: 'Superiori.',
        note: 'var(--yellow)',
        text: "Ho scelto informatica perché ero un grande fan dei videogiochi. All'Istituto Bearzi di Udine ho imparato C, Java, SQL e reti, e ho preso la certificazione MikroTik MTCNA.",
        chips: ['C', 'Java', 'SQL', 'Networking', 'MikroTik MTCNA'],
        image: { src: 'img/class-2025.jpg', alt: 'La classe di Simone alla cena di fine anno', caption: 'Maturità 2025 · foto Giulia Borghi' },
      },
      {
        scene: 'SC 02',
        period: 'Foto · video · cinema',
        title: 'Esperienze durante le superiori.',
        note: 'var(--pink)',
        text: "Mentre studiavo informatica ho iniziato a fare foto e video per aziende. Con la mia classe ho girato un cortometraggio sulla salute mentale maschile: tre premi a un concorso a Gorizia e l'accesso a Venezia. Prima del diploma sono anche stato ammesso a NABA Roma, indirizzo Cinema, con un'offerta di borsa di studio, ho passato un mese sul set di una produzione Rai Cinema come aiuto regia e ho montato video brevi per un preparatore di giocatori di Serie A.",
        image: { src: 'img/product-shoot.jpg', alt: 'Un set per still life con cupola di luce, un bicchiere su un piedistallo e la camera sul treppiede', caption: 'Still life' },
        link: { href: '#work', label: 'Vedi i progetti' },
      },
      {
        scene: 'SC 03',
        period: '2025',
        place: 'H-FARM College',
        title: 'Dopo il diploma.',
        note: 'var(--mint)',
        text: "Ho capito che non volevo montare video per tutta la vita. Così sono passato al lato business: Marketing & Global Commerce all'H-FARM College, laurea prevista nel 2028.",
        image: { src: 'img/hfarm.jpg', alt: "Simone nel campus H-FARM, fotografato dall'alto", caption: 'H-FARM campus' },
      },
      {
        scene: 'SC 04',
        period: '2025 – oggi',
        title: 'Costruire mentre studio.',
        note: 'var(--yellow)',
        text: 'Uso quello che so fare per guadagnare e fare esperienza: un web studio per attività locali, una startup food-tech nel Pre-Accelerator di H-FARM e due secondi posti agli hackathon di H-FARM.',
        image: { src: 'img/hackathon-desk.jpg', alt: 'Simone al lavoro accanto a un compagno durante un hackathon in H-FARM', caption: 'Hackathon' },
        link: { href: '#work', label: 'Vedi i progetti' },
      },
      {
        scene: 'SC 05',
        period: 'Prossimamente',
        title: 'Prossime tappe.',
        note: 'var(--pink)',
        text: 'Esplorare nuovi ambiti e conoscere da vicino il mercato occidentale e quello asiatico. Ho già iniziato a studiare cinese.',
      },
    ],
  },
}

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.article
      className="tl-entry"
      data-point={FOCUS_POINTS[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      <div className="tl-body">
        <motion.div className="tl-period mono" variants={itemV}>
          <span className="tl-sc">{entry.scene}</span>
          <span>{entry.period}</span>
          {entry.place && <span>{entry.place}</span>}
        </motion.div>
        <motion.h3
          className="postit"
          style={{ ['--note' as string]: entry.note, ['--r' as string]: `${index % 2 ? 1.5 : -2}deg` }}
          variants={itemV}
        >
          {entry.title}
        </motion.h3>
        <motion.p className="tl-text" variants={itemV}>
          {entry.text}
        </motion.p>
        {entry.chips && (
          <motion.ul className="chips" variants={itemV}>
            {entry.chips.map((c) => (
              <li key={c} className="glass">
                {c}
              </li>
            ))}
          </motion.ul>
        )}
        {entry.image && (
          <motion.figure className="tl-figure" variants={itemV}>
            <img src={entry.image.src} alt={entry.image.alt} loading="lazy" style={{ objectPosition: entry.image.position }} />
            <figcaption className="mono">{entry.image.caption}</figcaption>
          </motion.figure>
        )}
        {entry.link && (
          <motion.a className="tl-more" href={entry.link.href} variants={itemV}>
            {entry.link.label} ↓
          </motion.a>
        )}
      </div>
    </motion.article>
  )
}

export default function Resume({ lang }: { lang: Lang }) {
  const data = RESUME[lang]
  return (
    <section className="resume" id="story">
      <motion.div
        className="resume-head"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        <p className="eyebrow mono">// {data.eyebrow}</p>
        <h2 className="resume-title">{data.title}</h2>
      </motion.div>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
