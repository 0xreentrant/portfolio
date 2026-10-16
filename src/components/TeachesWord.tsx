import { useEffect, useRef } from 'react'
import { runRandomCycle } from '@/lib/teachesMotions'

function Letters({ text }: { text: string }) {
  return [...text].map((ch, i) => (
    <span key={`${ch}-${i}`} className="letter">
      {ch}
    </span>
  ))
}

export function TeachesWord({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const controller = new AbortController()
    runRandomCycle(el, { delayMs: 450, signal: controller.signal }).catch((err) => {
      if (err?.name !== 'AbortError') throw err
    })
    return () => controller.abort()
  }, [text])

  return (
    <span className="anim-slot">
      <span className="anim-sizer" aria-hidden="true">
        <Letters text={text} />
      </span>
      <span ref={ref} className="anim-word" data-word={text}>
        <Letters text={text} />
      </span>
    </span>
  )
}
