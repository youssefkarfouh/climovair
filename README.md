# Climovair — Landing page

Next.js 15 (App Router) + Tailwind CSS v4 + TypeScript. 100 % front-end, aucun back-end.

## Démarrer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Modifier le contenu

Tout le texte (téléphone, e-mail, services, engagements, étapes) est dans `lib/site.ts`.
Le logo est dans `public/logo.png` (et `public/mark.png` pour le favicon).

## Formulaire de devis

Sans back-end, le formulaire valide les champs puis ouvre :
- **Envoyer la demande** → le client e-mail du visiteur, message pré-rempli vers `climovair@gmail.com`
- **Envoyer via WhatsApp** → WhatsApp avec le message pré-rempli (mettez `whatsapp: null` dans `lib/site.ts` si le numéro n'est pas sur WhatsApp)

Pour un envoi direct sans quitter la page, remplacez le bloc indiqué dans
`components/Contact.tsx` par un appel à Formspree, EmailJS ou Resend.

## Structure

```
app/            layout, page, styles globaux (couleurs dans @theme)
components/     Header, Hero, Services, About, Process, CtaBand, Contact, Footer
lib/site.ts     contenu du site
public/         logo
```

## Déploiement

Compatible Vercel / Netlify tel quel.
