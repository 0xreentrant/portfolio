// Chromium shows only the first frame of an animated GIF favicon, so cycle
// the pre-extracted PNG frames to animate it in the tab strip. Firefox keeps
// animating the GIF itself, but the PNG swap animates there too.
const FRAMES = Array.from(
  { length: 14 },
  (_, i) => `/favicon/frame-${String(i * 2).padStart(2, '0')}.png`,
)

export function animateFavicon() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]')
  if (!link) return
  FRAMES.forEach((src) => {
    const img = new Image()
    img.src = src
  })
  let i = 0
  window.setInterval(() => {
    i = (i + 1) % FRAMES.length
    link.type = 'image/png'
    link.href = FRAMES[i]
  }, 60)
}
