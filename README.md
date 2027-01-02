# Site da FBK Empreendimentos

Site de móveis planejados sob medida, em Brasília. Feito com Next.js.

## Situação

Pronto: página inicial completa e página de projetos.
Falta: páginas por serviço, sitemap e endereço definitivo (dependem do domínio).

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
| Demais textos | `app/page.tsx`, `components/Detalhes.tsx` e `components/PaginaProjetos.tsx` |
| Fotos | `public/fotos/` (mantenha o mesmo nome) |
| Cores e tamanhos | `app/estilo.css` (visual) e `app/base.css` (peças gerais) |
| Fotos e frases da página de ideias | `conteudo.ts`, `comodos` |
| Velocidade do carrossel | `components/Carrossel.tsx`, `VELOCIDADE` |

## Como publicar

Rode `npm run build`. A pasta `out/` é o site pronto: envie o conteúdo dela para a hospedagem.
