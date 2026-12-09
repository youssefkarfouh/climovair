import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { clientTypes, commitments, site } from "@/lib/site";

export default function About() {
  return (
    <section id="apropos" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="eyebrow">À propos</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Un partenaire technique fiable, attentif à chaque détail.
          </h2>
          <p className="mt-6 leading-relaxed text-slate-600">
            Basée à Casablanca, Climovair accompagne particuliers et professionnels dans l&apos;installation et
            l&apos;entretien de leurs équipements techniques. Notre approche est simple : bien comprendre le
            besoin, proposer la solution juste, et la réaliser avec soin.
          </p>

          <ul className="mt-9 space-y-4">
            {commitments.map((c) => (
              <li key={c} className="flex gap-3">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand" />
                <span className="text-slate-700">{c}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex items-center gap-4 rounded-2xl border border-slate-200 p-5">
            <Image
              src="/oussama-salib.jpg"
              alt={site.manager.name}
              width={112}
              height={112}
              className="size-14 shrink-0 rounded-full object-cover ring-2 ring-slate-100"
            />
            <div>
              <p className="font-semibold">{site.manager.name}</p>
              <p className="text-sm text-slate-500">{site.manager.role}, Climovair</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-slate-50 px-8 py-12 text-center">
            <Image src="/logo.png" alt="" width={240} height={96} className="h-20 w-auto" />
            <p className="mt-6 text-lg font-medium text-ink italic">« {site.tagline} »</p>
            <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase">
              {site.values.map((v, i) => (
                <span key={v} className="flex items-center gap-4">
                  {i > 0 && <span className="size-1 rounded-full bg-brand" />}
                  {v}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold text-slate-500">Nous intervenons pour</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {clientTypes.map((c) => (
                <div key={c.title} className="rounded-2xl border border-slate-200 p-5">
                  <p className="font-semibold">{c.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{c.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
