import type { Metadata } from 'next'
import { MessageCircle, Check } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { Reveal } from '@/components/reveal'
import { CtaBand } from '@/components/cta-band'
import { services } from '@/lib/content'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Nos services',
  description:
    'Création d’entreprise, agréments et autorisations en RDC, sites internet et applications de gestion : découvrez les services de Hope Services.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title="Nos domaines d’intervention"
        description="Trois domaines d’expertise, un seul objectif : vous permettre de vous concentrer sur votre activité pendant que nous gérons vos démarches et vos outils digitaux."
      />

      <div className="bg-background">
        {services.map((s, i) => {
          const reversed = i % 2 === 1
          return (
            <section
              key={s.id}
              id={s.id}
              className={cn(
                'scroll-mt-24 py-16 sm:py-24',
                i % 2 === 1 && 'bg-muted/40',
              )}
            >
              <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
                <Reveal className={cn(reversed && 'lg:order-2')}>
                  <div className="overflow-hidden rounded-2xl shadow-xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.image || '/placeholder.svg'}
                      alt={s.title}
                      className="aspect-[4/3] h-full w-full object-cover"
                    />
                  </div>
                </Reveal>

                <div className={cn(reversed && 'lg:order-1')}>
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                    <s.icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-3xl font-bold text-balance text-secondary">
                    {s.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">
                    {s.intro}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                          <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                        </span>
                        <span className="text-sm leading-relaxed text-secondary">
                          {p}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {s.cta}
                  </a>
                </div>
              </div>
            </section>
          )
        })}
      </div>

      <CtaBand />
    </>
  )
}
