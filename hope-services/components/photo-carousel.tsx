'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

const slides = [
  { src: '/equipe-ecoute.jpg', caption: 'Une équipe à votre écoute' },
  { src: '/accompagnement.jpg', caption: 'Un accompagnement de A à Z' },
  { src: '/solutions-digitales.jpg', caption: 'Des solutions digitales sur mesure' },
  { src: '/immeuble-kiyoya.jpeg', caption: 'Basés à Kinshasa-Gombe, à votre service' },
]

export function PhotoCarousel() {
  const [index, setIndex] = useState(0)

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length)
  }, [])

  useEffect(() => {
    const timer = setInterval(next, 4500)
    return () => clearInterval(timer)
  }, [next])

  return (
    <section className="mx-auto max-w-6xl px-4 py-4 sm:px-6">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl shadow-lg sm:aspect-[21/9]">
        {slides.map((slide, i) => (
          <div
            key={slide.src}
            className={cn(
              'absolute inset-0 transition-opacity duration-1000 ease-in-out',
              i === index ? 'opacity-100' : 'opacity-0',
            )}
            aria-hidden={i !== index}
          >
            <Image
              src={slide.src || '/placeholder.svg'}
              alt={slide.caption}
              fill
              sizes="(max-width: 1152px) 100vw, 1152px"
              className="object-cover"
              priority={i === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 via-secondary/20 to-transparent" />
            <p className="absolute bottom-5 left-5 right-5 font-serif text-lg font-semibold text-white text-balance sm:bottom-8 sm:left-8 sm:text-2xl">
              {slide.caption}
            </p>
          </div>
        ))}

        <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Aller à la diapositive ${i + 1}`}
              className={cn(
                'h-2 rounded-full transition-all',
                i === index ? 'w-6 bg-primary' : 'w-2 bg-white/60 hover:bg-white',
              )}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
