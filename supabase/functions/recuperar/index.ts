// Recuperar la contraseña con un link que llega al correo.
// GET: ¿ya se puede enviar? · POST pedir: manda el link · POST cambiar: usa el link y pone la contraseña nueva.
// Sale del Gmail del negocio: la dirección está en private.ajustes y su contraseña de aplicación en el secreto GMAIL_CLAVE.
import { createClient } from 'npm:@supabase/supabase-js@2'
import nodemailer from 'npm:nodemailer@6.9.16'

const WEB = 'https://luxbeloficial-del.github.io/citas/'
const url = Deno.env.get('SUPABASE_URL')!, key = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') ?? '{}').default ?? Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const nuevo = () => createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } })
const admin = nuevo(), clave = () => (Deno.env.get('GMAIL_CLAVE') ?? '').replace(/\s/g, '')
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS' }
const out = (o: Record<string, unknown>) => Response.json(o, { headers: cors })

const TXT: Record<string, string[]> = {
  es: ['Pon una contraseña nueva en Luxbel', 'Contraseña nueva', 'Pediste cambiar la contraseña de tu cuenta de Luxbel. Toca el botón para elegir una nueva.', 'Elegir contraseña', 'El link sirve una sola vez y vence en una hora. Si no lo pediste tú, ignora este correo: tu contraseña sigue igual.', 'Si el botón no abre, copia este link:'],
  en: ['Set a new Luxbel password', 'New password', 'You asked to change the password for your Luxbel account. Tap the button to choose a new one.', 'Choose password', 'The link works once and expires in one hour. If you didn’t ask for this, ignore this email: your password stays the same.', 'If the button doesn’t open, copy this link:'],
  pt: ['Crie uma nova senha no Luxbel', 'Nova senha', 'Você pediu para mudar a senha da sua conta Luxbel. Toque no botão para escolher uma nova.', 'Escolher senha', 'O link funciona uma única vez e vence em uma hora. Se não foi você, ignore este e-mail: sua senha continua a mesma.', 'Se o botão não abrir, copie este link:'],
  fr: ['Choisissez un nouveau mot de passe Luxbel', 'Nouveau mot de passe', 'Vous avez demandé à changer le mot de passe de votre compte Luxbel. Touchez le bouton pour en choisir un nouveau.', 'Choisir le mot de passe', 'Le lien fonctionne une seule fois et expire dans une heure. Si ce n’était pas vous, ignorez cet e-mail : votre mot de passe reste le même.', 'Si le bouton ne s’ouvre pas, copiez ce lien :']
}
function carta(l: string, link: string) {
  const [subject, h, p, b, n, c] = TXT[l] ?? TXT.es
  return { subject, text: `${p}\n\n${link}\n\n${n}`, html: `<div style="background:#ffffff;padding:32px 20px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0b0b0c"><div style="max-width:440px;margin:0 auto"><p style="margin:0 0 28px;font-size:20px;font-weight:800">Luxbel</p><h1 style="margin:0 0 12px;font-size:24px;font-weight:600">${h}</h1><p style="margin:0 0 24px;font-size:16px;line-height:1.5">${p}</p><a href="${link}" style="display:inline-block;padding:15px 28px;border-radius:26px;background:#5f6dff;color:#ffffff;font-size:16px;font-weight:600;text-decoration:none">${b}</a><p style="margin:28px 0 0;font-size:14px;line-height:1.5;color:#66666a">${n}</p><p style="margin:18px 0 0;font-size:13px;line-height:1.5;color:#66666a">${c}<br><a href="${link}" style="color:#5046e0;word-break:break-all">${link}</a></p></div></div>` }
}

async function pedir(b: Record<string, unknown>, req: Request) {
  const email = String(b.email ?? '').trim().toLowerCase()
  if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return out({ error: 'email_address_invalid' })
  if (!clave()) return out({ error: 'correo_falla' })
  const ip = (req.headers.get('x-forwarded-for') ?? 'desconocida').split(',')[0].trim()
  const { data: r, error: e1 } = await admin.rpc('recovery_allowed', { p_email: email, p_ip: ip })
  if (e1) throw e1
  if (r.espera < 0) return out({ error: 'clave_tope' })
  if (r.espera > 0) return out({ error: null, espera: r.espera })
  const { data, error } = await admin.auth.admin.generateLink({ type: 'recovery', email })
  if (error) return out({ error: error.code === 'user_not_found' ? 'sin_cuenta' : error.code ?? 'desconocido' })
  try {
    const t = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user: r.correo, pass: clave() }, connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 12000 })
    await t.sendMail({ from: { name: 'Luxbel', address: r.correo }, to: email, ...carta(String(b.idioma), `${WEB}#clave=${data.properties.hashed_token}`) })
  } catch (e) {
    console.error('correo', (e as { code?: string }).code, (e as { responseCode?: number }).responseCode)
    return out({ error: 'correo_falla' })
  }
  await admin.rpc('recovery_sent', { p_id: r.id })
  return out({ error: null, espera: 60 })
}
async function cambiar(b: Record<string, unknown>) {
  const token = String(b.token ?? ''), password = String(b.password ?? '')
  if (password.length < 8 || new TextEncoder().encode(password).length > 72) return out({ error: 'weak_password' })
  const { data, error } = await nuevo().auth.verifyOtp({ token_hash: token, type: 'recovery' })
  if (error || !data.user) return out({ error: 'link_vencido' })
  const { error: e2 } = await admin.auth.admin.updateUserById(data.user.id, { password })
  if (e2) return out({ error: e2.code ?? 'desconocido' })
  // Quien tuviera la cuenta abierta con la contraseña anterior queda fuera
  await admin.auth.admin.signOut(data.session!.access_token, 'global').catch(() => {})
  return out({ error: null, email: data.user.email })
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method === 'GET') return out({ listo: !!clave() })
  if (req.method !== 'POST') return new Response('No permitido', { status: 405, headers: cors })
  try {
    const b = await req.json().catch(() => ({}))
    return b.accion === 'cambiar' ? await cambiar(b) : await pedir(b, req)
  } catch (e) {
    console.error((e as Error)?.message ?? e)
    return out({ error: 'desconocido' })
  }
})
