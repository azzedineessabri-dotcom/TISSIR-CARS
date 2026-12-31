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
        content: [{ type: "text/plain", value: text }],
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
