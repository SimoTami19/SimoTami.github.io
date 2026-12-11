import type { T } from '../i18n'

export const PROFILE = {
  name: 'Simone Tami',
  role: 'Marketing & Global Commerce · H-FARM College',
  place: 'Udine, IT',
  email: 'tami.simone04@gmail.com',
  phone: '+39 345 242 3336',
  phoneHref: 'tel:+393452423336',
  vcard: 'simone-tami.vcf',
  avatar: 'img/avatar.jpg',
  linkedin: 'https://www.linkedin.com/in/simone-tami-56731238a',
  instagram: 'https://www.instagram.com/simo.tami/',
  instagramHandle: 'simo.tami',
}

export const HERO: { intro: T; body: T } = {
  intro: {
    en: 'Marketing & Global Commerce · H-FARM College',
    it: 'Marketing & Global Commerce · H-FARM College',
  },
  body: {
    en: 'How a kid who loved video games ended up between code, cameras and business.',
    it: 'Come un ragazzo appassionato di videogiochi è finito tra codice, telecamere e business.',
  },
}

export interface CvOption {
  href: string
  title: string
  sub: string
  tone: 'blue' | 'red'
}

export const CVS: Record<'en' | 'it', CvOption[]> = {
  en: [
    { href: 'cv/CV-Simone-Tami-Pro-EN.pdf', title: 'Formal CV', sub: 'Plain and classic, for companies', tone: 'blue' },
    { href: 'cv/CV-Simone-Tami-EN.pdf', title: 'Creative CV', sub: 'In the style of this site', tone: 'red' },
  ],
  it: [
    { href: 'cv/CV-Simone-Tami-Pro-IT.pdf', title: 'CV formale', sub: 'Sobrio e classico, per le aziende', tone: 'blue' },
    { href: 'cv/CV-Simone-Tami-IT.pdf', title: 'CV creativo', sub: 'Con lo stile di questo sito', tone: 'red' },
  ],
}
