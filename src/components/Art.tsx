import Image from 'next/image'

type Pic = { url: string; alt: string; width: number; height: number } | null

/** A photo from the CMS, or a warm placeholder until the artist uploads one. */
export function Art({
  pic,
  label,
  className = '',
  style,
  priority,
  sizes = '(max-width: 700px) 50vw, 33vw',
}: {
  pic: Pic
  label: string
  className?: string
  style?: React.CSSProperties
  priority?: boolean
  sizes?: string
}) {
  return (
    <div className={`art ${className}`} style={style}>
      {pic ? (
        <Image src={pic.url} alt={pic.alt || label} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
      ) : (
        <span className="art-ph" aria-label={label} role="img">
          {label}
        </span>
      )}
    </div>
  )
}
