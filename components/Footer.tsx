import Image from "next/image";
import { services, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-2">
          <Image src="/logo.png" alt="Climovair" width={131} height={52} className="h-12 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-500">
            {site.tagline}. Climatisation, ventilation, plomberie, électricité et aménagement à {site.city}.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Services</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
            {services.map((s) => (
              <li key={s.id}>
                <a href="#services" className="hover:text-ink">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-500">
            <li>
              <a href={site.phoneHref} className="hover:text-ink">{site.phoneDisplay}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a>
            </li>
            <li>{site.city}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-xs text-slate-400 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Climovair. Tous droits réservés.</p>
          <p>{site.values.join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
