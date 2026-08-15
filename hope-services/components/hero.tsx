'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, ArrowRight } from 'lucide-react'
import { site } from '@/lib/site'

const slides = [
  {
    src: '/hero-kinshasa.png',
    alt: 'Vue du centre-ville de Kinshasa au coucher du soleil',
  },
  {
    src: '/hero-bureau.png',
    alt: 'Conseiller Hope Services accompagnant un client dans ses démarches',
  },
  {
    src: '/immeuble-kiyoya.jpeg',
    alt: 'Immeuble KIYO YA SITA, siège de Hope Services à Kinshasa-Gombe',
  },
  {
    src: '/equipe-ecoute.jpg',
    alt: 'Membre de l’équipe Hope Services au travail',
  },
]

const stats = [
  { value: '3', label: 'pôles d’expertise' },
  { value: '100%', label: 'suivi transparent' },
  { value: 'RDC', label: 'couverture nationale' },
]

export function Hero() {
  const [index, setIndex] = useState(0)

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length)
  }, [])

  useEffect(() => {
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [next])

  return (
    <section className="relative min-h-[88vh] w-full overflow-hidden">
      {/* Background carousel */}
      <div className="absolute inset-0 -z-10">
        <AnimatePresence>
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2 }, scale: { duration: 6, ease: 'linear' } }}
            className="absolute inset-0"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={slides[index].src || '/placeholder.svg'}
              alt={slides[index].alt}
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-transparent to-secondary/30" />
      </div>

      {/* Content */}
      <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
            Cabinet d’expertise administrative & digitale
          </span>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.05] tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Formalisez. Digitalisez. Développez votre entreprise en RDC.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/80">
            Nous transformons la complexité administrative et technique en une
            expérience simple, rapide et 100% transparente.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-[1.04]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Discuter sur WhatsApp
            </a>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15"
            >
              Simuler une démarche
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-serif text-3xl font-bold text-white">
                  {s.value}
                </div>
                <div className="text-sm text-white/70">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Carousel dots */}
        <div className="mt-14 flex gap-2">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Afficher l’image ${i + 1}`}
              className="group h-1.5 overflow-hidden rounded-full bg-white/25 transition-all"
              style={{ width: i === index ? 44 : 20 }}
            >
              {i === index && (
                <motion.span
                  key={index}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 5, ease: 'linear' }}
                  className="block h-full bg-primary"
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
