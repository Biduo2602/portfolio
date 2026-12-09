import { useCallback, useEffect, useState } from 'react'
import { useLang } from '../i18n.jsx'

// Screenshot collage (first image wide, the rest side by side) with a click-to-zoom lightbox.
export default function Shots({ shots }) {
  const { t } = useLang()
  const [index, setIndex] = useState(null)
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((d) => setIndex((i) => (i + d + shots.length) % shots.length), [shots.length])

  useEffect(() => {
    if (index === null) return
    const onKey = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, close, step])

  const current = index === null ? null : shots[index]

  return (
    <>
      <div className="pv">
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            className={`shot ${i === 0 ? 'pv__wide' : ''}`}
            onClick={() => setIndex(i)}
            aria-label={`${t(s.caption)} — ${t({ en: 'enlarge', vi: 'phóng to' })}`}
          >
            <img src={s.src} alt={t(s.caption)} width={s.w} height={s.h} loading="lazy" />
            <span className="shot__caption">{t(s.caption)}</span>
            <span className="shot__zoom" aria-hidden="true">⤢</span>
          </button>
        ))}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={t(current.caption)} onClick={close}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={current.src} alt={t(current.caption)} />
            <figcaption>
              <span>
                {index + 1}/{shots.length} · {t(current.caption)}
              </span>
              <span className="lightbox__nav">
                <button type="button" onClick={() => step(-1)} aria-label="Previous">
                  ←
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next">
                  →
                </button>
                <button type="button" onClick={close} aria-label="Close">
                  ✕
                </button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
