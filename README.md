# Site da FBK Empreendimentos

Site de móveis planejados sob medida, em Brasília. Feito com Next.js, React Three Fiber e Three.js.

## Situação

Pronto: base visual, abertura com o móvel 3D, primeira versão da seção de obras e rodapé.
Falta: a cena da virada (restaurante, loja, casa), ambientes, processo, perguntas, formulário, páginas internas e arquivos de SEO.

## Como rodar

1. Instale o [Node.js](https://nodejs.org) versão 20.9 ou mais nova.
2. Nesta pasta, rode `npm install` (só na primeira vez).
3. Rode `npm run dev` e abra http://localhost:3000.

## Como mudar

| O quê | Onde |
|---|---|
| WhatsApp, endereço, domínio e outros dados | `site.config.ts` (campo `null` não aparece no site) |
| Textos | `app/page.tsx` |
| Fotos das obras | `public/obras/` (mantenha o mesmo nome) |
| Cores e tamanhos | `app/globals.css` |
| Peças do móvel 3D | `components/movel.ts` |

Se mudar o móvel 3D, refaça as imagens de `public/cena/`. Abra o site com `?cena=inicio` ou `?cena=final` para ver a cena parada.

## Como publicar

Rode `npm run build`. A pasta `out/` é o site pronto: envie o conteúdo dela para a hospedagem.
