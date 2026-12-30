import PageBanner from "../components/PageBanner";
import Services from "../components/Services";
import CTA from "../components/CTA";

const offers = [
  {
    path: "M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16 M2 21h20 M16 9h4a2 2 0 0 1 2 2v10 M7 7h2m-2 4h2m-2 4h2m5-4h1m-1 4h1",
    title: "PME & TPE",
    desc: "Des solutions clé en main, économiques et fiables pour digitaliser et sécuriser votre activité.",
  },
  {
    path: "M2 20h20 M4 20V10l6 4V10l6 4V4h4v16 M7 16h.01M11 16h.01M15 16h.01M19 16h.01",
    title: "Entreprises & Industries",
    desc: "Des architectures réseau robustes, haute disponibilité et conformité aux normes de sécurité.",
  },
  {
    path: "M17.5 19a4.5 4.5 0 0 0 .42-8.98 6 6 0 0 0-11.7 1.62A4 4 0 0 0 6.5 19h11Z M12 12v6 m-2.5-2.5L12 13l2.5 2.5",
    title: "Cloud & Hybride",
    desc: "Migration, administration et sécurisation de vos environnements cloud et hybrides.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        crumb="Nos Services"
        title="Des services complets pour toute votre infrastructure"
        subtitle="De la cybersécurité à la maintenance, en passant par les réseaux et les systèmes, nous couvrons l'ensemble de vos besoins informatiques."
      />

      <Services />

      {/* Pour qui */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-cyan-600">
              Des solutions adaptées
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              À chaque structure, sa solution sur mesure
            </h2>
          </div>
          <div className="mt-14 grid gap-7 md:grid-cols-3">
            {offers.map((o) => (
              <div
                key={o.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-8 transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-navy-900 text-cyan-300">
                  <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={o.path} /></svg>
                </div>
                <h3 className="mt-6 text-xl font-extrabold text-navy-900">{o.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
