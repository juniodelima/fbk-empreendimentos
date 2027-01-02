import type { Metadata, Viewport } from "next";
import { duvidas } from "@/conteudo";
import { DesenhoZap } from "@/components/Zap";
import { site } from "@/site.config";

const titulo = "Móveis Planejados de Alto Padrão em Brasília | FBK";
const descricao = "Móveis planejados sob medida em Brasília. A FBK atendeu Divino Fogão, Ferri e Total Health e agora leva o alto padrão à sua casa. Fale com a FBK.";

export const dados: Metadata = {
  title: titulo,
  description: descricao,
  ...(site.dominio && { metadataBase: new URL(site.dominio), alternates: { canonical: "/" } }),
  openGraph: { title: titulo, description: descricao, locale: "pt_BR", type: "website", siteName: "FBK" },
};
/** As versões 2 e 3 são provas para a FBK escolher: ficam fora do Google. */
export const dadosProva: Metadata = { ...dados, alternates: undefined, robots: { index: false, follow: true } };
export const tela = (cor: string): Viewport => ({ themeColor: cor, viewportFit: "cover" });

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

export function DadosDuvidas() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: duvidas.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) }) }} />;
}

export function Casca({ children, fontes }: { children: React.ReactNode; fontes: string[] }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        {fontes.map((f) => <link key={f} rel="preload" href={`/fonts/${f}.woff2`} as="font" type="font/woff2" crossOrigin="" />)}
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
