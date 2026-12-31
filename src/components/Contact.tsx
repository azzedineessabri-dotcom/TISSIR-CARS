import { useEffect, useRef, useState } from "react";

// Captcha anti-robot (Cloudflare Turnstile, équivalent "Je ne suis pas un robot").
// Widget "Sannad Tech Contact" — hostnames : sannad-tech.vercel.app, localhost.
const TURNSTILE_SITE_KEY =
  (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) || "0x4AAAAAAHJPSBxdVCgrNXaJ";

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, opts: Record<string, unknown>) => string;
      reset: (id?: string) => void;
      getResponse: (id?: string) => string | undefined;
    };
    onTurnstileLoad?: () => void;
  }
}

const contactInfo = [
  { label: "Adresse", value: "Casablanca, Maroc", path: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" },
  { label: "Téléphone", value: "+212 6 95 53 11 19", path: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z" },
  { label: "Email", value: "sannadtechsolutions@gmail.com", path: "M2 4h20v16H2z M22 7l-10 6L2 7" },
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [captchaError, setCaptchaError] = useState(false);
  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    const render = () => {
      if (captchaRef.current && window.turnstile && widgetIdRef.current === null) {
        widgetIdRef.current = window.turnstile.render(captchaRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "light",
          callback: () => setCaptchaError(false),
          "expired-callback": () => setCaptchaError(true),
          "error-callback": () => setCaptchaError(true),
        });
      }
    };
    window.onTurnstileLoad = render;
    if (window.turnstile) render();
    else if (!document.querySelector('script[src*="turnstile/v0/api.js"]')) {
      const s = document.createElement("script");
      s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoad";
      s.async = true;
      s.defer = true;
      document.head.appendChild(s);
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);
    const token =
      widgetIdRef.current !== null && window.turnstile
        ? window.turnstile.getResponse(widgetIdRef.current)
        : "";
    if (!token) {
      setCaptchaError(true);
      return;
    }
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, token }),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || !out.ok) throw new Error(out.error || "failed");
      setSent(true);
      e.currentTarget.reset();
      setTimeout(() => setSent(false), 6000);
    } catch (err) {
      const code = err instanceof Error ? err.message : "";
      setSubmitError(
        code === "captcha_failed"
          ? "Vérification anti-robot expirée. Attendez que le widget affiche « Succès », puis réessayez."
          : "Impossible d'envoyer le message pour le moment. Réessayez ou contactez-nous au +212 6 95 53 11 19."
      );
    } finally {
      setSending(false);
      window.turnstile?.reset(widgetIdRef.current ?? undefined);
    }
  };

  return (
    <section id="contact" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left: info */}
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-cyan-600">
              Contact
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Discutons de votre projet
            </h2>
            <p className="mt-5 max-w-md text-lg text-slate-600">
              Une question, un audit ou un devis ? Notre équipe vous répond rapidement
              pour étudier vos besoins.
            </p>

            <div className="mt-10 space-y-5">
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-cyan-300">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={c.path} /></svg>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      {c.label}
                    </div>
                    <div className="font-semibold text-navy-900">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 rounded-2xl bg-navy-900 p-6 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-3 w-3">
                  <span className="absolute h-3 w-3 animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="h-3 w-3 rounded-full bg-cyan-400" />
                </span>
                <span className="text-sm font-semibold">Support disponible 24/7</span>
              </div>
              <p className="mt-2 text-sm text-slate-400">
                Nous garantissons la continuité de vos activités à tout moment.
              </p>
            </div>
          </div>

          {/* Right: form */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot anti-bot (invisible pour les humains) */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nom" name="nom" placeholder="Votre nom" />
                <Field label="Entreprise" name="entreprise" placeholder="Votre société" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Téléphone" name="tel" type="tel" placeholder="+212 ..." />
                <Field label="Email" name="email" type="email" placeholder="vous@email.com" required />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-navy-900">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Décrivez votre besoin..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              {/* Captcha anti-robot — Je ne suis pas un robot (Cloudflare Turnstile) */}
              <div>
                <div ref={captchaRef} className="flex justify-center sm:justify-start" />
                {captchaError && (
                  <p className="mt-2 text-sm font-medium text-red-600">
                    Merci de cocher « Je ne suis pas un robot » avant d'envoyer.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-xl bg-gradient-to-r from-navy-700 to-navy-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-navy-600/30 transition-transform hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {sending ? "Envoi en cours…" : "Envoyer ma demande"}
              </button>

              {submitError && (
                <p className="rounded-xl bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700">
                  {submitError}
                </p>
              )}

              {sent && (
                <p className="rounded-xl bg-green-50 px-4 py-3 text-center text-sm font-medium text-green-700">
                  Merci ! Votre message a bien été envoyé. Nous vous recontactons rapidement.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-navy-900">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
      />
    </div>
  );
}
