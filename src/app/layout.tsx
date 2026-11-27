import type { Metadata, Viewport } from "next";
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

/* Hace que el sitio se mida con el ancho real del celular en vez de
   simular una pantalla de escritorio y achicar todo. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0a0a",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    /* Las variables de las fuentes van en <html>, no en <body>:
       los tokens de Tailwind (@theme) se declaran en :root, que es
       <html>, y ahi tienen que poder resolver var(--font-anton). */
    <html
      lang="es-AR"
      className={`${anton.variable} ${barlow.variable} ${workSans.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
