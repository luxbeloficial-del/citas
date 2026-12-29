// Crea una cuenta con correo y contraseña, sin enviar correos.
// Es pública a propósito (es el registro); signup_allowed limita los abusos.
import { createClient } from 'npm:@supabase/supabase-js@2'

const key = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}').default ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const admin = createClient(Deno.env.get('SUPABASE_URL')!, key, { auth: { persistSession: false, autoRefreshToken: false } })
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS' }
const out = (error: string | null) => Response.json({ error }, { headers: cors })

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return new Response('No permitido', { status: 405, headers: cors })
  try {
    const b = await req.json().catch(() => ({}))
    const email = String(b.email ?? '').trim().toLowerCase(), password = String(b.password ?? '')
    if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out('email_address_invalid')
    if (password.length < 8 || new TextEncoder().encode(password).length > 72) return out('weak_password')
    const ip = (req.headers.get('x-forwarded-for') ?? 'desconocida').split(',')[0].trim()
    const { data: ok, error: e1 } = await admin.rpc('signup_allowed', { p_ip: ip })
    if (e1) throw e1
    if (!ok) return out('over_request_rate_limit')
    const { error } = await admin.auth.admin.createUser({ email, password, email_confirm: true })
    if (error) return out(error.code ?? 'desconocido')
    return out(null)
  } catch (e) {
    console.error((e as Error)?.message ?? e)
    return out('desconocido')
  }
})
