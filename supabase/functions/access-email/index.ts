// 27xSOLved · Edge Function "access-email"
// Manda un mail al alumno cuando la profe le da acceso por primera vez (bienvenida + link para
// instalar la app) o cuando le actualiza el acceso. Sale desde el Gmail de la profe (SMTP con
// contraseña de aplicación).
//
// Sólo la puede usar el administrador: se verifica el token de sesión contra Supabase Auth
// (mail del admin + correo confirmado). El panel (admin-access.js) la llama después de guardar.
//
// Secrets necesarios (Supabase → Edge Functions → Secrets):
//   GMAIL_USER          clasesbysol@gmail.com
//   GMAIL_APP_PASSWORD  contraseña de aplicación de 16 letras (no la contraseña normal)
//   ADMIN_EMAIL         (opcional) por defecto clasesbysol@gmail.com
// SUPABASE_URL y SUPABASE_ANON_KEY los pone Supabase solo.
import nodemailer from 'npm:nodemailer@6.9.16';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));

type Item = { name: string; detail?: string };
type Payload = { to: string; kind: 'welcome' | 'update'; items: Item[]; expiresAt: string | null; appUrl: string };

function fmtDate(iso: string) {
  return new Intl.DateTimeFormat('es-AR', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Argentina/Buenos_Aires',
  }).format(new Date(iso));
}

function durationText(expiresAt: string | null) {
  if (!expiresAt) return 'Tu acceso no tiene fecha de vencimiento.';
  return `Tu acceso está habilitado hasta el ${fmtDate(expiresAt)} inclusive.`;
}

function build(p: Payload) {
  const welcome = p.kind === 'welcome';
  const subject = welcome ? '¡Ya tenés acceso a 27xSOLved!' : 'Actualicé tu acceso en 27xSOLved';
  const intro = welcome
    ? 'Te habilité el acceso a <b>27xSOLved</b>, tu espacio de estudio. Abajo tenés el link para instalar la app y el detalle de lo que podés ver.'
    : 'Te actualicé el acceso en <b>27xSOLved</b>. Así queda ahora:';
  const introText = welcome
    ? 'Te habilité el acceso a 27xSOLved, tu espacio de estudio. Abajo tenés el link para instalar la app y el detalle de lo que podés ver.'
    : 'Te actualicé el acceso en 27xSOLved. Así queda ahora:';

  const list = p.items.length
    ? `<ul style="padding-left:18px;margin:8px 0 0">${p.items.map((i) =>
        `<li style="margin:0 0 6px"><b>${esc(i.name)}</b>${i.detail ? `<br><span style="color:#61778d">${esc(i.detail)}</span>` : ''}</li>`).join('')}</ul>`
    : '<p style="margin:8px 0 0;color:#61778d">Por ahora no tenés materias habilitadas.</p>';
  const listText = p.items.length
    ? p.items.map((i) => `• ${i.name}${i.detail ? ` — ${i.detail}` : ''}`).join('\n')
    : 'Por ahora no tenés materias habilitadas.';

  const button = welcome ? 'Abrir e instalar la app' : 'Abrir 27xSOLved';
  const install = welcome
    ? `<div style="margin:18px 0 0;padding:12px 14px;border-radius:12px;background:#fff7d1;border:1px solid #f2d873;font-size:14px;line-height:1.5">
        <b>Cómo instalarla</b><br>
        • <b>Android / computadora (Chrome):</b> abrí el link y tocá <i>Instalar 27xSOLved</i>.<br>
        • <b>iPhone (Safari):</b> abrí el link, tocá <i>Compartir</i> y después <i>Agregar a inicio</i>.
      </div>`
    : '';
  const installText = welcome
    ? '\nCómo instalarla:\n• Android / computadora (Chrome): abrí el link y tocá "Instalar 27xSOLved".\n• iPhone (Safari): abrí el link, tocá Compartir y después "Agregar a inicio".\n'
    : '';

  const html = `<!doctype html><html><body style="margin:0;background:#f3f7fb;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#18324a">
  <div style="max-width:560px;margin:0 auto;padding:24px 16px">
    <div style="background:#fff;border:1px solid #d8e5f0;border-radius:20px;padding:24px">
      <div style="font-weight:900;font-size:20px;margin-bottom:14px">27x<span style="color:#15579D">SOL</span>ved</div>
      <h1 style="font-size:22px;margin:0 0 10px">${welcome ? '¡Bienvenido/a!' : 'Tu acceso cambió'}</h1>
      <p style="margin:0 0 16px;line-height:1.5">${intro}</p>
      <p style="margin:0 0 18px"><a href="${esc(p.appUrl)}" style="display:inline-block;background:#15579D;color:#fff;text-decoration:none;font-weight:800;padding:13px 20px;border-radius:12px">${button}</a></p>
      <div style="padding:14px;border-radius:14px;background:#f8fbff;border:1px solid #e0eaf4">
        <b>A qué tenés acceso</b>
        ${list}
        <p style="margin:12px 0 0"><b>Duración:</b> ${esc(durationText(p.expiresAt))}</p>
      </div>
      ${install}
      <p style="margin:18px 0 0;padding:11px 13px;border-radius:12px;background:#eaf2fb;border-left:4px solid #15579D;font-size:14px;line-height:1.5">
        <b>Importante:</b> ingresá con este mismo correo (<b>${esc(p.to)}</b>). El acceso está asociado a esta dirección.
      </p>
      <p style="margin:18px 0 0;font-size:13px;color:#74889b">Si el botón no funciona, copiá este link: ${esc(p.appUrl)}</p>
    </div>
  </div></body></html>`;

  const text = `${welcome ? '¡Bienvenido/a!' : 'Tu acceso cambió'}\n\n${introText}\n\n${button}: ${p.appUrl}\n\nA qué tenés acceso:\n${listText}\n\nDuración: ${durationText(p.expiresAt)}\n${installText}\nImportante: ingresá con este mismo correo (${p.to}). El acceso está asociado a esta dirección.\n`;
  return { subject, html, text };
}

async function isAdmin(req: Request) {
  const auth = req.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return false;
  const res = await fetch(`${Deno.env.get('SUPABASE_URL')}/auth/v1/user`, {
    headers: { Authorization: auth, apikey: Deno.env.get('SUPABASE_ANON_KEY') ?? '' },
  });
  if (!res.ok) return false;
  const user = await res.json();
  const admin = (Deno.env.get('ADMIN_EMAIL') || 'clasesbysol@gmail.com').toLowerCase();
  return String(user?.email || '').toLowerCase() === admin && !!user?.email_confirmed_at;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
  if (req.method !== 'POST') return json(405, { error: 'Método no permitido' });
  try {
    if (!(await isAdmin(req))) return json(403, { error: 'Sólo el administrador puede enviar estos mails.' });

    const p = (await req.json()) as Payload;
    const to = String(p?.to || '').trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return json(400, { error: 'Mail del alumno inválido.' });
    if (p.kind !== 'welcome' && p.kind !== 'update') return json(400, { error: 'Tipo de mail inválido.' });
    let appUrl: URL;
    try { appUrl = new URL(String(p.appUrl)); } catch { return json(400, { error: 'Link de la app inválido.' }); }
    if (appUrl.protocol !== 'https:' && appUrl.hostname !== 'localhost') return json(400, { error: 'El link de la app tiene que ser https.' });
    const items = (Array.isArray(p.items) ? p.items : []).slice(0, 40)
      .map((i) => ({ name: String(i?.name || '').slice(0, 120), detail: String(i?.detail || '').slice(0, 400) }))
      .filter((i) => i.name);
    const expiresAt = p.expiresAt && !Number.isNaN(Date.parse(p.expiresAt)) ? p.expiresAt : null;

    const user = Deno.env.get('GMAIL_USER');
    const pass = (Deno.env.get('GMAIL_APP_PASSWORD') || '').replace(/\s+/g, '');
    if (!user || !pass) return json(500, { error: 'Faltan los secrets GMAIL_USER / GMAIL_APP_PASSWORD en Supabase.' });

    const mail = build({ to, kind: p.kind, items, expiresAt, appUrl: appUrl.toString() });
    // Puerto 465 (SSL): Supabase bloquea las salidas por 25 y 587.
    const transport = nodemailer.createTransport({ host: 'smtp.gmail.com', port: 465, secure: true, auth: { user, pass } });
    await transport.sendMail({ from: `"27xSOLved" <${user}>`, to, subject: mail.subject, text: mail.text, html: mail.html });
    return json(200, { ok: true });
  } catch (e) {
    console.error(e);
    return json(500, { error: e instanceof Error ? e.message : 'No se pudo enviar el mail.' });
  }
});
