import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";
import Waves from "./Waves";

export default function CtaBand() {
  return (
    <section className="px-5 py-20 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-8 py-14 sm:px-14 lg:py-20">
        <Waves className="absolute inset-y-0 right-0 h-full w-1/2 opacity-90" />
        <div className="relative max-w-xl">
          <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
            Un projet ? Parlons-en dès aujourd&apos;hui.
          </h2>
          <p className="mt-4 text-white/70">
            Décrivez-nous votre besoin : nous revenons vers vous avec une proposition claire et un devis gratuit.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Demander un devis <ArrowRight className="size-4" />
            </a>
            <a href={site.phoneHref} className="btn border border-white/25 text-white hover:bg-white/10">
              <Phone className="size-4" /> {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
