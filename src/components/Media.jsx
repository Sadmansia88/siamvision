import { useState } from 'react'
import { toMedia } from '../data/media'

/**
 * Lazy, responsive image with a soft fade-in. Reserves its space from the
 * image's own ratio (or `ratio` prop) so nothing jumps while loading.
 * reveal → curtain-wipe on scroll · parallax → drift amount (0.1–0.3)
 */
export function Img({ media, ratio, alt, className = '', imgClass = '', reveal = false, parallax = 0, eager = false, sizes = '(max-width: 768px) 100vw, 50vw', fill = false }) {
  const m = toMedia(media)
  const [loaded, setLoaded] = useState(false)
  if (!m) return null
  const style = fill ? undefined : { aspectRatio: ratio || `${m.w} / ${m.h}` }
  const srcSet = m.sm && m.sm !== m.src ? `${m.sm} 820w, ${m.src} ${Math.max(m.w, m.h) > 1900 ? 2100 : 1800}w` : undefined
  return (
    <figure className={`${fill ? "absolute inset-0" : "relative"} overflow-hidden bg-obsidian ${className}`} style={style} data-reveal={reveal ? 'img' : undefined}>
      <div className={`absolute inset-0 ${parallax ? 'scale-[1.18]' : ''}`} data-parallax={parallax || undefined}>
        <img
          src={m.src} srcSet={srcSet} sizes={sizes} alt={alt ?? m.caption ?? ''}
          loading={eager ? 'eager' : 'lazy'} decoding="async" fetchpriority={eager ? 'high' : undefined}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-[opacity,filter] duration-[1.2s] ${loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-md'} ${imgClass}`}
        />
      </div>
    </figure>
  )
}

/** Split a line into masked words for the word-rise reveal. */
export function SplitWords({ text, className = '' }) {
  return (
    <span className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true" className="w inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-top">
          <span className="inline-block">{w}&nbsp;</span>
        </span>
      ))}
    </span>
  )
}

export function isEmbed(url = '') { return /youtube\.com|youtu\.be|vimeo\.com/.test(url) }
export function embedUrl(url) {
  const yt = url.match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/)
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1&title=0&byline=0`
  return url
}
