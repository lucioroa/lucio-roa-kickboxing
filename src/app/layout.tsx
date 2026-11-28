import type { Metadata, Viewport } from "next";
import { Anton, AR_One_Sans, Inter } from "next/font/google";
import { site } from "@/data/content";
import "./globals.css";

/* Las tres tipografias que usa el diseño de Figma.
   next/font las descarga en el build y las sirve desde nuestro
   propio dominio: no hay pedido a Google al abrir la pagina. */

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

/* AR One Sans es variable: el eje ARRR controla el redondeo.
   El diseño la usa en "Lucio Roa", "SUSHI > TODO." y "¿HABLAMOS?". */
const arOne = AR_One_Sans({
  subsets: ["latin"],
  variable: "--font-ar-one",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f0e8",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /* Las variables de las fuentes van en <html> porque los tokens de
       Tailwind (@theme) se declaran en :root, que es <html>: ahi tienen
       que poder resolver var(--font-anton). */
    <html
      lang="es-AR"
      className={`${anton.variable} ${arOne.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
