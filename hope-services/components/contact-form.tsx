'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Send, Loader2 } from 'lucide-react'
import { site } from '@/lib/site'

const subjects = [
  'Création d’entreprise',
  'Agréments et autorisations',
  'Site internet ou application',
  'Autre',
]

const schema = z.object({
  name: z.string().min(2, 'Veuillez indiquer votre nom complet.'),
  email: z.string().email('Adresse email invalide.'),
  phone: z.string().optional(),
  subject: z.string().min(1),
  message: z.string().min(10, 'Votre message doit contenir au moins 10 caractères.'),
})

type FormValues = z.infer<typeof schema>

const fieldClass =
  'w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20'

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { subject: subjects[0] },
  })

  function openWhatsApp(values: FormValues) {
    const text =
      `Bonjour Hope Services,\n\n` +
      `Nom : ${values.name}\n` +
      `Email : ${values.email}\n` +
      (values.phone ? `Téléphone : ${values.phone}\n` : '') +
      `Sujet : ${values.subject}\n\n` +
      `${values.message}`
    window.open(
      `${site.whatsapp}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  async function onSubmit(values: FormValues) {
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = await res.json()

      if (!res.ok) {
        toast.error(data?.error ?? 'Une erreur est survenue. Réessayez.')
        return
      }

      if (data.delivered) {
        toast.success('Message envoyé ! Notre équipe vous répondra rapidement.')
      } else {
        toast.success('Demande enregistrée !', {
          description: 'Pour une réponse immédiate, poursuivez sur WhatsApp.',
          action: {
            label: 'WhatsApp',
            onClick: () => openWhatsApp(values),
          },
        })
      }
      reset({ name: '', email: '', phone: '', subject: subjects[0], message: '' })
    } catch {
      toast.error('Connexion impossible. Vérifiez votre réseau et réessayez.')
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-secondary">
            Nom complet <span className="text-primary">*</span>
          </label>
          <input id="name" {...register('name')} className={fieldClass} placeholder="Votre nom" />
          {errors.name && <p className="mt-1.5 text-xs text-destructive">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-secondary">
            Email <span className="text-primary">*</span>
          </label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className={fieldClass}
            placeholder="vous@exemple.com"
          />
          {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-secondary">
            Téléphone
          </label>
          <input
            id="phone"
            type="tel"
            {...register('phone')}
            className={fieldClass}
            placeholder="+243 ..."
          />
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-secondary">
            Service concerné
          </label>
          <select id="subject" {...register('subject')} className={fieldClass}>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-secondary">
            Message <span className="text-primary">*</span>
          </label>
          <textarea
            id="message"
            rows={5}
            {...register('message')}
            className={`${fieldClass} resize-y`}
            placeholder="Décrivez votre besoin..."
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-destructive">{errors.message.message}</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Envoi en cours…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            Envoyer le message
          </>
        )}
      </button>
      <p className="mt-3 text-xs text-muted-foreground">
        Nous vous répondons dans les plus brefs délais. Vous pouvez aussi nous
        écrire à {site.email}.
      </p>
    </form>
  )
}
