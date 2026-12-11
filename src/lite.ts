// Decides whether to render the WebGL scene or the lightweight fallback.
// Override with ?3d=1 / ?3d=0 (remembered in localStorage).
const KEY = 'st-3d'

function hasWebGL(): boolean {
  try {
    const c = document.createElement('canvas')
    // three.js (r163+) only supports WebGL 2
    return !!c.getContext('webgl2')
  } catch {
    return false
  }
}

export function isPhone(): boolean {
  return window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 640
}

export function shouldUse3D(): boolean {
  const q = new URLSearchParams(window.location.search).get('3d')
  try {
    if (q === '1' || q === '0') localStorage.setItem(KEY, q)
  } catch {
    /* storage unavailable */
  }
  let pref: string | null = q
  try {
    pref = pref ?? localStorage.getItem(KEY)
  } catch {
    /* storage unavailable */
  }
  if (!hasWebGL()) return false
  if (pref === '1') return true
  if (pref === '0') return false
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }
  const lowEnd = (nav.deviceMemory ?? 8) <= 2 || nav.connection?.saveData === true
  return !reduce && !lowEnd && !isPhone()
}

export function set3D(on: boolean) {
  try {
    localStorage.setItem(KEY, on ? '1' : '0')
  } catch {
    /* storage unavailable */
  }
  const url = new URL(window.location.href)
  url.searchParams.delete('3d')
  url.hash = ''
  // replace() to a URL that differs only by its #fragment would not reload the page
  window.history.replaceState(null, '', url.toString())
  window.location.reload()
}
