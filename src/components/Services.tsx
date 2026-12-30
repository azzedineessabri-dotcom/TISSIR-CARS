import { Link } from "react-router-dom";

const services = [
  {
    title: "Cybersécurité",
    desc: "Protégez vos systèmes et vos données contre les menaces modernes.",
    path: "M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z M9 12l2 2 4-4",
    items: ["Audit de sécurité", "Protection périmétrique (Firewalls)", "Détection des menaces (EDR / SIEM)", "Sécurisation des données"],
  },
  {
    title: "Réseaux & Systèmes",
    desc: "Des infrastructures performantes, pensées pour durer et évoluer.",
    path: "M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5ZM4 13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4ZM7 6h.01M7 14h.01",
    items: ["Architecture & commutation (VLAN, Stacking)", "Solutions Wi-Fi professionnelles", "Administration systèmes (Active Directory, Cloud)", "Supervision 24/7"],
  },
  {
    title: "Support & Maintenance",
    desc: "Un helpdesk réactif et une maintenance qui anticipe les pannes.",
    path: "M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.5-.5-.5-2.5 2.6-2.6Z",
    items: ["Support technique (Helpdesk)", "Maintenance préventive & curative", "Gestion de parc informatique", "Infogérance sur mesure"],
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-slate-50 py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-600">
            <span className="h-px w-8 bg-cyan-500" /> Nos domaines d'expertise <span className="h-px w-8 bg-cyan-500" />
          </span>
          <h2 className="mt-4 text-3xl font-bold text-navy-900 sm:text-[2.6rem] sm:leading-tight">
            Des services complets pour toute votre infrastructure
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-500">
            Trois piliers complémentaires pour bâtir, protéger et maintenir votre système d'information.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-[0_2px_20px_rgba(8,18,38,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-200 hover:shadow-[0_24px_50px_-12px_rgba(8,18,38,0.18)]"
            >
              <span className="pointer-events-none absolute -right-3 -top-6 font-display text-[6rem] font-bold leading-none text-slate-900/[0.04] transition group-hover:text-cyan-500/[0.08]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-navy-900 text-cyan-300 shadow-lg shadow-navy-900/20 transition group-hover:bg-cyan-500 group-hover:text-white">
                <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={s.path} /></svg>
              </div>
              <h3 className="relative mt-6 text-xl font-bold text-navy-900">{s.title}</h3>
              <p className="relative mt-2 text-[15px] leading-relaxed text-slate-500">{s.desc}</p>
              <ul className="relative mt-6 flex-1 space-y-3 border-t border-slate-100 pt-6">
                {s.items.map((it) => (
                  <li key={it} className="flex items-start gap-3 text-sm leading-relaxed text-slate-600">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-cyan-500" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 4 4L19 7" /></svg>
                    {it}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="relative mt-7 inline-flex items-center gap-2 text-sm font-semibold text-navy-900 transition hover:text-cyan-600">
                En savoir plus
                <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
