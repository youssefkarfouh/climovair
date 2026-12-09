import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Climovair — Climatisation, Ventilation, Plomberie & Électricité à Casablanca",
  description:
    "Climovair, votre partenaire en solutions techniques à Casablanca : climatisation, ventilation, plomberie, électricité et aménagement. Devis gratuit.",
  icons: { icon: "/mark.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
