import Link from 'next/link'
import { ArrowRight, ShieldCheck, Handshake, Zap, Layers } from 'lucide-react'
import { Hero } from '@/components/hero'
import { ServicesExplorer } from '@/components/services-explorer'
import { SectionHeading } from '@/components/section-heading'
import { StarRating } from '@/components/star-rating'
import { Reveal } from '@/components/reveal'
import { CtaBand } from '@/components/cta-band'
import { testimonials } from '@/lib/content'

const reasons = [
  {
    icon: ShieldCheck,
    title: 'Expertise locale',
    text: 'Une parfaite connaissance des procédures administratives et légales en RDC.',
  },
  {
    icon: Handshake,
    title: 'Accompagnement complet',
    text: 'De la constitution du dossier jusqu’à l’obtention finale, nous gérons chaque étape.',
  },
  {
    icon: Zap,
    title: 'Rapidité et suivi transparent',
    text: 'Vous êtes informé à chaque étape de l’avancement de votre dossier.',
  },
  {
    icon: Layers,
    title: 'Double expertise',
    text: 'Un seul partenaire pour vos démarches administratives et vos outils digitaux.',
  },
]

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Why us */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Pourquoi nous faire confiance"
            title="Un partenaire fiable pour vos projets en RDC"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lg">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent transition-transform duration-300 group-hover:scale-110">
                    <r.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-secondary">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {r.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive services */}
      <section className="bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Nos domaines d’intervention"
            title="Explorez nos services et simulez votre démarche"
          />
          <div className="mt-12">
            <ServicesExplorer />
          </div>
        </div>
      </section>

      {/* Testimonials preview */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Témoignages"
            title="Ce que nos clients disent de nous"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <figure className="flex h-full flex-col rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <StarRating rating={t.rating} />
                  <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-secondary">
                    “{t.text}”
                  </blockquote>
                  <figcaption className="mt-5 border-t border-border pt-4">
                    <p className="font-semibold text-secondary">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.company}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/temoignages"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              Voir tous les témoignages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
