"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { site } from "@/lib/site";

const links = [
  { href: "#services", label: "Services" },
  { href: "#apropos", label: "À propos" },
  { href: "#methode", label: "Méthode" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled || open ? "border-b border-slate-200/80 bg-white/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 lg:px-8">
        <a href="#" className="flex items-center" aria-label="Climovair — accueil">
          <Image src="/logo.png" alt="Climovair" width={131} height={52} priority className="h-12 w-auto" />
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={site.phoneHref} className="flex items-center gap-2 text-sm font-semibold text-ink">
            <Phone className="size-4 text-brand" />
            {site.phoneDisplay}
          </a>
          <a href="#contact" className="btn-dark !py-2.5">
            Devis gratuit
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid size-10 place-items-center rounded-full border border-slate-200 md:hidden"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-5 pb-6 md:hidden">
          <nav className="flex flex-col py-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-slate-100 py-3.5 text-base font-medium text-ink"
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid gap-3">
            <a href={site.phoneHref} className="btn-ghost">
              <Phone className="size-4" /> {site.phoneDisplay}
            </a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn-dark">
              Demander un devis gratuit
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
