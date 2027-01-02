import { fotos, type NomeFoto } from "@/conteudo";

export const Foto = ({ f, className }: { f: NomeFoto; className?: string }) => (
  <img className={className} src={`/fotos/${f}.webp`} alt={fotos[f].alt} width={fotos[f].w} height={fotos[f].h} loading="lazy" />
);
