import { Link } from "react-router-dom";

const links = [
  { to: "/", label: "Accueil" },
  { to: "/a-propos", label: "À propos" },
  { to: "/services", label: "Nos Services" },
  { to: "/securite-reseaux", label: "Sécurité & Réseaux" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-900 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link to="/" className="inline-block" aria-label="Sannad Tech Solutions">
              <img src="/logo-sts.jpg" alt="Sannadtech Solutions — STS" className="h-24 w-24 rounded-full object-cover ring-1 ring-white/15" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Ingénierie systèmes, réseaux et cybersécurité. Des infrastructures fiables,
              évolutives et sécurisées pour votre entreprise.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Navigation</h4>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-slate-400 transition-colors hover:text-cyan-400">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
            <ul className="mt-5 space-y-3.5 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-cyan-400" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                Casablanca, Maroc
              </li>
              <li>
                <a href="tel:+212695531119" className="flex items-center gap-3 transition-colors hover:text-cyan-300">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-cyan-400" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.25a2 2 0 0 1 2.1-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.9Z" /></svg>
                  +212 6 95 53 11 19
                </a>
              </li>
              <li>
                <a href="mailto:sannadtechsolutions@gmail.com" className="flex items-center gap-3 transition-colors hover:text-cyan-300">
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-cyan-400" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-10 6L2 7" /></svg>
                  sannadtechsolutions@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-500">
            © 2026 Sannad Tech Solutions. Tous droits réservés.
          </p>
          <Link to="/" className="text-sm text-slate-500 transition-colors hover:text-cyan-400">
            Mentions Légales
          </Link>
        </div>
      </div>
    </footer>
  );
}
