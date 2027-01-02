// Which way up Hugpix may be. The installed app may turn (the manifest says
// "any", vite.config.js) but holds itself upright, except while a video is
// showing in the photo viewer: then turning the phone sideways opens the
// video full screen, and turning it back closes it (components/PhotoPager.jsx;
// Kerry, 2027-01-01: "turning the phone sideways opens the video in full").
// In a browser tab the phone turns as it always has, and locking is refused
// quietly.

const orientation = () => (typeof screen !== 'undefined' ? screen.orientation : null)

export function keepUpright() {
  orientation()?.lock?.('portrait').catch(() => {})
}

export function letTurn() {
  try {
    orientation()?.unlock?.()
  } catch {
    // Not supported: nothing was locked.
  }
}

export const isSideways = () =>
  orientation()?.type?.startsWith('landscape') ?? matchMedia('(orientation: landscape)').matches

// Calls `fn` whenever the phone turns.
export function onTurn(fn) {
  const o = orientation()
  if (o?.addEventListener) {
    o.addEventListener('change', fn)
    return () => o.removeEventListener('change', fn)
  }
  window.addEventListener('orientationchange', fn)
  return () => window.removeEventListener('orientationchange', fn)
}
