import { useCallback, useEffect, useState } from 'react'

export type Lang = 'en' | 'it'
export type T = Record<Lang, string>

const KEY = 'st-lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'it') return saved
  } catch {
    /* storage unavailable */
  }
  return (navigator.language || 'en').toLowerCase().startsWith('it') ? 'it' : 'en'
}

export function useLang() {
  const [lang, setLangState] = useState<Lang>(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* storage unavailable */
    }
  }, [])
  return [lang, setLang] as const
}
