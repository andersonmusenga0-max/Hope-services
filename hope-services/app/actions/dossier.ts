'use server'

import { pool } from '@/lib/db'

export type DossierStep = { label: string; done: boolean }

export type Dossier = {
  reference: string
  clientName: string
  serviceType: string
  status: string
  currentStep: number
  steps: DossierStep[]
  note: string | null
  updatedAt: string
}

export type TrackResult =
  | { ok: true; dossier: Dossier }
  | { ok: false; error: string }

export async function trackDossier(
  _prev: TrackResult | null,
  formData: FormData,
): Promise<TrackResult> {
  const raw = String(formData.get('reference') ?? '').trim()

  if (!raw) {
    return { ok: false, error: 'Veuillez saisir un numéro de dossier.' }
  }

  const reference = raw.toUpperCase()

  try {
    const { rows } = await pool.query(
      `SELECT reference, client_name, service_type, status, current_step, steps, note, updated_at
       FROM dossiers WHERE reference = $1 LIMIT 1`,
      [reference],
    )

    if (rows.length === 0) {
      return {
        ok: false,
        error:
          'Aucun dossier ne correspond à ce numéro. Vérifiez la référence ou contactez-nous sur WhatsApp.',
      }
    }

    const r = rows[0]
    return {
      ok: true,
      dossier: {
        reference: r.reference,
        clientName: r.client_name,
        serviceType: r.service_type,
        status: r.status,
        currentStep: r.current_step,
        steps: r.steps as DossierStep[],
        note: r.note,
        updatedAt: new Date(r.updated_at).toLocaleDateString('fr-FR', {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        }),
      },
    }
  } catch {
    return {
      ok: false,
      error: 'Une erreur est survenue. Réessayez dans un instant.',
    }
  }
}
