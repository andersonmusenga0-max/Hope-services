import { MessageCircle } from 'lucide-react'
import { site } from '@/lib/site'

export function WhatsappFloat() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec Hope Services sur WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" aria-hidden="true" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary/40" />
    </a>
  )
}
