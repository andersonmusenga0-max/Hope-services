import { NextResponse } from 'next/server'
import { z } from 'zod'
import { Resend } from 'resend'
import { site } from '@/lib/site'

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional().default(''),
  subject: z.string().min(1),
  message: z.string().min(10),
})

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Requête invalide.' }, { status: 400 })
  }

  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Veuillez vérifier les champs du formulaire.' },
      { status: 422 },
    )
  }

  const { name, email, phone, subject, message } = parsed.data

  const html = `
    <h2>Nouveau message depuis le site Hope Services</h2>
    <p><strong>Nom :</strong> ${name}</p>
    <p><strong>Email :</strong> ${email}</p>
    ${phone ? `<p><strong>Téléphone :</strong> ${phone}</p>` : ''}
    <p><strong>Service concerné :</strong> ${subject}</p>
    <hr />
    <p>${message.replace(/\n/g, '<br />')}</p>
  `

  // Envoi réel via Resend si la clé API est configurée.
  const apiKey = process.env.RESEND_API_KEY
  if (apiKey) {
    try {
      const resend = new Resend(apiKey)
      await resend.emails.send({
        from: 'Hope Services <onboarding@resend.dev>',
        to: [site.email],
        replyTo: email,
        subject: `[Contact] ${subject} — ${name}`,
        html,
      })
      return NextResponse.json({ ok: true, delivered: true })
    } catch {
      return NextResponse.json(
        { error: "L'envoi de l'email a échoué. Réessayez plus tard." },
        { status: 502 },
      )
    }
  }

  // Pas de clé configurée : on accepte la demande (le front proposera WhatsApp).
  console.log('[v0] Contact form submission (email non configuré):', {
    name,
    email,
    phone,
    subject,
  })
  return NextResponse.json({ ok: true, delivered: false })
}
