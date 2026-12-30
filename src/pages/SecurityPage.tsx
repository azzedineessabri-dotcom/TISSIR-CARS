import PageBanner from "../components/PageBanner";
import WhyUs from "../components/WhyUs";
import CTA from "../components/CTA";

const security = [
  { path: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z M21 21l-4.3-4.3", title: "Audit & Pentest", desc: "Identification des vulnérabilités et évaluation de votre niveau de sécurité." },
  { path: "M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z M9 12l2 2 4-4", title: "Pare-feu nouvelle génération", desc: "Protection périmétrique avancée avec FortiGate et Sophos." },
  { path: "M22 12h-4l-3 9L9 3l-3 9H2", title: "EDR / SIEM", desc: "Détection et réponse aux menaces en temps réel avec Wazuh." },
  { path: "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4 M12 15v2", title: "Sécurisation des données", desc: "Chiffrement, sauvegardes et plans de reprise d'activité (PRA)." },
];

const network = [
  { path: "M16 3h5v5 M4 20 21 3 M21 16v5h-5 M15 15l6 6 M4 4l5 5", title: "Commutation & VLAN", desc: "Architecture réseau segmentée, performante et évolutive." },
  { path: "M5 12.55a11 11 0 0 1 14.08 0 M8.53 16.11a6 6 0 0 1 6.95 0 M1.42 9a16 16 0 0 1 21.16 0 M12 20h.01", title: "Wi-Fi professionnel", desc: "Couverture optimale et sécurisée avec les bornes Aruba & Cisco." },
  { path: "M4 5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5ZM4 13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4ZM7 6h.01M7 14h.01", title: "Active Directory & Cloud", desc: "Administration centralisée des utilisateurs et des ressources." },
  { path: "M3 3v18h18 M7 15l4-6 4 3 5-7", title: "Supervision 24/7", desc: "Monitoring continu pour anticiper et résoudre les incidents." },
];

function Grid({ title, items, accent }: { title: string; items: typeof security; accent: string }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className={`h-8 w-1.5 rounded-full ${accent}`} />
        <h2 className="text-2xl font-extrabold tracking-tight text-navy-900">{title}</h2>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {items.map((it) => (
          <div key={it.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-cyan-300"><svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={it.path} /></svg></span>
              <div>
                <h3 className="font-bold text-navy-900">{it.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-500">{it.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SecurityPage() {
  return (
    <>
      <PageBanner
        crumb="Sécurité & Réseaux"
        title="La sécurité et la performance réseau, par conception"
        subtitle="Nous construisons des infrastructures protégées de bout en bout, où chaque composant est pensé pour la résilience et la disponibilité."
      />

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl space-y-16 px-5 lg:px-8">
          <Grid title="Cybersécurité" items={security} accent="bg-rose-500" />
          <Grid title="Réseaux & Systèmes" items={network} accent="bg-cyan-500" />
        </div>
      </section>

      <WhyUs />
      <CTA />
    </>
  );
}
