import { ArrowRight, Phone } from "lucide-react";
import { services, site } from "@/lib/site";
import ServiceIcon from "./ServiceIcon";
import Waves from "./Waves";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,var(--color-brand-soft),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div>
          <span className="eyebrow">Casablanca · Maroc</span>
          <h1 className="mt-6 text-4xl leading-[1.08] font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.6rem]">
            Le confort de vos espaces, <span className="text-brand">de l&apos;étude à la maintenance.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
            Climatisation, ventilation, plomberie, électricité et aménagement : Climovair réunit tous les
            métiers techniques de votre projet, avec un seul interlocuteur.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Demander un devis <ArrowRight className="size-4" />
            </a>
            <a href={site.phoneHref} className="btn-ghost">
              <Phone className="size-4" /> {site.phoneDisplay}
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200 pt-8">
            {[
              ["5", "métiers techniques"],
              ["1", "interlocuteur unique"],
              ["0 DH", "pour votre devis"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="text-2xl font-bold text-ink">{value}</dd>
                <dd className="mt-1 text-sm text-slate-500">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visuel */}
        <div className="relative">
          <div className="relative flex min-h-[34rem] flex-col justify-between gap-10 overflow-hidden rounded-[2rem] bg-ink p-6 shadow-2xl shadow-ink/20 sm:p-8 lg:min-h-[38rem]">
            <Waves className="absolute inset-0 h-full w-full" />

            <div className="relative flex">
              <p className="text-[11px] font-medium tracking-[0.22em] text-white/55 uppercase">
                {site.values.join(" · ")}
              </p>
            </div>

            <div className="relative">
              <p className="text-6xl font-light tracking-tight text-white sm:text-7xl">
                22<span className="text-blue-300">°</span>
              </p>
              <p className="mt-2 max-w-52 text-sm text-white/60">Le bon climat, toute l&apos;année.</p>
            </div>

            <div className="relative rounded-2xl bg-white p-5 shadow-xl sm:max-w-[80%] sm:p-6">
              <p className="text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">Nos métiers</p>
              <ul className="mt-4 space-y-3.5">
                {services.map((s) => (
                  <li key={s.id} className="flex items-center gap-3.5">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand">
                      <ServiceIcon id={s.id} className="size-4.5" strokeWidth={2} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-ink">{s.title}</p>
                      <p className="truncate text-xs text-slate-500">{s.subtitle}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="absolute -right-3 -bottom-5 z-10 hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-lg sm:block lg:-right-6">
            <p className="text-xs text-slate-500">Un seul interlocuteur</p>
            <p className="text-sm font-semibold text-ink">pour tout votre projet</p>
          </div>
        </div>
      </div>
    </section>
  );
}
