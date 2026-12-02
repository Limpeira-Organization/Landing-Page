import type { Metadata } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LimPeira — Sua cidade mais limpa, um relato de cada vez",
  description:
    "Viu mato alto, calçada tomada ou praça abandonada em Limeira? Tire uma foto, envie com a localização e acompanhe a solução. Sem cadastro complicado.",
  openGraph: {
    title: "LimPeira — Zeladoria urbana colaborativa",
    description:
      "Registre problemas urbanos com foto e GPS e acompanhe a solução pelo protocolo.",
    locale: "pt_BR",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geist.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
