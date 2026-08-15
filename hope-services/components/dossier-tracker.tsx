'use client'

import { useActionState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  Check,
  Loader2,
  CircleDot,
  Circle,
  FileText,
  CalendarClock,
  MessageCircle,
} from 'lucide-react'
import { trackDossier, type TrackResult } from '@/app/actions/dossier'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const statusMeta: Record<string, { label: string; className: string }> = {
  en_cours: {
    label: 'En cours',
    className: 'bg-accent text-primary',
  },
  termine: {
    label: 'Terminé',
    className: 'bg-primary text-primary-foreground',
  },
  en_attente: {
    label: 'En attente',
    className: 'bg-muted text-secondary',
  },
}

export function DossierTracker() {
  const [state, formAction, pending] = useActionState<TrackResult | null, FormData>(
    trackDossier,
    null,
  )

  return (
    <div className="mx-auto max-w-3xl">
      <form
        action={formAction}
        className="flex flex-col gap-3 rounded-2xl border border-border bg-card/80 p-4 backdrop-blur-sm sm:flex-row"
      >
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            name="reference"
            placeholder="Ex : HS-2025-001"
            aria-label="Numéro de dossier"
            className="w-full rounded-xl border border-border bg-background py-3 pl-12 pr-4 text-sm text-secondary outline-none transition-colors focus:border-primary"
          />
        </div>
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] disabled:opacity-70"
        >
          {pending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4" aria-hidden="true" />
          )}
          Suivre mon dossier
        </button>
      </form>

      <p className="mt-3 text-center text-xs text-muted-foreground">
        Essayez avec une référence de démonstration : HS-2025-001, HS-2025-002 ou
        HS-2025-003.
      </p>

      <AnimatePresence mode="wait">
        {state && !state.ok && (
          <motion.div
            key="error"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-sm text-secondary"
          >
            {state.error}
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Nous contacter sur WhatsApp
            </a>
          </motion.div>
        )}

        {state && state.ok && (
          <motion.div
            key={state.dossier.reference}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-8 overflow-hidden rounded-3xl border border-border bg-card"
          >
            {/* Header */}
            <div className="flex flex-col gap-4 border-b border-border bg-muted/40 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Dossier {state.dossier.reference}
                </div>
                <h3 className="mt-1 font-serif text-xl font-bold text-secondary">
                  {state.dossier.serviceType}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {state.dossier.clientName}
                </p>
              </div>
              <span
                className={cn(
                  'inline-flex w-fit items-center rounded-full px-4 py-1.5 text-sm font-semibold',
                  statusMeta[state.dossier.status]?.className ??
                    'bg-muted text-secondary',
                )}
              >
                {statusMeta[state.dossier.status]?.label ?? state.dossier.status}
              </span>
            </div>

            {/* Timeline */}
            <div className="p-6">
              <ol className="relative space-y-1">
                {state.dossier.steps.map((step, i) => {
                  const isCurrent =
                    !step.done && i === state.dossier.currentStep
                  return (
                    <li key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: i * 0.08, type: 'spring', stiffness: 300 }}
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded-full',
                            step.done
                              ? 'bg-primary text-primary-foreground'
                              : isCurrent
                                ? 'bg-accent text-primary'
                                : 'bg-muted text-muted-foreground',
                          )}
                        >
                          {step.done ? (
                            <Check className="h-4 w-4" aria-hidden="true" />
                          ) : isCurrent ? (
                            <CircleDot className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Circle className="h-4 w-4" aria-hidden="true" />
                          )}
                        </motion.span>
                        {i < state.dossier.steps.length - 1 && (
                          <span
                            className={cn(
                              'my-1 w-0.5 flex-1',
                              step.done ? 'bg-primary/40' : 'bg-border',
                            )}
                          />
                        )}
                      </div>
                      <div className={cn('pb-6', i === state.dossier.steps.length - 1 && 'pb-0')}>
                        <p
                          className={cn(
                            'font-medium',
                            step.done || isCurrent
                              ? 'text-secondary'
                              : 'text-muted-foreground',
                          )}
                        >
                          {step.label}
                        </p>
                        {isCurrent && (
                          <p className="text-sm text-primary">En cours</p>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ol>

              {state.dossier.note && (
                <div className="mt-2 rounded-2xl bg-accent/50 p-4 text-sm text-secondary">
                  <span className="font-semibold">Note : </span>
                  {state.dossier.note}
                </div>
              )}

              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                Dernière mise à jour : {state.dossier.updatedAt}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
