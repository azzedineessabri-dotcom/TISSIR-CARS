const reasons = [
  {
    title: "Expertise Certifiée",
    desc: "Une maîtrise approfondie des meilleures technologies du marché.",
    path: "M12 2a4 4 0 0 1 4 4c0 1.5-.5 2.5-1 3.5.5 1 1 2 1 3.5a4 4 0 0 1-4 4 4 4 0 0 1-4-4c0-1.5.5-2.5 1-3.5C8.5 8.5 8 7.5 8 6a4 4 0 0 1 4-4Z M9 21h6 M12 17v4",
  },
  {
    title: "Approche Sur Mesure",
    desc: "Des solutions adaptées à la taille et aux défis réels de votre entreprise.",
    path: "M12 2v4 M12 18v4 M2 12h4 M18 12h4 M5 5l2.5 2.5 M16.5 16.5 19 19 M19 5l-2.5 2.5 M7.5 16.5 5 19",
  },
  {
    title: "Réactivité Maximale",
    desc: "Un support technique disponible pour garantir la continuité de vos activités.",
    path: "M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z",
  },
  {
    title: "Sécurité Native",
    desc: "La protection de vos données intégrée au cœur de chaque projet conçu.",
    path: "M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z M9 12l2 2 4-4",
  },
];

const techs = [
  { name: "Cisco", logo: "/logos/cisco.svg" },
  { name: "Aruba", logo: "/logos/aruba.svg" },
  { name: "Sophos", logo: "/logos/sophos.svg" },
  { name: "FortiGate", logo: "/logos/fortinet.svg" },
  { name: "Wazuh", logo: "/logos/wazuh.png" },
  { name: "Zabbix", logo: "/logos/zabbix.svg" },
  { name: "Palo Alto Networks", logo: "/logos/paloaltonetworks.svg" },
  { name: "WatchGuard", logo: "/logos/watchguard.svg" },
  { name: "pfSense", logo: "/logos/pfsense.svg" },
  { name: "Darktrace", logo: "/logos/darktrace.svg" },
  { name: "Kali Linux", logo: "/logos/kalilinux.svg" },
  { name: "Grafana", logo: "/logos/grafana.svg" },
  { name: "Active Directory", mono: "AD" },
  { name: "VMware", logo: "/logos/vmware.svg" },
  { name: "Microsoft 365", logo: "/logos/office365.svg" },
  { name: "Veeam", logo: "/logos/veeam.svg" },
  { name: "Hyper-V", logo: "/logos/hyperv.svg" },
  { name: "Intune", logo: "/logos/intune.svg" },
  { name: "Microsoft Entra ID", logo: "/logos/entra.svg" },
  { name: "Dell", logo: "/logos/dell.svg" },
  { name: "HP", logo: "/logos/hp.svg" },
  { name: "Lenovo", logo: "/logos/lenovo.svg" },
  { name: "Ubiquiti", logo: "/logos/ubiquiti.svg" },
  { name: "MikroTik", logo: "/logos/mikrotik.svg" },
  { name: "Citrix", logo: "/logos/citrix.svg" },
  { name: "Red Hat", logo: "/logos/redhat.svg" },
  { name: "Ubuntu", logo: "/logos/ubuntu.svg" },
  { name: "Debian", logo: "/logos/debian.svg" },
  { name: "Synology", logo: "/logos/synology.svg" },
  { name: "QNAP", logo: "/logos/qnap.svg" },
  { name: "Netgear", logo: "/logos/netgear.svg" },
  { name: "Huawei", logo: "/logos/huawei.svg" },
];

export default function WhyUs() {
  return (
    <section id="securite" className="relative overflow-hidden bg-navy-950 py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-cyan-500/[0.07] blur-3xl" />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)", backgroundSize: "56px 56px" }} />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
            <span className="h-px w-8 bg-cyan-400" /> Pourquoi Sannad Tech <span className="h-px w-8 bg-cyan-400" />
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-[2.6rem] sm:leading-tight">
            La sécurité et la performance, par conception
          </h2>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="group rounded-3xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/30 hover:bg-white/[0.06]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 ring-1 ring-inset ring-cyan-400/20 transition group-hover:bg-cyan-400 group-hover:text-navy-950">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d={r.path} /></svg>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-white/[0.08] bg-white/[0.02] px-8 py-9 text-center backdrop-blur">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-slate-500">
            Technologies &amp; partenaires
          </p>
          <div className="relative mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee flex w-max gap-4 pr-4">
            {[...techs, ...techs].map((t, i) => (
              <div
                key={`${t.name}-${i}`}
                className="group flex w-44 shrink-0 flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.07] bg-navy-900/50 px-4 py-6 transition-all duration-300 hover:border-cyan-400/30 hover:bg-white/[0.05]"
              >
                {t.logo ? (
                  <img
                    src={t.logo}
                    alt={`Logo ${t.name}`}
                    loading="lazy"
                    className="h-9 w-auto max-w-[120px] object-contain opacity-90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] transition group-hover:scale-105 group-hover:opacity-100"
                  />
                ) : (
                  <span className="flex h-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/25 to-blue-600/20 px-3 font-display text-sm font-bold tracking-wider text-cyan-300 ring-1 ring-inset ring-cyan-400/25 transition group-hover:text-cyan-200">
                    {t.mono}
                  </span>
                )}
                <span className="text-sm font-semibold tracking-wide text-slate-300 transition group-hover:text-white">
                  {t.name}
                </span>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
