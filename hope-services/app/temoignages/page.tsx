import type { Metadata } from 'next'
import { Quote } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { StarRating } from '@/components/star-rating'
import { Reveal } from '@/components/reveal'
import { CtaBand } from '@/components/cta-band'
import { testimonials } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Témoignages',
  description:
    'Retours de clients accompagnés par Hope Services dans leurs démarches administratives et leurs projets digitaux en RDC.',
}

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Témoignages"
        title="Ils nous ont fait confiance"
        description="Découvrez les retours de nos clients accompagnés dans leurs démarches administratives et leurs projets digitaux."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 90}>
                <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 shadow-sm">
                  <Quote className="h-8 w-8 text-primary/30" aria-hidden="true" />
                  <blockquote className="mt-3 flex-1 text-pretty leading-relaxed text-secondary">
                    {t.text}
                  </blockquote>
                  <div className="mt-5">
                    <StarRating rating={t.rating} />
                  </div>
                  <figcaption className="mt-4 flex items-center gap-3 border-t border-border pt-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 font-serif text-lg font-semibold text-primary">
                      {t.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block font-semibold text-secondary">
                        {t.name}
                      </span>
                      <span className="block text-sm text-muted-foreground">
                        {t.company}
                      </span>
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted-foreground">
            Vous avez été accompagné par Hope Services ? Partagez votre
            expérience avec nous, nous serions ravis de publier votre témoignage.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
