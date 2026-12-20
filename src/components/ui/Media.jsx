import { useState } from 'react'
import Placeholder from './Placeholder'
import Icon from './Icons'

/** Responsive image with explicit dimensions (no layout shift), lazy by default. */
export function Img({ src, srcSet, sizes = '(min-width: 768px) 40vw, 90vw', alt, width, height, eager = false, className = '', ...rest }) {
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className={`h-auto w-full ${className}`}
      {...rest}
    />
  )
}

/** Only one video plays at a time, so their sound never overlaps. */
const pauseOthers = (e) => {
  document.querySelectorAll('video').forEach((v) => { if (v !== e.currentTarget) v.pause() })
}

/** Click-to-play video: a lazy cover image until the visitor presses play. */
export function VideoTile({ src, poster, alt, width, height, className = '' }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className={`relative overflow-hidden bg-ink ${className}`} style={{ aspectRatio: `${width}/${height}` }}>
      {playing ? (
        <video ref={(el) => el?.focus()} src={src} poster={poster} width={width} height={height} autoPlay playsInline controls onPlay={pauseOthers} aria-label={alt} className="h-full w-full object-cover" />
      ) : (
        <img src={poster} alt="" width={width} height={height} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      )}
      {!playing && (
        <button type="button" onClick={() => setPlaying(true)} className="absolute inset-0 flex items-end justify-start p-4 text-left text-white">
          <span className="flex items-center gap-2 rounded-full bg-ink py-2 pl-3 pr-4 text-[0.9375rem] font-medium">
            <Icon name="play" size={16} className="text-green" />
            Play reel
          </span>
          <span className="sr-only">: {alt}</span>
        </button>
      )}
    </figure>
  )
}

/** Renders any media item from the content schema. */
export function MediaItem({ item, sizes, className = '' }) {
  if (item.type === 'video') return <VideoTile {...item} className={className} />
  if (item.type === 'placeholder') return <Placeholder label={item.label} ratio={item.ratio} className={className} />
  return (
    <figure className={`overflow-hidden ${className}`}>
      <Img {...item} sizes={sizes} />
    </figure>
  )
}
