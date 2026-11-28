import { createFileRoute } from '@tanstack/react-router'
import { env } from 'cloudflare:workers'

// The contact composer posts here; the message goes out through Resend (ported from siddhantvij.com, src/worker.js).
// Needs the RESEND_API_KEY secret (`wrangler secret put RESEND_API_KEY`) and the CONTACT_TO / CONTACT_FROM vars in wrangler.jsonc.

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })
const clean = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

export const Route = createFileRoute('/api/contact')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        // same-site only: browsers always send Origin on a cross-site POST
        const origin = request.headers.get('origin')
        if (origin && new URL(origin).host !== new URL(request.url).host) return json({ error: 'Forbidden' }, 403)
        if (Number(request.headers.get('content-length') || 0) > 10000) return json({ error: 'Too large' }, 413)

        let body: Record<string, unknown>
        try {
          body = await request.json()
        } catch {
          return json({ error: 'Invalid request' }, 400)
        }
        if (body.website) return json({ ok: true }) // honeypot: bots fill it, pretend success

        const name = clean(body.name, 100).replace(/[\r\n]+/g, ' ')
        const email = clean(body.email, 254)
        const phone = clean(body.phone, 30) // optional
        const message = clean(body.message, 5000)
        const topicLine = clean(body.subject, 150).replace(/[\r\n]+/g, ' ') // shown in the email subject
        if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return json({ error: 'Please fill in your name, a valid email and a message.' }, 400)
        }
        if (phone && !/^[\d\s()+.-]{5,30}$/.test(phone)) return json({ error: 'That phone number does not look right.' }, 400)
        if (!env.RESEND_API_KEY) {
          console.error('RESEND_API_KEY is not set')
          return json({ error: 'Server not configured' }, 500)
        }

        const lines = [`From: ${name} <${email}>`]
        if (phone) lines.push(`Phone: ${phone}`)
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
          body: JSON.stringify({
            from: env.CONTACT_FROM,
            to: [env.CONTACT_TO],
            reply_to: email,
            subject: topicLine ? `${topicLine} (from ${name})` : `New message from ${name}`,
            text: `${lines.join('\n')}\n\n${message}`,
          }),
        })
        if (!res.ok) {
          console.error('Resend error', res.status, await res.text())
          return json({ error: 'Could not send right now' }, 502)
        }
        return json({ ok: true })
      },
    },
  },
})
