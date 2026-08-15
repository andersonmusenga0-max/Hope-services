import type { Metadata } from 'next'
import { ShieldCheck, Eye, Users, Award, Target } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { SectionHeading } from '@/components/section-heading'
import { Reveal } from '@/components/reveal'
import { CtaBand } from '@/components/cta-band'

export const metadata: Metadata = {
  title: 'À propos',
  description:
    'Hope Services, entreprise basée à Kinshasa, réunit l’expertise administrative et digitale pour accompagner particuliers et entreprises en RDC.',
}

const values = [
  {
    icon: ShieldCheck,
    title: 'Confiance',
    text: 'Nous traitons chaque dossier avec rigueur et confidentialité.',
  },
  {
    icon: Eye,
    title: 'Transparence',
    text: 'Un suivi clair, sans frais ni délais cachés.',
  },
  {
    icon: Users,
    title: 'Proximité',
    text: 'Une équipe disponible et à l’écoute de vos besoins.',
  },
  {
    icon: Award,
    title: 'Excellence',
    text: 'Des livrables soignés, qu’il s’agisse d’un dossier administratif ou d’un site internet.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="À propos"
        title="À propos de Hope Services"
        description="Simplifier des démarches souvent perçues comme complexes, en offrant un accompagnement fiable, transparent et personnalisé à chacun de nos clients."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/accompagnement.jpg"
                alt="Un conseiller Hope Services avec ses collègues au bureau"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <h2 className="font-serif text-3xl font-bold text-secondary">
              Qui sommes-nous
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Hope Services est une entreprise basée à Kinshasa, spécialisée dans
              l’accompagnement des particuliers et des entreprises pour leurs
              démarches administratives en République Démocratique du Congo, ainsi
              que dans la conception de solutions digitales sur mesure. Notre
              mission est de simplifier des démarches souvent perçues comme
              complexes, en offrant un accompagnement fiable, transparent et
              personnalisé à chacun de nos clients.
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-accent/50 p-6">
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                <Target className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-secondary">
                Notre mission
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Faciliter la création et le développement des entreprises en RDC
                en réunissant, sous un même toit, l’expertise administrative et
                l’expertise digitale.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="Nos valeurs" title="Ce qui guide notre travail" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-border bg-card p-6">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
                    <v.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-secondary">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
