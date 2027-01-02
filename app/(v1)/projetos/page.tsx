import { dadosProjetos, PaginaProjetos } from "@/components/PaginaProjetos";

export const metadata = dadosProjetos;
export default function Projetos() {
  return <PaginaProjetos v={1} />;
}
