interface Props {
  src: string
  /** Fill the whole card with the image (poster style) or frame it with padding. */
  fit?: 'cover' | 'framed'
  position?: string
}

/** Shared look for image-led cards: a poster, or a framed print on the card colour. */
export function ArtCard({ src, fit = 'cover', position = 'center' }: Props) {
  if (fit === 'framed') {
    return (
      <div className="flex h-full flex-col p-4 pt-10 sm:p-5 sm:pt-11">
        <div className="min-h-0 flex-1 overflow-hidden rounded-xl">
          <img src={src} alt="" className="h-full w-full object-contain" style={{ objectPosition: position }} loading="lazy" />
        </div>
      </div>
    )
  }
  return (
    <div className="relative h-full">
      <img src={src} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: position }} loading="lazy" />
    </div>
  )
}
