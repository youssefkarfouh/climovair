import { steps } from "@/lib/site";

export default function Process() {
  return (
    <section id="methode" className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">Notre méthode</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Un parcours clair, du premier appel à la mise en service.
          </h2>
        </div>

        <ol className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div className="absolute top-6 right-[12%] left-[12%] hidden h-px bg-slate-300 lg:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="relative mx-auto grid size-12 place-items-center rounded-full border border-slate-300 bg-white text-sm font-bold text-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-60 text-sm leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
