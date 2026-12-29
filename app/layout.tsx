import type { Metadata, Viewport } from "next";
import { DesenhoZap } from "@/components/Zap";
import { site } from "@/site.config";
import "./globals.css";

const titulo = "Móveis Planejados de Alto Padrão em Brasília | FBK";
const descricao = "Móveis planejados sob medida em Brasília. A FBK atendeu Divino Fogão, Ferri e Total Health e agora leva o alto padrão à sua casa. Fale com a FBK.";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  ...(site.dominio && { metadataBase: new URL(site.dominio), alternates: { canonical: "/" } }),
  openGraph: { title: titulo, description: descricao, locale: "pt_BR", type: "website", siteName: "FBK" },
};
export const viewport: Viewport = { themeColor: "#15100c", viewportFit: "cover" };

const negocio = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.nome,
  description: descricao,
  telephone: "+" + site.whatsapp,
  address: {
    "@type": "PostalAddress", streetAddress: `${site.edificio}, ${site.endereco}`, addressLocality: site.cidade, addressRegion: site.uf, addressCountry: "BR",
    ...(site.cep && { postalCode: site.cep }),
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  sameAs: [site.instagram],
  ...(site.dominio && { url: site.dominio }),
  ...(site.email && { email: site.email }),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/bodoni.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="/fonts/montserrat.woff2" as="font" type="font/woff2" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: 'matchMedia("(prefers-reduced-motion: reduce)").matches||document.documentElement.classList.add("anima")' }} />
      </head>
      <body>
        <DesenhoZap />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(negocio) }} />
      </body>
    </html>
  );
}
