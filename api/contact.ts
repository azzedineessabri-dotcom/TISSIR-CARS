// @ts-nocheck
// Email delivery: Resend (primary, RESEND_API_KEY) puis SendGrid (fallback, clés existantes).
export const config = { runtime: "edge" };
// POST /api/contact — vérification Turnstile côté serveur (gratuite), validation, anti-spam.
// Env requis sur Vercel : TURNSTILE_SECRET_KEY (secret du widget Cloudflare).
// Optionnel : RESEND_API_KEY (+ RESEND_FROM) pour envoyer le message par email.

const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const max = 5;
  const arr = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > max;
}

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export default async function handler(req: Request): Promise<Response> {
  const json = (obj: unknown, status = 200) =>
    new Response(JSON.stringify(obj), {
      status,
      headers: { "content-type": "application/json", "cache-control": "no-store" },
    });

  if (req.method !== "POST") return json({ ok: false, error: "method" }, 405);

  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return json({ ok: false, error: "rate_limit" }, 429);

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  // Honeypot anti-bot : champ caché, un humain ne le remplit jamais.
  if (clean(body.website, 200)) return json({ ok: false, error: "spam" }, 400);

  const nom = clean(body.nom, 120);
  const entreprise = clean(body.entreprise, 120);
  const tel = clean(body.tel, 40);
  const email = clean(body.email, 160);
  const message = clean(body.message, 2000);
  const token = clean(body.token, 4096);

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || !token) {
    return json({ ok: false, error: "validation" }, 400);
  }

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return json({ ok: false, error: "not_configured" }, 503);

  const verify = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ secret, response: token, remoteip: ip }),
    }
  );
  const result = await verify.json().catch(() => ({}));
  if (!result.success) return json({ ok: false, error: "captcha_failed" }, 403);

  // Envoi email : Resend si configuré, sinon SendGrid (clés déjà présentes sur Vercel).
  const text = `Nom: ${nom}\nEntreprise: ${entreprise}\nTéléphone: ${tel}\nEmail: ${email}\n\n${message}`;
  const subject = `Nouveau message site — ${nom || email}`;

  const esc = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const row = (label: string, value: string) =>
    value
      ? `<tr><td style="padding:10px 14px;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#64748b;background:#f1f5f9;border-bottom:1px solid #e2e8f0;width:130px;vertical-align:top;">${label}</td><td style="padding:10px 14px;font-size:15px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${value}</td></tr>`
      : "";
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#e8eef7;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e8eef7;padding:28px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 10px 35px rgba(8,18,38,.18);">
        <tr><td style="background:#081226;padding:26px 32px;">
          <img src="https://sannad-tech.vercel.app/logo-sts.jpg" alt="Sannad Tech Solutions" width="72" height="72" style="display:block;border-radius:50%;background:#081226;">
          <div style="margin-top:14px;font-size:21px;font-weight:bold;color:#ffffff;">Nouveau message depuis votre site</div>
          <div style="margin-top:4px;font-size:13px;color:#7dd3fc;">sannad-tech.vercel.app — Formulaire de contact</div>
        </td></tr>
        <tr><td style="padding:8px 18px 0 18px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;border-collapse:separate;">
            ${row("Nom", esc(nom))}
            ${row("Entreprise", esc(entreprise))}
            ${row("Téléphone", tel ? `<a href="tel:${esc(tel.replace(/\s/g, ""))}" style="color:#0891b2;text-decoration:none;font-weight:bold;">${esc(tel)}</a>` : "")}
            ${row("Email", `<a href="mailto:${esc(email)}" style="color:#0891b2;text-decoration:none;font-weight:bold;">${esc(email)}</a>`)}
            ${row("Message", esc(message).replace(/\n/g, "<br>"))}
          </table>
        </td></tr>
        <tr><td style="padding:20px 32px 6px 32px;">
          <a href="mailto:${esc(email)}?subject=Re:%20Votre%20message%20sur%20sannad-tech.vercel.app" style="display:inline-block;background:#06b6d4;color:#081226;font-weight:bold;font-size:14px;text-decoration:none;padding:12px 22px;border-radius:999px;">Répondre à ${esc(nom || email)}</a>
        </td></tr>
        <tr><td style="padding:16px 32px 26px 32px;font-size:12px;line-height:1.6;color:#64748b;">
          Répondez directement à cet email pour contacter l'expéditeur.<br>
          <strong style="color:#0f172a;">Sannad Tech Solutions</strong> — Ingénierie Systèmes &amp; Réseaux, Casablanca<br>
          +212 6 95 53 11 19 · sannadtechsolutions@gmail.com
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;
  let delivered = false;
  let provider = "none";
  let providerStatus = 0;

  if (process.env.RESEND_API_KEY) {
    provider = "resend";
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || "onboarding@resend.dev",
        to: ["sannadtechsolutions@gmail.com"],
        reply_to: email,
        subject,
        text,
        html,
      }),
    });
    providerStatus = r.status;
    delivered = r.ok;
  } else if (process.env.SENDGRID_API_KEY && process.env.MAIL_FROM) {
    provider = "sendgrid";
    const r = await fetch("https://api.sendgrid.com/v3/mail/send", {
      method: "POST",
      headers: {
        authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        personalizations: [{ to: [{ email: "sannadtechsolutions@gmail.com" }] }],
        from: { email: process.env.MAIL_FROM },
        reply_to: { email },
        subject,
        content: [
          { type: "text/plain", value: text },
          { type: "text/html", value: html },
        ],
      }),
    });
    providerStatus = r.status;
    delivered = r.status === 202;
    if (!delivered) console.log("[contact] sendgrid error", providerStatus, await r.text().catch(() => ""));
  }

  console.log("[contact] submission", { provider, providerStatus, delivered, nom, email });
  if (provider === "none") return json({ ok: false, error: "email_not_configured" }, 503);
  if (!delivered) return json({ ok: false, error: "email_failed" }, 502);

  return json({ ok: true, delivered });
}
