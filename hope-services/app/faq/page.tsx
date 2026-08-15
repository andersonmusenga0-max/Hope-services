import type { Metadata } from 'next'
import { PageHero } from '@/components/page-hero'
import { FaqAccordion } from '@/components/faq-accordion'
import { CtaBand } from '@/components/cta-band'
import { faqs } from '@/lib/content'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'Questions fréquentes sur la création d’entreprise, les agréments et les services digitaux de Hope Services en RDC.',
}

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions fréquentes"
        description="Vous trouverez ici les réponses aux questions les plus courantes. Une autre question ? Écrivez-nous, nous vous répondrons rapidement."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <FaqAccordion />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
