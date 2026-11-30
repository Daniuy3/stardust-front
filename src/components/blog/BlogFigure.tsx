
import Image from 'next/image'

interface BlogFigureProps {
  src: string
  alt: string
  caption?: string
}

export function BlogFigure({
  src,
  alt,
  caption
}: BlogFigureProps) {
  return (
    <figure className="my-10">
      <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-[#DEEAFB]">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-contain"
        />
      </div>

      {caption && (
        <figcaption className="mt-3 border-l-2 border-blue-600 pl-4 text-sm leading-relaxed text-gray-600">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
