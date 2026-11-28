import { createFileRoute } from '@tanstack/react-router'

// The visitor's country from Cloudflare, so the composer's phone field defaults to the right country code
export const Route = createFileRoute('/api/country')({
  server: {
    handlers: {
      GET: ({ request }) =>
        Response.json(
          { country: (request as Request & { cf?: { country?: string } }).cf?.country ?? null },
          { headers: { 'cache-control': 'private, no-store' } },
        ),
    },
  },
})
