"use client";

import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { services, site } from "@/lib/site";

type Errors = Partial<Record<"name" | "phone" | "email" | "service" | "message", string>>;

const propertyTypes = ["Appartement", "Villa", "Bureau / Commerce", "Restaurant / Hôtel", "Site industriel"];

function validate(data: Record<string, string>): Errors {
  const e: Errors = {};
  if (data.name.trim().length < 2) e.name = "Veuillez indiquer votre nom.";
  if (!/^[+\d][\d\s.-]{7,}$/.test(data.phone.trim())) e.phone = "Numéro de téléphone invalide.";
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) e.email = "Adresse e-mail invalide.";
  if (!data.service) e.service = "Choisissez un service.";
  if (data.message.trim().length < 10) e.message = "Décrivez votre besoin en quelques mots.";
  return e;
}

function buildMessage(d: Record<string, string>) {
  return [
    `Demande de devis — ${d.service}`,
    "",
    `Nom : ${d.name}`,
    `Téléphone : ${d.phone}`,
    d.email && `E-mail : ${d.email}`,
    d.property && `Type de bien : ${d.property}`,
    d.city && `Ville / quartier : ${d.city}`,
    "",
    d.message,
  ]
    .filter((l): l is string => typeof l === "string")
    .join("\n");
}

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(
      Array.from(new FormData(form).entries()).map(([k, v]) => [k, String(v)]),
    ) as Record<string, string>;

    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const body = buildMessage(data);
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;

    // Site 100 % front-end : la demande est transmise via WhatsApp ou le client e-mail du visiteur.
    // Pour un envoi direct, remplacez ce bloc par un appel à Formspree, Resend, EmailJS, etc.
    if (submitter?.value === "whatsapp" && site.whatsapp) {
      window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    } else {
      const subject = `Demande de devis — ${data.service}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    setSent(true);
    form.reset();
  }

  const err = (k: keyof Errors) =>
    errors[k] ? <p className="mt-1.5 text-xs text-red-600">{errors[k]}</p> : null;

  return (
    <section id="contact" className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
        <div>
          <span className="eyebrow">Contact</span>
          <h2 className="mt-5 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Demandez votre devis gratuit.
          </h2>
          <p className="mt-5 leading-relaxed text-slate-600">
            Remplissez le formulaire ou appelez-nous directement. Nous étudions votre demande et revenons vers
            vous rapidement.
          </p>

          <ul className="mt-10 space-y-3">
            {[
              { icon: Phone, label: "Téléphone", value: site.phoneDisplay, href: site.phoneHref },
              { icon: Mail, label: "E-mail", value: site.email, href: `mailto:${site.email}` },
              { icon: MapPin, label: "Adresse", value: site.city },
            ].map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-slate-500">{label}</span>
                    <span className="block font-semibold text-ink">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a href={href} className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-brand/40">
                      {content}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4">{content}</div>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-6 rounded-2xl bg-ink p-6 text-white">
            <p className="font-semibold">Besoin d&apos;une intervention ?</p>
            <p className="mt-1 text-sm text-white/65">
              Appelez directement {site.manager.name}, {site.manager.role.toLowerCase()}.
            </p>
            <a href={site.phoneHref} className="btn-light mt-5 !py-2.5">
              <Phone className="size-4" /> Appeler maintenant
            </a>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-10">
          {sent ? (
            <div className="flex min-h-96 flex-col items-center justify-center text-center">
              <CheckCircle2 className="size-14 text-brand" strokeWidth={1.5} />
              <h3 className="mt-5 text-2xl font-bold">Merci pour votre demande !</h3>
              <p className="mt-3 max-w-sm text-slate-600">
                Finalisez l&apos;envoi dans la fenêtre qui vient de s&apos;ouvrir. Nous vous recontacterons très
                vite.
              </p>
              <button type="button" onClick={() => setSent(false)} className="btn-ghost mt-8">
                Nouvelle demande
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Nom complet *</label>
                <input id="name" name="name" autoComplete="name" className="field" placeholder="Votre nom" aria-invalid={!!errors.name} />
                {err("name")}
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">Téléphone *</label>
                <input id="phone" name="phone" type="tel" autoComplete="tel" className="field" placeholder="06 00 00 00 00" aria-invalid={!!errors.phone} />
                {err("phone")}
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">E-mail</label>
                <input id="email" name="email" type="email" autoComplete="email" className="field" placeholder="vous@exemple.com" aria-invalid={!!errors.email} />
                {err("email")}
              </div>
              <div>
                <label htmlFor="service" className="mb-1.5 block text-sm font-medium">Service *</label>
                <select id="service" name="service" defaultValue="" className="field" aria-invalid={!!errors.service}>
                  <option value="" disabled>Sélectionnez…</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                  <option value="Autre">Autre</option>
                </select>
                {err("service")}
              </div>
              <div>
                <label htmlFor="property" className="mb-1.5 block text-sm font-medium">Type de bien</label>
                <select id="property" name="property" defaultValue="" className="field">
                  <option value="">Sélectionnez…</option>
                  {propertyTypes.map((p) => (
                    <option key={p} value={p}>{p}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="city" className="mb-1.5 block text-sm font-medium">Ville / quartier</label>
                <input id="city" name="city" className="field" placeholder="Casablanca, Maârif…" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Votre besoin *</label>
                <textarea id="message" name="message" rows={5} className="field resize-none" placeholder="Ex. : installation de 3 climatiseurs dans un appartement de 120 m²" aria-invalid={!!errors.message} />
                {err("message")}
              </div>

              <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
                <button type="submit" value="email" className="btn-dark flex-1">
                  <Send className="size-4" /> Envoyer la demande
                </button>
                {site.whatsapp && (
                  <button type="submit" value="whatsapp" className="btn-ghost flex-1 bg-white">
                    <MessageCircle className="size-4" /> Envoyer via WhatsApp
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-400 sm:col-span-2">* Champs obligatoires</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
