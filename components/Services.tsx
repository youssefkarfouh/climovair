import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/lib/site";
import ServiceIcon from "./ServiceIcon";

export default function Services() {
  const [featured, ...rest] = services;

  return (
    <section id="services" className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">Nos services</span>
            <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
              Cinq métiers, une seule équipe pour votre projet.
            </h2>
          </div>
          <p className="max-w-md text-slate-600">
            Du logement au local professionnel, nous prenons en charge l&apos;installation, la mise en service et
            l&apos;entretien de vos équipements.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Carte principale */}
          <article className="relative flex flex-col overflow-hidden rounded-3xl bg-ink p-8 text-white md:col-span-2 lg:col-span-1 lg:row-span-2">
            <div
              className="pointer-events-none absolute -right-24 -bottom-24 size-72 rounded-full border-[28px] border-brand/40"
              aria-hidden="true"
            />
            <span className="grid size-12 place-items-center rounded-xl bg-white/10 text-white">
              <ServiceIcon id={featured.id} className="size-6" />
            </span>
            <p className="mt-8 text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">Notre spécialité</p>
            <h3 className="mt-2 text-2xl font-bold">{featured.title}</h3>
            <p className="mt-1 text-sm text-blue-200">{featured.subtitle}</p>
            <p className="mt-5 leading-relaxed text-white/75">{featured.description}</p>
            <ul className="mt-6 space-y-2.5">
              {featured.points.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm text-white/85">
                  <Check className="size-4 text-blue-300" /> {p}
                </li>
              ))}
            </ul>
            <a href="#contact" className="btn-light relative mt-auto self-start !mt-10">
              Demander un devis <ArrowUpRight className="size-4" />
            </a>
          </article>

          {rest.map((s) => (
            <article
              key={s.id}
              className="group flex flex-col rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-xl hover:shadow-ink/5"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-soft text-brand">
                  <ServiceIcon id={s.id} className="size-5" />
                </span>
                <a
                  href="#contact"
                  aria-label={`Devis ${s.title}`}
                  className="grid size-9 place-items-center rounded-full border border-slate-200 text-slate-400 transition group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>
              <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
              <p className="text-sm text-brand">{s.subtitle}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <span key={p} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {p}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
