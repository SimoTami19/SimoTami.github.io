// Projects (bilingual). Sections = cards of the horizontal gallery;
// each item opens a full-screen detail. Pure data: Works.tsx only renders it.
import type { Lang } from '../i18n'

export interface WorkStat {
  n: string
  l: string
}

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  role?: string
  body?: string
  images?: { src: string; alt: string; position?: string }[]
  stats?: WorkStat[]
  link?: { href: string; label: string }
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  cover: string
  items: WorkListItem[]
  footer?: string
}

export interface WorksLang {
  eyebrow: string
  title: string
  closeLabel: string
  hint: string
  sections: WorkSection[]
}

const IMG = {
  webStudio: { src: 'img/set-monitors.jpg', alt: '' },
  fwdri: { src: 'img/fwdri.svg', alt: 'fwdri logo' },
  dolly: { src: 'img/dolly.jpg', alt: 'A film camera on a dolly track in the garden of a villa', position: '40% 62%' },
  edit: { src: 'img/edit.jpg', alt: 'A vertical video being edited in Premiere Pro', position: '50% 40%' },
  setLights: { src: 'img/set-lights.jpg', alt: 'Lights rigged in a historic villa during the shoot' },
  setFloor: { src: 'img/set-floor.jpg', alt: 'Crew and equipment carts on set' },
  kinemax: { src: 'img/kinemax.jpg', alt: "Simone's class with an award on the red carpet outside the Kinemax cinema", position: '50% 70%' },
  markmile: { src: 'img/markmile.jpg', alt: 'The MarkMile team at the CASSINI Hackathon, H-FARM', position: '50% 30%' },
  killswitch: { src: 'img/killswitch.jpg', alt: 'Render of the DuraKill kill switch under a flip cover', position: '40% 55%' },
  hackTable: { src: 'img/hackathon-table.jpg', alt: 'Teammates working at the Jakidale hackathon table', position: '30% 40%' },
}

const MARKMILE_URL =
  'https://taikai.network/en/cassinihackathons/hackathons/eu-space-consumer-experience/projects/cmgv8qf2l019f12kkbnlwp7n4/idea'

export const WORKS: Record<Lang, WorksLang> = {
  en: {
    eyebrow: 'Work',
    title: 'Projects',
    closeLabel: 'Back',
    hint: 'Keep scrolling',
    sections: [
      {
        id: 'business',
        no: '01',
        title: 'Business',
        tagline: 'Web studio · fwdri · video & photo',
        cover: 'img/hackathon-desk.jpg',
        items: [
          {
            name: 'Web studio',
            meta: 'Co-founder · 2026 – now',
            tags: ['Sales', 'Node.js', 'Hostinger', 'n8n'],
            role: 'Co-founder · 2026 – now',
            body: 'With a fellow student I build and run websites for local businesses. I handle sales, development and the client relationship. Hotel Duse runs on Node.js and Express, deployed on Hostinger, and an n8n workflow finds new leads and drafts the outreach emails. Clients so far: Hotel Duse, Amor Beauty, and one more launching soon.',
            images: [IMG.webStudio],
            link: { href: 'https://hotelduse.com', label: 'hotelduse.com' },
          },
          {
            name: 'fwdri',
            meta: 'Co-founder · H-FARM Pre-Accelerator',
            tags: ['Customer discovery', 'TAM / SAM / SOM', 'Lean Canvas'],
            role: 'Co-founder · Oct 2025 – May 2026 · H-FARM Pre-Accelerator',
            body: 'A food-tech app with an AI scanner that spots hidden allergens, for people with severe food restrictions. I ran customer discovery across dozens of online communities and worked on positioning, competitive analysis and market sizing.',
            images: [IMG.fwdri],
            stats: [
              { n: '170', l: 'email sign-ups from the launch survey' },
              { n: '~55', l: 'profiled testers in a closed beta' },
            ],
          },
          {
            name: 'Video & photo',
            meta: 'For companies · since high school',
            tags: ['Video', 'Photo', 'Photoshop', 'Canva'],
            role: 'For companies · since high school',
            body: "Photos and videos for companies, from product shoots to events, which I started doing while still in high school. Graphics and photos for my family's business too.",
            images: [IMG.dolly],
          },
        ],
      },
      {
        id: 'video',
        no: '02',
        title: 'Video & cinema',
        tagline: 'Editing · on set · short film',
        cover: 'img/set-monitors.jpg',
        items: [
          {
            name: 'Sebastian Bardus',
            meta: 'Video editor · Jul 2024 – Apr 2025',
            tags: ['Premiere Pro', 'DaVinci', 'After Effects'],
            role: 'Video editor · Jul 2024 – Apr 2025',
            body: 'I came up with, shot and edited short-form videos for a performance coach who works with Serie A players. Full-time in the studio for the summer of 2024, then project by project.',
            images: [IMG.edit],
            stats: [
              { n: '~700K', l: 'views on TikTok, 3 videos' },
              { n: '~750K', l: 'views on Instagram, same 3' },
            ],
          },
          {
            name: 'Rai Cinema',
            meta: 'Assistant director · Jun 2024',
            tags: ['On set', 'Directing'],
            role: 'Assistant director · Jun 2024',
            body: 'A month on set supporting the director on a Rai Cinema production.',
            images: [IMG.setLights, IMG.setFloor],
          },
          {
            name: 'Cinema',
            meta: '2022 – 2024',
            tags: ['Short film', 'Storyboard'],
            role: '2022 – 2024',
            body: "A short film on men's mental health, made with my class in 2022–23: three awards at a competition in Gorizia and a place at Venice. In 2024 I got into NABA Rome for Cinema with a scholarship offer, after a storyboard I put together in a few days.",
            images: [IMG.kinemax],
          },
        ],
      },
      {
        id: 'hackathon',
        no: '03',
        title: 'Hackathon',
        tagline: 'Two second places at H-FARM',
        cover: 'img/markmile.jpg',
        items: [
          {
            name: 'MarkMile',
            meta: '2nd place · CASSINI Hackathon',
            tags: ['2nd place', 'EU Space', 'Business model'],
            role: 'CASSINI Hackathon · H-FARM · Oct 2025',
            body: 'A gamified outdoor fitness app built on European satellite data, pitched as a challenger to Strava.',
            images: [IMG.markmile],
            link: { href: MARKMILE_URL, label: 'Project page' },
          },
          {
            name: 'DuraKill',
            meta: '2nd place · Jakidale Hackathon',
            tags: ['2nd place', '3D render', 'Safety'],
            role: 'Jakidale Hackathon · H-FARM · Apr 2026',
            body: 'A safety kill switch for robots on the factory floor: concept, product design and 3D render.',
            images: [IMG.killswitch, IMG.hackTable],
          },
        ],
      },
    ],
  },
  it: {
    eyebrow: 'Lavori',
    title: 'Progetti',
    closeLabel: 'Indietro',
    hint: 'Continua a scorrere',
    sections: [
      {
        id: 'business',
        no: '01',
        title: 'Business',
        tagline: 'Web studio · fwdri · video e foto',
        cover: 'img/hackathon-desk.jpg',
        items: [
          {
            name: 'Web studio',
            meta: 'Co-founder · 2026 – oggi',
            tags: ['Sales', 'Node.js', 'Hostinger', 'n8n'],
            role: 'Co-founder · 2026 – oggi',
            body: "Con un altro studente realizzo e gestisco siti per attività locali. Seguo vendita, sviluppo e rapporto con i clienti. Hotel Duse gira su Node.js ed Express, online su Hostinger, e un flusso n8n trova nuovi clienti e prepara le bozze delle email. Clienti finora: Hotel Duse, Amor Beauty e uno in arrivo.",
            images: [IMG.webStudio],
            link: { href: 'https://hotelduse.com', label: 'hotelduse.com' },
          },
          {
            name: 'fwdri',
            meta: 'Co-founder · H-FARM Pre-Accelerator',
            tags: ['Customer discovery', 'TAM / SAM / SOM', 'Lean Canvas'],
            role: 'Co-founder · ott 2025 – mag 2026 · H-FARM Pre-Accelerator',
            body: "Un'app food-tech con uno scanner AI che trova gli allergeni nascosti, per chi ha restrizioni alimentari severe. Ho fatto customer discovery su decine di community online e ho lavorato su posizionamento, analisi competitiva e market sizing.",
            images: [IMG.fwdri],
            stats: [
              { n: '170', l: 'iscrizioni email dalla survey di lancio' },
              { n: '~55', l: 'tester profilati in una beta chiusa' },
            ],
          },
          {
            name: 'Video e foto',
            meta: 'Per aziende · dalle superiori',
            tags: ['Video', 'Foto', 'Photoshop', 'Canva'],
            role: 'Per aziende · dalle superiori',
            body: "Foto e video per aziende, dagli still life di prodotto agli eventi, che ho iniziato a fare già alle superiori. Anche grafiche e foto per l'azienda di famiglia.",
            images: [IMG.dolly],
          },
        ],
      },
      {
        id: 'video',
        no: '02',
        title: 'Video e cinema',
        tagline: 'Montaggio · set · cortometraggio',
        cover: 'img/set-monitors.jpg',
        items: [
          {
            name: 'Sebastian Bardus',
            meta: 'Video editor · lug 2024 – apr 2025',
            tags: ['Premiere Pro', 'DaVinci', 'After Effects'],
            role: 'Video editor · lug 2024 – apr 2025',
            body: 'Ho ideato, girato e montato video brevi per un preparatore di giocatori di Serie A. Full time in studio nell\'estate 2024, poi su progetti.',
            images: [IMG.edit],
            stats: [
              { n: '~700K', l: 'views su TikTok, 3 video' },
              { n: '~750K', l: 'views su Instagram, stessi 3' },
            ],
          },
          {
            name: 'Rai Cinema',
            meta: 'Aiuto regia · giu 2024',
            tags: ['Sul set', 'Regia'],
            role: 'Aiuto regia · giu 2024',
            body: 'Un mese sul set a supporto della regia, in una produzione Rai Cinema.',
            images: [IMG.setLights, IMG.setFloor],
          },
          {
            name: 'Cinema',
            meta: '2022 – 2024',
            tags: ['Cortometraggio', 'Storyboard'],
            role: '2022 – 2024',
            body: "Un cortometraggio sulla salute mentale maschile, girato con la classe nel 2022–23: tre premi a un concorso a Gorizia e l'accesso a Venezia. Nel 2024 sono stato ammesso a NABA Roma, indirizzo Cinema, con un'offerta di borsa di studio, grazie a uno storyboard preparato in pochi giorni.",
            images: [IMG.kinemax],
          },
        ],
      },
      {
        id: 'hackathon',
        no: '03',
        title: 'Hackathon',
        tagline: 'Due secondi posti in H-FARM',
        cover: 'img/markmile.jpg',
        items: [
          {
            name: 'MarkMile',
            meta: '2° posto · CASSINI Hackathon',
            tags: ['2° posto', 'EU Space', 'Business model'],
            role: 'CASSINI Hackathon · H-FARM · ott 2025',
            body: "Un'app di fitness all'aperto gamificata, costruita sui dati satellitari europei, pensata come sfidante di Strava.",
            images: [IMG.markmile],
            link: { href: MARKMILE_URL, label: 'Pagina del progetto' },
          },
          {
            name: 'DuraKill',
            meta: '2° posto · Jakidale Hackathon',
            tags: ['2° posto', '3D render', 'Safety'],
            role: 'Jakidale Hackathon · H-FARM · apr 2026',
            body: 'Un kill switch di sicurezza per i robot in fabbrica: concept, design del prodotto e render 3D.',
            images: [IMG.killswitch, IMG.hackTable],
          },
        ],
      },
    ],
  },
}
