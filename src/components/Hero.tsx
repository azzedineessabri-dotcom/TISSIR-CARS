import { Link } from "react-router-dom";

const stats = [
  { value: "24/7", label: "Supervision" },
  { value: "100%", label: "Sécurité native" },
  { value: "+10", label: "Technologies maîtrisées" },
];

const rows = [
  {
    title: "Firewall — FortiGate",
    status: "Actif",
    color: "text-emerald-400",
    path: "M12 2 19 5v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V5Z M9 12l2 2 4-4",
  },
  {
    title: "Cœur réseau — VLAN",
    status: "Stable",
    color: "text-cyan-300",
    path: "M4 11a9 9 0 0 1 9 9 M4 4a16 16 0 0 1 16 16 M4 18h.01",
  },
  {
    title: "EDR / SIEM — Wazuh",
    status: "0 menace",
    color: "text-emerald-400",
    path: "M12 22s8-3.5 8-10V5l-8-3-8 3v7c0 6.5 8 10 8 10Z",
  },
  {
    title: "Wi-Fi Pro — Aruba",
    status: "12 AP",
    color: "text-cyan-300",
    path: "M5 12.5a10 10 0 0 1 14 0 M8.5 16a5 5 0 0 1 7 0 M2 9a15 15 0 0 1 20 0 M12 20h.01",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 pt-36 pb-24 lg:pt-48 lg:pb-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-blue-600/25 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-cyan-500/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right,#fff 1px,transparent 1px),linear-gradient(to bottom,#fff 1px,transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, black, transparent)",
            WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 30%, black, transparent)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-950 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-300 backdrop-blur">
            <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Ingénierie Systèmes &amp; Réseaux — Casablanca
          </span>

          <h1 className="mt-7 text-[2.65rem] font-bold leading-[1.08] text-white sm:text-6xl lg:text-[4.2rem]">
            Propulsez et{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
              sécurisez
            </span>{" "}
            votre infrastructure informatique.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300/90">
            Sannad Tech Solutions optimise vos réseaux, protège vos systèmes et maintient
            votre parc informatique — avec des solutions sur mesure, pilotées en continu.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 rounded-full bg-cyan-400 px-7 py-3.5 text-sm font-semibold text-navy-950 shadow-lg shadow-cyan-500/25 transition hover:bg-cyan-300 hover:shadow-cyan-400/40"
            >
              Découvrir nos services
              <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/30 hover:bg-white/10"
            >
              Parler à un expert
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-9">
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-3xl font-bold text-white lg:text-4xl">{s.value}</div>
                <div className="mt-1.5 text-xs font-medium uppercase tracking-wider text-slate-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="animate-float-slow relative mx-auto max-w-md rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/40 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="font-mono text-xs tracking-wide text-slate-400">monitoring.sannad</span>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400">
                <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" /> LIVE
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {rows.map((row) => (
                <div
                  key={row.title}
                  className="flex items-center justify-between rounded-2xl border border-white/[0.07] bg-navy-900/70 px-4 py-3.5 transition hover:border-cyan-400/30"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d={row.path} /></svg>
                    </span>
                    <span className="text-sm font-medium text-slate-100">{row.title}</span>
                  </div>
                  <span className={`text-xs font-semibold ${row.color}`}>{row.status}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-navy-900/50 p-4">
              <div className="mb-3 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-slate-500">
                <span>Trafic réseau</span><span className="text-cyan-300">+32%</span>
              </div>
              <div className="flex h-16 items-end gap-1.5">
                {[38, 62, 48, 78, 55, 88, 68, 95, 74, 100].map((h, i) => (
                  <div
                    key={i}
                    className="animate-bar w-full rounded-t-md bg-gradient-to-t from-cyan-500/50 to-cyan-300"
                    style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
