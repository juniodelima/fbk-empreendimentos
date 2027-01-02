# Site da FBK Empreendimentos

Site de móveis planejados sob medida, em Brasília. Feito com Next.js.

## Situação

Pronto: página inicial completa e página de projetos.
Falta: páginas por serviço, sitemap e endereço definitivo (dependem do domínio).

## As três versões

O site está em fase de escolha: `/` (versão 1), `/versao-2/` e `/versao-3/`. O seletor 1 2 3 aparece em todas.
As versões 2 e 3 ficam fora do Google até a escolha.

Escolhida a versão: mova a página dela para o endereço principal, apague as outras duas pastas em `app/`,
tire o `noindex` (`dadosProva` em `components/Casca.tsx`) e mude `comparandoVersoes` para `false` em `site.config.ts`.

## Como rodar

1. Instale o [Node.js](https://nodejs.org) versão 20.9 ou mais nova.
2. Nesta pasta, rode `npm install` (só na primeira vez).
3. Rode `npm run dev` e abra http://localhost:3000.

## Como mudar

| O quê | Onde |
|---|---|
| WhatsApp, endereço, domínio e outros dados | `site.config.ts` (campo `null` não aparece no site) |
| Nome da fábrica parceira | `site.config.ts`, campo `fabrica` |
| Ambientes, etapas, dúvidas e lista de fotos | `conteudo.ts` |
| Demais textos | `app/(v1)/page.tsx`, `app/(v2)/versao-2/page.tsx`, `app/(v3)/versao-3/page.tsx` e `components/PaginaProjetos.tsx` |
| Fotos | `public/fotos/` (mantenha o mesmo nome) |
| Cores e tamanhos | `v1.css`, `v2.css` e `v3.css`, na pasta de cada versão; `app/estilos/comum.css` é dividido entre a 2 e a 3 |

## Como publicar

Rode `npm run build`. A pasta `out/` é o site pronto: envie o conteúdo dela para a hospedagem.
