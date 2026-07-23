import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";

const bodyFont = Figtree({ subsets: ["latin"], display: "swap", variable: "--font-body-src" });
const displayFont = Fraunces({ subsets: ["latin"], display: "swap", variable: "--font-display-src" });

export const metadata: Metadata = {
  title: "Heliantys — Compléments alimentaires artisanaux & recettes healthy",
  description: "Laboratoire Heliantys : découvrez nos compléments alimentaires faits maison avec ingrédients et valeurs nutritionnelles transparents, et explorez nos recettes healthy.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}
