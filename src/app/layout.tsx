import type { Metadata } from "next";
import { Anton, Barlow_Condensed, Work_Sans } from "next/font/google";
import { site } from "@/data/content";
import "./globals.css";

/* next/font descarga las fuentes en el build y las sirve desde
   nuestro dominio: no hay pedido a Google al cargar la pagina. */
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-work-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    url: siteUrl,
    siteName: site.name,
    locale: "es_AR",
    type: "website",
    images: [{ url: "/hero.jpg", width: 1200, height: 630, alt: site.name }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR">
      <body
        className={`${anton.variable} ${barlow.variable} ${workSans.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
