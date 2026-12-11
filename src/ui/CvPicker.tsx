import { useEffect, useRef } from 'react'
import type { Lang } from '../i18n'
import { CVS } from '../data/profile'
import { ArrowIcon, CloseIcon } from './Icons'

export default function CvPicker({ lang, open, onClose }: { lang: Lang; open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal?.()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="cv-pick"
      aria-labelledby="cv-pick-t"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      <div className="cv-pick-in">
        <button className="cv-x" type="button" onClick={onClose} aria-label={lang === 'it' ? 'Chiudi' : 'Close'}>
          <CloseIcon />
        </button>
        <p className="mono cv-pick-k">CV · PDF</p>
        <h2 className="cv-pick-t" id="cv-pick-t">
          {lang === 'it' ? 'Quale versione?' : 'Which version?'}
        </h2>
        <div className="cv-opts">
          {CVS[lang].map((cv) => (
            <a
              key={cv.href}
              className={`cv-opt ${cv.tone}`}
              href={cv.href}
              target="_blank"
              rel="noopener"
              onClick={() => setTimeout(onClose, 150)}
            >
              <span>
                <strong>{cv.title}</strong>
                <small>{cv.sub}</small>
              </span>
              <ArrowIcon />
            </a>
          ))}
        </div>
      </div>
    </dialog>
  )
}
