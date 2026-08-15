import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { DossierTracker } from '@/components/dossier-tracker'
import { Reveal } from '@/components/reveal'
import { CtaBand } from '@/components/cta-band'
import { ShieldCheck, Bell, FileSearch } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Portail client — Suivi de dossier',
  description:
    'Suivez en temps réel l’avancement de votre dossier Hope Services grâce à votre numéro de référence.',
}

const features = [
  {
    icon: FileSearch,
    title: 'Suivi transparent',
    text: 'Visualisez chaque étape de votre démarche, du dépôt à la remise finale.',
  },
  {
    icon: Bell,
    title: 'Toujours informé',
    text: 'Retrouvez l’état actuel et les notes de votre conseiller à jour.',
  },
  {
    icon: ShieldCheck,
    title: 'Accès sécurisé',
    text: 'Votre numéro de dossier unique donne accès à vos informations.',
  },
]

export default function PortailPage() {
  return (
    <>
      <PageHero
        eyebrow="Portail client"
        title="Suivez l’avancement de votre dossier"
        description="Saisissez votre numéro de dossier pour consulter en temps réel l’état de votre démarche administrative ou de votre projet digital."
      />

      <section className="bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <DossierTracker />

          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 80}>
                <div className="group h-full rounded-2xl border border-border bg-card/80 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lg">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent transition-transform duration-300 group-hover:scale-110">
                    <f.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-secondary">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {f.text}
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
