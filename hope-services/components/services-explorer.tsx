'use client'

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, MessageCircle } from 'lucide-react'
import { services } from '@/lib/content'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ServicesExplorer() {
  const [activeId, setActiveId] = useState(services[0].id)
  const active = useMemo(
    () => services.find((s) => s.id === activeId) ?? services[0],
    [activeId],
  )

  return (
    <div>
      {/* Category tabs */}
      <div className="flex flex-wrap justify-center gap-2">
        {services.map((s) => {
          const isActive = s.id === activeId
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveId(s.id)}
              className={cn(
                'relative flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                isActive
                  ? 'text-primary-foreground'
                  : 'text-secondary hover:text-primary',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="service-tab"
                  className="absolute inset-0 -z-10 rounded-full bg-primary shadow-md"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <s.icon className="h-4 w-4" aria-hidden="true" />
              {s.title}
            </button>
          )
        })}
      </div>

      {/* Active panel */}
      <div className="mt-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="grid gap-8 overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-8 lg:grid-cols-2 lg:items-center"
          >
            <div>
              <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <active.icon className="h-7 w-7 text-primary" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-secondary">
                {active.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {active.intro}
              </p>
              <ul className="mt-6 space-y-3">
                {active.points.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent">
                      <Check className="h-3 w-3 text-primary" aria-hidden="true" />
                    </span>
                    <span className="text-sm leading-relaxed text-secondary">
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href={`${site.whatsapp}?text=${encodeURIComponent(active.cta)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                {active.cta}
              </a>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={active.image || '/placeholder.svg'}
                alt={active.title}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <QuoteSimulator />
    </div>
  )
}

const scopeOptions = [
  { id: 'creation', label: 'Création d’entreprise', base: 'standard' },
  { id: 'agrement', label: 'Agrément / autorisation', base: 'variable' },
  { id: 'site', label: 'Site internet', base: 'digital' },
  { id: 'app', label: 'Application de gestion', base: 'digital' },
]

const urgencyOptions = [
  { id: 'normal', label: 'Standard' },
  { id: 'prioritaire', label: 'Prioritaire' },
  { id: 'express', label: 'Express' },
]

export function QuoteSimulator() {
  const [scope, setScope] = useState<string[]>(['creation'])
  const [urgency, setUrgency] = useState('normal')

  const toggleScope = (id: string) =>
    setScope((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    )

  const summary = useMemo(() => {
    const labels = scopeOptions
      .filter((o) => scope.includes(o.id))
      .map((o) => o.label)
    return labels
  }, [scope])

  const whatsappHref = useMemo(() => {
    const urgencyLabel =
      urgencyOptions.find((u) => u.id === urgency)?.label ?? 'Standard'
    const msg = `Bonjour Hope Services, je souhaite un devis pour : ${summary.join(', ') || '(à préciser)'}. Niveau d'urgence : ${urgencyLabel}.`
    return `${site.whatsapp}?text=${encodeURIComponent(msg)}`
  }, [summary, urgency])

  return (
    <div className="mt-10 overflow-hidden rounded-3xl border border-primary/20 bg-gradient-to-br from-accent/60 to-card p-6 sm:p-8">
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold uppercase tracking-wide text-primary">
          Simulateur
        </span>
        <h3 className="font-serif text-2xl font-bold text-secondary">
          Estimez votre démarche en 2 étapes
        </h3>
        <p className="text-sm text-muted-foreground">
          Sélectionnez vos besoins, nous vous envoyons un devis personnalisé sur
          WhatsApp.
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-secondary">
            1. De quoi avez-vous besoin ?
          </legend>
          <div className="flex flex-wrap gap-2">
            {scopeOptions.map((o) => {
              const selected = scope.includes(o.id)
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => toggleScope(o.id)}
                  aria-pressed={selected}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border bg-background text-secondary hover:border-primary',
                  )}
                >
                  {o.label}
                </button>
              )
            })}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-secondary">
            2. Quel niveau d’urgence ?
          </legend>
          <div className="flex flex-wrap gap-2">
            {urgencyOptions.map((o) => {
              const selected = urgency === o.id
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setUrgency(o.id)}
                  aria-pressed={selected}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm font-medium transition-all',
                    selected
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border bg-background text-secondary hover:border-primary',
                  )}
                >
                  {o.label}
                </button>
              )
            })}
          </div>
        </fieldset>
      </div>

      <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-2xl bg-card/70 p-5 backdrop-blur-md sm:flex-row sm:items-center">
        <p className="text-sm text-secondary">
          <span className="font-semibold">Votre sélection :</span>{' '}
          {summary.length ? summary.join(', ') : 'Aucune démarche sélectionnée'}
        </p>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex shrink-0 items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]',
            summary.length
              ? 'bg-primary text-primary-foreground'
              : 'pointer-events-none bg-muted text-muted-foreground',
          )}
        >
          Recevoir mon devis
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  )
}
