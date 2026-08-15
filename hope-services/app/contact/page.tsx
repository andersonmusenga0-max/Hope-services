import type { Metadata } from 'next'
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { PageHero } from '@/components/page-hero'
import { ContactForm } from '@/components/contact-form'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactez Hope Services à Kinshasa-Gombe : WhatsApp, email, adresse et formulaire de contact pour vos démarches administratives et digitales en RDC.',
}

export default function ContactPage() {
  const mapQuery = encodeURIComponent(
    'Immeuble KIYO YA SITA, Boulevard du 30 Juin, Kinshasa-Gombe',
  )

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contactez-nous"
        description="Une question, un projet ? Notre équipe vous répond rapidement."
      />

      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-5">
          {/* Coordonnées */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-2xl font-bold text-secondary">
              Nos coordonnées
            </h2>
            <ul className="mt-6 space-y-5">
              <li className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-secondary">Téléphone / WhatsApp</p>
                  <a href={site.whatsapp} className="text-sm text-muted-foreground hover:text-primary">
                    {site.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-secondary">Email</p>
                  <a href={`mailto:${site.email}`} className="block text-sm text-muted-foreground hover:text-primary">
                    {site.email}
                  </a>
                  <a href={`mailto:${site.emailSecondary}`} className="block text-sm text-muted-foreground hover:text-primary">
                    {site.emailSecondary}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-secondary">Adresse</p>
                  <p className="text-sm text-muted-foreground">
                    {site.address}
                    <br />
                    {site.addressRef}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Clock className="h-5 w-5 text-primary" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-secondary">Horaires</p>
                  <p className="text-sm text-muted-foreground">
                    Du lundi au vendredi, de 8h à 17h
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8 rounded-2xl bg-accent/60 p-6">
              <div className="mb-2 inline-flex items-center gap-2 font-semibold text-secondary">
                <MessageCircle className="h-5 w-5 text-primary" aria-hidden="true" />
                Vous préférez discuter directement ?
              </div>
              <p className="text-sm text-muted-foreground">
                Écrivez-nous sur WhatsApp, c’est le moyen le plus rapide de nous
                joindre.
              </p>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-3">
            <h2 className="mb-6 font-serif text-2xl font-bold text-secondary">
              Envoyez-nous un message
            </h2>
            <ContactForm />
          </div>
        </div>

        {/* Carte */}
        <div className="mx-auto mt-14 max-w-6xl px-4 sm:px-6">
          <div className="overflow-hidden rounded-2xl border border-border shadow-sm">
            <iframe
              title="Localisation de Hope Services — Immeuble KIYO YA SITA, Kinshasa"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              width="100%"
              height="380"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block w-full"
            />
          </div>
        </div>
      </section>
    </>
  )
}
