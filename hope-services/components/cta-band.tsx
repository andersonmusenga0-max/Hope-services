import Link from 'next/link'
import { MessageCircle, Mail } from 'lucide-react'
import { site } from '@/lib/site'

export function CtaBand() {
  return (
    <section className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <h2 className="font-serif text-3xl font-bold text-balance text-secondary-foreground sm:text-4xl">
          Prêt à démarrer votre projet ?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-secondary-foreground/75">
          Contactez-nous dès aujourd’hui pour un premier échange gratuit et sans
          engagement.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03] sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Discuter sur WhatsApp
          </a>
          <Link
            href="/contact"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-white/10 sm:w-auto"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            Nous écrire
          </Link>
        </div>
      </div>
    </section>
  )
}
