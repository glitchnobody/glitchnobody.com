// The Worker's bindings (wrangler.jsonc vars and the RESEND_API_KEY secret), read through `cloudflare:workers`
declare module 'cloudflare:workers' {
  export const env: { RESEND_API_KEY?: string; CONTACT_TO: string; CONTACT_FROM: string }
}
